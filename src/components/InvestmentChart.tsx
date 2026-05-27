import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import type { MonthSnapshot } from '../lib/compoundInterest'
import { formatCurrency } from '../lib/format'
import { useMediaQuery } from '../hooks/useMediaQuery'

interface InvestmentChartProps {
  months: MonthSnapshot[]
}

export function InvestmentChart({ months }: InvestmentChartProps) {
  const isMobile = useMediaQuery('(max-width: 640px)')

  if (months.length === 0) {
    return null
  }

  const data = months.map((row) => ({
    month: row.month,
    montante: row.closingBalance,
    aportes: row.cumulativeContributions,
    rendimento: row.cumulativeInterest,
  }))

  const chartHeight = isMobile ? 260 : 320
  const margin = isMobile
    ? { top: 4, right: 4, left: 0, bottom: 4 }
    : { top: 8, right: 16, left: 8, bottom: 8 }

  return (
    <div className="chart-container">
      <h2>Evolução do investimento</h2>
      <div className="chart-inner">
        <ResponsiveContainer width="100%" height={chartHeight}>
          <LineChart data={data} margin={margin}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
            <XAxis
              dataKey="month"
              tick={{ fill: 'var(--text)', fontSize: isMobile ? 11 : 12 }}
              interval={isMobile ? 'preserveStartEnd' : undefined}
            />
            <YAxis
              width={isMobile ? 44 : 60}
              tickFormatter={(v) =>
                new Intl.NumberFormat('pt-BR', {
                  notation: 'compact',
                  compactDisplay: 'short',
                }).format(v)
              }
              tick={{ fill: 'var(--text)', fontSize: isMobile ? 10 : 12 }}
            />
            <Tooltip
              formatter={(value) =>
                formatCurrency(
                  typeof value === 'number' ? value : Number(value),
                )
              }
              labelFormatter={(label) => `Mês ${label}`}
              contentStyle={{
                background: 'var(--bg)',
                border: '1px solid var(--border)',
                borderRadius: 8,
                fontSize: isMobile ? 12 : 14,
              }}
            />
            <Legend
              wrapperStyle={{
                fontSize: isMobile ? 11 : 13,
                paddingTop: isMobile ? 8 : 12,
              }}
              layout={isMobile ? 'vertical' : 'horizontal'}
              align={isMobile ? 'left' : 'center'}
            />
            <Line
              type="monotone"
              dataKey="montante"
              name="Montante"
              stroke="var(--accent)"
              strokeWidth={isMobile ? 1.5 : 2}
              dot={false}
            />
            <Line
              type="monotone"
              dataKey="aportes"
              name="Total aportado"
              stroke="#3b82f6"
              strokeWidth={isMobile ? 1.5 : 2}
              dot={false}
            />
            <Line
              type="monotone"
              dataKey="rendimento"
              name="Rendimento"
              stroke="#22c55e"
              strokeWidth={isMobile ? 1.5 : 2}
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
