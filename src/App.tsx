import { useMemo, useState } from 'react'
import { InvestmentChart } from './components/InvestmentChart'
import { InvestmentForm } from './components/InvestmentForm'
import { MonthTable } from './components/MonthTable'
import { SummaryCards } from './components/SummaryCards'
import { simulateCompoundInterest } from './lib/compoundInterest'
import './App.css'

function parseNonNegative(value: string): number {
  const parsed = Number.parseFloat(value)
  if (Number.isNaN(parsed) || parsed < 0) return 0
  return parsed
}

function parsePositiveInt(value: string): number {
  const parsed = Number.parseInt(value, 10)
  if (Number.isNaN(parsed) || parsed < 1) return 0
  return parsed
}

function App() {
  const [initialAmount, setInitialAmount] = useState('10000')
  const [monthlyRate, setMonthlyRate] = useState('1')
  const [monthlyContribution, setMonthlyContribution] = useState('500')
  const [months, setMonths] = useState('24')

  const summary = useMemo(() => {
    const monthCount = parsePositiveInt(months)
    if (monthCount === 0) {
      return {
        months: [],
        finalBalance: parseNonNegative(initialAmount),
        totalContributed: parseNonNegative(initialAmount),
        totalInterest: 0,
      }
    }

    return simulateCompoundInterest({
      initialAmount: parseNonNegative(initialAmount),
      monthlyRatePercent: parseNonNegative(monthlyRate),
      monthlyContribution: parseNonNegative(monthlyContribution),
      months: monthCount,
    })
  }, [initialAmount, monthlyRate, monthlyContribution, months])

  return (
    <div className="app">
      <header className="app-header">
        <h1>Juros compostos</h1>
        <p className="subtitle">
          Simule um investimento com montante inicial, taxa mensal e aportes
          recorrentes. Os juros são aplicados sobre o saldo e, em seguida, o
          aporte mensal é somado.
        </p>
      </header>

      <InvestmentForm
        initialAmount={initialAmount}
        monthlyRate={monthlyRate}
        monthlyContribution={monthlyContribution}
        months={months}
        onInitialAmountChange={setInitialAmount}
        onMonthlyRateChange={setMonthlyRate}
        onMonthlyContributionChange={setMonthlyContribution}
        onMonthsChange={setMonths}
      />

      <SummaryCards
        finalBalance={summary.finalBalance}
        totalContributed={summary.totalContributed}
        totalInterest={summary.totalInterest}
      />

      <InvestmentChart months={summary.months} />

      <section className="results-section">
        <h2>Detalhamento mensal</h2>
        <MonthTable months={summary.months} />
      </section>
    </div>
  )
}

export default App
