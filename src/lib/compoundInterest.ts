export interface InvestmentInput {
  initialAmount: number
  monthlyRatePercent: number
  monthlyContribution: number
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

/**
 * Simula juros compostos com aporte no fim de cada mês:
 * saldo = saldo anterior × (1 + taxa) + aporte mensal.
 */
export function simulateCompoundInterest(
  input: InvestmentInput,
): InvestmentSummary {
  const { initialAmount, monthlyRatePercent, monthlyContribution, months } =
    input

  const rate = monthlyRatePercent / 100
  const snapshots: MonthSnapshot[] = []

  let balance = Math.max(0, initialAmount)
  let cumulativeContributions = Math.max(0, initialAmount)
  let cumulativeInterest = 0

  const safeMonths = Math.max(0, Math.floor(months))

  for (let month = 1; month <= safeMonths; month++) {
    const openingBalance = balance
    const interest = openingBalance * rate
    const contribution = Math.max(0, monthlyContribution)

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
  }

  return {
    months: snapshots,
    finalBalance: balance,
    totalContributed: cumulativeContributions,
    totalInterest: cumulativeInterest,
  }
}
