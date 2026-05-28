export interface InvestmentInput {
  initialAmount: number
  monthlyRatePercent: number
  monthlyContribution: number
  /** Crescimento percentual do aporte em relação ao mês anterior (0 = aporte fixo). */
  monthlyContributionGrowthPercent: number
  months: number
}

export interface MonthSnapshot {
  month: number
  openingBalance: number
  interest: number
  contribution: number
  closingBalance: number
  cumulativeContributions: number
  cumulativeInterest: number
}

export interface InvestmentSummary {
  months: MonthSnapshot[]
  finalBalance: number
  totalContributed: number
  totalInterest: number
}

function roundMoney(value: number): number {
  return Math.round(value * 100) / 100
}

/**
 * Simula juros compostos com aporte no fim de cada mês:
 * saldo = saldo anterior × (1 + taxa) + aporte do mês.
 * Com monthlyContributionGrowthPercent = 0, o aporte é fixo (comportamento original).
 */
export function simulateCompoundInterest(
  input: InvestmentInput,
): InvestmentSummary {
  const {
    initialAmount,
    monthlyRatePercent,
    monthlyContribution,
    monthlyContributionGrowthPercent,
    months,
  } = input

  const rate = monthlyRatePercent / 100
  const contributionGrowthRate = Math.max(0, monthlyContributionGrowthPercent) / 100
  const snapshots: MonthSnapshot[] = []

  let balance = Math.max(0, initialAmount)
  let cumulativeContributions = Math.max(0, initialAmount)
  let cumulativeInterest = 0
  let contributionThisMonth = Math.max(0, monthlyContribution)

  const safeMonths = Math.max(0, Math.floor(months))

  for (let month = 1; month <= safeMonths; month++) {
    const openingBalance = balance
    const interest = openingBalance * rate
    const contribution = contributionThisMonth

    balance = openingBalance + interest + contribution
    cumulativeContributions += contribution
    cumulativeInterest += interest

    snapshots.push({
      month,
      openingBalance,
      interest,
      contribution,
      closingBalance: balance,
      cumulativeContributions,
      cumulativeInterest,
    })

    if (month < safeMonths) {
      contributionThisMonth = roundMoney(
        contributionThisMonth * (1 + contributionGrowthRate),
      )
    }
  }

  return {
    months: snapshots,
    finalBalance: balance,
    totalContributed: cumulativeContributions,
    totalInterest: cumulativeInterest,
  }
}
