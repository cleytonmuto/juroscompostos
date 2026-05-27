import { formatCurrency } from '../lib/format'

interface SummaryCardsProps {
  finalBalance: number
  totalContributed: number
  totalInterest: number
}

export function SummaryCards({
  finalBalance,
  totalContributed,
  totalInterest,
}: SummaryCardsProps) {
  return (
    <div className="summary-cards">
      <article className="summary-card highlight">
        <h3>Montante final</h3>
        <p>{formatCurrency(finalBalance)}</p>
      </article>
      <article className="summary-card">
        <h3>Total aportado</h3>
        <p>{formatCurrency(totalContributed)}</p>
      </article>
      <article className="summary-card">
        <h3>Rendimento (juros)</h3>
        <p className="positive">{formatCurrency(totalInterest)}</p>
      </article>
    </div>
  )
}
