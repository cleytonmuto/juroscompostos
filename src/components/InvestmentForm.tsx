interface InvestmentFormProps {
  initialAmount: string
  monthlyRate: string
  monthlyContribution: string
  contributionGrowthPercent: string
  months: string
  onInitialAmountChange: (value: string) => void
  onMonthlyRateChange: (value: string) => void
  onMonthlyContributionChange: (value: string) => void
  onContributionGrowthPercentChange: (value: string) => void
  onMonthsChange: (value: string) => void
}

export function InvestmentForm({
  initialAmount,
  monthlyRate,
  monthlyContribution,
  contributionGrowthPercent,
  months,
  onInitialAmountChange,
  onMonthlyRateChange,
  onMonthlyContributionChange,
  onContributionGrowthPercentChange,
  onMonthsChange,
}: InvestmentFormProps) {
  return (
    <form className="investment-form" onSubmit={(e) => e.preventDefault()}>
      <div className="form-grid">
        <label className="field">
          <span>Montante inicial (R$)</span>
          <input
            type="number"
            min={0}
            step={0.01}
            inputMode="decimal"
            value={initialAmount}
            onChange={(e) => onInitialAmountChange(e.target.value)}
            placeholder="0,00"
          />
        </label>

        <label className="field">
          <span>Taxa de juros mensal (%)</span>
          <input
            type="number"
            min={0}
            step={0.01}
            inputMode="decimal"
            value={monthlyRate}
            onChange={(e) => onMonthlyRateChange(e.target.value)}
            placeholder="1,00"
          />
        </label>

        <label className="field">
          <span>Aporte mensal inicial (R$)</span>
          <input
            type="number"
            min={0}
            step={0.01}
            inputMode="decimal"
            value={monthlyContribution}
            onChange={(e) => onMonthlyContributionChange(e.target.value)}
            placeholder="500,00"
          />
        </label>

        <label className="field">
          <span>Crescimento do aporte (% ao mês)</span>
          <input
            type="number"
            min={0}
            step={0.01}
            inputMode="decimal"
            value={contributionGrowthPercent}
            onChange={(e) =>
              onContributionGrowthPercentChange(e.target.value)
            }
            placeholder="0,00"
          />
        </label>

        <label className="field">
          <span>Duração (meses)</span>
          <input
            type="number"
            min={1}
            max={600}
            step={1}
            inputMode="numeric"
            value={months}
            onChange={(e) => onMonthsChange(e.target.value)}
            placeholder="12"
          />
        </label>
      </div>
    </form>
  )
}
