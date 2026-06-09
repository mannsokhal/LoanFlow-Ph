import React, { useState } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell
} from 'recharts';
import { Calculator, TrendingUp } from 'lucide-react';
import { FrequencySelector, Card } from '../ui';
import AmortizationTable from '../charts/AmortizationTable';
import { runLoanCalculation, formatCurrency, formatPercent } from '../../utils/calculations';
import type { InterestType, PaymentFrequency } from '../../types';

interface Props {
  compact?: boolean;
  darkBg?: boolean;
  defaultPrincipal?: number;
  defaultRate?: number;
  defaultTerm?: number;
}

export default function LoanCalculator({ compact = false, darkBg = false, defaultPrincipal = 50000, defaultRate = 2, defaultTerm = 12 }: Props) {
  const [principal, setPrincipal] = useState(defaultPrincipal);
  const [monthlyRate, setMonthlyRate] = useState(defaultRate);
  const [termMonths, setTermMonths] = useState(defaultTerm);
  const [interestType, setInterestType] = useState<InterestType>('flat');
  const [frequency, setFrequency] = useState<PaymentFrequency>('monthly');
  const [showAmort, setShowAmort] = useState(false);

  const calc = React.useMemo(() => {
    if (!principal || !monthlyRate || !termMonths) return null;
    return runLoanCalculation(principal, interestType, monthlyRate / 100, termMonths, frequency);
  }, [principal, monthlyRate, termMonths, interestType, frequency]);

  // Chart data – first 12 periods max
  const chartData = calc?.schedule.slice(0, 12).map(row => ({
    period: row.period,
    principal: Math.round(row.principal),
    interest: Math.round(row.interest),
  })) || [];

  const inputClass = darkBg
    ? 'w-full bg-white/10 border border-white/20 rounded-lg px-3 py-2.5 text-white placeholder-white/40 focus:outline-none focus:border-white/50 font-mono'
    : 'form-input font-mono';

  const labelClass = darkBg
    ? 'block text-xs font-semibold text-white/60 uppercase tracking-wider mb-1.5'
    : 'form-label';

  return (
    <div className={compact ? '' : ''}>
      <div className={compact ? 'grid grid-cols-1 gap-6' : 'grid grid-cols-1 lg:grid-cols-2 gap-6'}>
        {/* Input panel */}
        <div className={darkBg ? 'bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-sm' : 'card p-6'}>
          {!compact && (
            <div className="flex items-center gap-2 mb-6">
              <Calculator className="w-5 h-5 text-secondary-500" />
              <h3 className={darkBg ? 'text-lg font-bold text-white' : 'text-lg font-bold'}>Loan Parameters</h3>
            </div>
          )}

          {/* Principal */}
          <div className="mb-4">
            <label className={labelClass}>Principal Amount</label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-secondary-500 font-bold">₱</span>
              <input
                type="number"
                value={principal}
                onChange={e => setPrincipal(Number(e.target.value))}
                className={inputClass}
                style={{ paddingLeft: '1.75rem' }}
                min={1000}
                max={2000000}
              />
            </div>
          </div>

          {/* Interest type */}
          <div className="mb-4">
            <label className={labelClass}>Interest Type</label>
            <div className="grid grid-cols-2 gap-2">
              {(['flat', 'diminishing'] as InterestType[]).map(t => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setInterestType(t)}
                  className={`py-2 rounded-lg text-sm font-medium transition-all border ${
                    interestType === t
                      ? darkBg ? 'bg-secondary-600 border-secondary-600 text-white' : 'bg-secondary-600 border-secondary-600 text-white'
                      : darkBg ? 'bg-white/10 border-white/20 text-white/70 hover:bg-white/15' : 'bg-transparent border-primary-200 dark:border-primary-600 text-primary-500 hover:border-secondary-400'
                  }`}
                >
                  {t === 'flat' ? 'Flat Rate' : 'Diminishing Balance'}
                </button>
              ))}
            </div>
          </div>

          {/* Rate */}
          <div className="mb-4">
            <label className={labelClass}>Monthly Interest Rate (%)</label>
            <input
              type="number"
              value={monthlyRate}
              onChange={e => setMonthlyRate(Number(e.target.value))}
              step={0.1}
              min={0.1}
              max={10}
              className={inputClass}
            />
          </div>

          {/* Frequency */}
          <div className="mb-4">
            <label className={labelClass}>Payment Frequency</label>
            <FrequencySelector value={frequency} onChange={v => setFrequency(v as PaymentFrequency)} />
          </div>

          {/* Term */}
          <div>
            <label className={labelClass}>Loan Term (months)</label>
            <input
              type="number"
              value={termMonths}
              onChange={e => setTermMonths(Number(e.target.value))}
              min={1}
              max={60}
              className={inputClass}
            />
          </div>
        </div>

        {/* Results panel */}
        {calc && (
          <div className="flex flex-col gap-4">
            {/* Summary */}
            <div className={darkBg ? 'bg-accent-500/20 border border-accent-400/30 rounded-2xl p-6' : 'card p-6 bg-secondary-50 dark:bg-secondary-900/20 border-secondary-200 dark:border-secondary-800'}>
              <div className={`text-center mb-4`}>
                <div className={`text-xs font-semibold uppercase tracking-wider mb-1 ${darkBg ? 'text-accent-300' : 'text-secondary-500 dark:text-secondary-400'}`}>
                  {frequency === 'monthly' ? 'Monthly' : frequency === 'weekly' ? 'Weekly' : frequency === 'daily' ? 'Daily' : 'Semi-Monthly'} Payment
                </div>
                <div className={`text-4xl font-bold font-mono ${darkBg ? 'text-accent-300' : 'text-secondary-700 dark:text-secondary-300'}`}>
                  {formatCurrency(calc.periodicPayment, 0)}
                </div>
              </div>
              <div className={`grid grid-cols-2 gap-3`}>
                {[
                  { label: 'Total Repayment', value: formatCurrency(calc.totalRepayment, 0), color: '' },
                  { label: 'Total Interest', value: formatCurrency(calc.totalInterest, 0), color: darkBg ? 'text-red-300' : 'text-danger-600 dark:text-danger-400' },
                  { label: 'Effective APR', value: formatPercent(calc.effectiveApr), color: darkBg ? 'text-yellow-300' : 'text-warning-600 dark:text-warning-400' },
                  { label: 'Total Periods', value: `${calc.periods}`, color: '' },
                ].map(item => (
                  <div key={item.label} className={`p-3 rounded-xl ${darkBg ? 'bg-white/10' : 'bg-white dark:bg-primary-800 border border-primary-100 dark:border-primary-700'}`}>
                    <div className={`text-xs mb-1 ${darkBg ? 'text-white/50' : 'text-primary-400'}`}>{item.label}</div>
                    <div className={`text-base font-bold font-mono ${item.color || (darkBg ? 'text-white' : 'text-primary-900 dark:text-primary-100')}`}>{item.value}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Mini bar chart */}
            {!compact && chartData.length > 0 && (
              <div className={darkBg ? 'bg-white/5 border border-white/10 rounded-2xl p-4' : 'card p-4'}>
                <div className="flex items-center gap-2 mb-3">
                  <TrendingUp className="w-4 h-4 text-secondary-500" />
                  <span className={`text-sm font-semibold ${darkBg ? 'text-white' : ''}`}>Principal vs Interest Breakdown</span>
                  <div className="flex items-center gap-3 ml-auto text-xs">
                    <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-sm bg-secondary-500 inline-block" /> Principal</span>
                    <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-sm bg-accent-400 inline-block" /> Interest</span>
                  </div>
                </div>
                <ResponsiveContainer width="100%" height={120}>
                  <BarChart data={chartData} barSize={12} margin={{ top: 4, right: 4, bottom: 0, left: 4 }}>
                    <XAxis dataKey="period" tick={{ fontSize: 10 }} tickLine={false} axisLine={false} />
                    <YAxis hide />
                    <Tooltip
                      formatter={(val: number, name: string) => [formatCurrency(val, 0), name === 'principal' ? 'Principal' : 'Interest']}
                      labelFormatter={l => `Period ${l}`}
                      contentStyle={{ fontSize: 12, borderRadius: 8 }}
                    />
                    <Bar dataKey="principal" stackId="a" fill="#2563EB" radius={[0, 0, 0, 0]} />
                    <Bar dataKey="interest" stackId="a" fill="#14B8A6" radius={[3, 3, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Amortization table toggle */}
      {calc && !compact && (
        <div className="mt-6">
          <button
            onClick={() => setShowAmort(v => !v)}
            className={`text-sm font-medium flex items-center gap-1 ${darkBg ? 'text-accent-300 hover:text-accent-200' : 'text-secondary-600 hover:text-secondary-800 dark:text-secondary-400'}`}
          >
            {showAmort ? '▲ Hide' : '▼ Show'} Amortization Schedule ({calc.periods} periods)
          </button>
          {showAmort && (
            <div className="mt-4">
              <AmortizationTable rows={calc.schedule} />
            </div>
          )}
        </div>
      )}
    </div>
  );
}
