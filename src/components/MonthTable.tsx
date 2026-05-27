import type { MonthSnapshot } from '../lib/compoundInterest'
import { formatCurrency } from '../lib/format'

interface MonthTableProps {
  months: MonthSnapshot[]
}

function MonthCard({ row }: { row: MonthSnapshot }) {
  return (
    <article className="month-card">
      <header className="month-card__header">
        <span className="month-card__label">Mês</span>
        <strong>{row.month}</strong>
      </header>
      <dl className="month-card__details">
        <div>
          <dt>Saldo inicial</dt>
          <dd>{formatCurrency(row.openingBalance)}</dd>
        </div>
        <div>
          <dt>Juros do mês</dt>
          <dd className="positive">{formatCurrency(row.interest)}</dd>
        </div>
        <div>
          <dt>Aporte</dt>
          <dd>{formatCurrency(row.contribution)}</dd>
        </div>
        <div>
          <dt>Saldo final</dt>
          <dd>{formatCurrency(row.closingBalance)}</dd>
        </div>
        <div className="month-card__highlight">
          <dt>Rendimento acumulado</dt>
          <dd className="positive">{formatCurrency(row.cumulativeInterest)}</dd>
        </div>
      </dl>
    </article>
  )
}

export function MonthTable({ months }: MonthTableProps) {
  if (months.length === 0) {
    return (
      <p className="empty-state">
        Informe a duração em meses para ver a evolução mês a mês.
      </p>
    )
  }

  return (
    <>
      <div className="month-cards" aria-label="Detalhamento mensal">
        {months.map((row) => (
          <MonthCard key={row.month} row={row} />
        ))}
      </div>

      <div className="table-wrapper table-desktop">
        <table className="month-table">
          <thead>
            <tr>
              <th>Mês</th>
              <th>Saldo inicial</th>
              <th>Juros do mês</th>
              <th>Aporte</th>
              <th>Saldo final</th>
              <th>Rendimento acumulado</th>
            </tr>
          </thead>
          <tbody>
            {months.map((row) => (
              <tr key={row.month}>
                <td>{row.month}</td>
                <td>{formatCurrency(row.openingBalance)}</td>
                <td className="positive">{formatCurrency(row.interest)}</td>
                <td>{formatCurrency(row.contribution)}</td>
                <td>{formatCurrency(row.closingBalance)}</td>
                <td className="positive">
                  {formatCurrency(row.cumulativeInterest)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}
