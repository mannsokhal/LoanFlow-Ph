import React from 'react';
import { Link } from 'react-router-dom';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  AreaChart, Area, CartesianGrid, Legend,
} from 'recharts';
import { TrendingUp, Users, DollarSign, AlertTriangle, Building2, ArrowRight } from 'lucide-react';
import { KpiCard, PageHeader, Card, AgingBadge } from '../../components/ui';
import { usePortfolioSummary } from '../../hooks/useQueries';
import { formatCurrency, formatCurrencyCompact, formatPercent } from '../../utils/calculations';

const BRANCH_STATUS: Record<number, { label: string; className: string }> = {
  0: { label: 'On Track', className: 'badge badge-success' },
  1: { label: 'Watch', className: 'badge badge-warning' },
  2: { label: 'At Risk', className: 'badge badge-danger' },
};

export default function AdminOverview() {
  const { data: portfolio, isLoading } = usePortfolioSummary();

  if (isLoading || !portfolio) {
    return (
      <div className="p-6 flex items-center justify-center min-h-[50vh]">
        <div className="text-primary-400 text-sm">Loading dashboard…</div>
      </div>
    );
  }

  const chartData = portfolio.monthlyDisbursements.map((d, i) => ({
    month: d.month,
    disbursed: d.amount / 1_000_000,
    collected: (portfolio.monthlyCollections[i]?.amount ?? 0) / 1_000_000,
  }));

  const agingData = [
    { label: 'Current', value: portfolio.agingBuckets.current, color: '#22C55E', pct: portfolio.agingBuckets.current / portfolio.activeLoans * 100 },
    { label: '1–30 Days', value: portfolio.agingBuckets.days1_30, color: '#F59E0B', pct: portfolio.agingBuckets.days1_30 / portfolio.activeLoans * 100 },
    { label: '31–60 Days', value: portfolio.agingBuckets.days31_60, color: '#EA580C', pct: portfolio.agingBuckets.days31_60 / portfolio.activeLoans * 100 },
    { label: '61–90 Days', value: portfolio.agingBuckets.days61_90, color: '#EF4444', pct: portfolio.agingBuckets.days61_90 / portfolio.activeLoans * 100 },
    { label: '90+ Days', value: portfolio.agingBuckets.days90plus, color: '#7F1D1D', pct: portfolio.agingBuckets.days90plus / portfolio.activeLoans * 100 },
  ];

  return (
    <div className="p-6 max-w-7xl">
      <PageHeader
        title="Overview Dashboard"
        subtitle="June 2025 · All Branches"
      />

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <KpiCard
          label="Total Portfolio"
          value={formatCurrencyCompact(portfolio.totalPortfolio)}
          icon={DollarSign}
          trend={{ value: '8.2% vs last month', up: true }}
        />
        <KpiCard
          label="Collections Today"
          value={formatCurrencyCompact(portfolio.collectionsToday)}
          icon={TrendingUp}
          trend={{ value: '12% vs yesterday', up: true }}
        />
        <KpiCard
          label="Disbursed This Month"
          value={formatCurrencyCompact(portfolio.disbursedThisMonth)}
          icon={DollarSign}
          trend={{ value: '5.1% vs last month', up: true }}
        />
        <KpiCard
          label="Delinquent Accounts"
          value={portfolio.delinquentCount}
          valueColor="text-danger-600 dark:text-danger-400"
          icon={AlertTriangle}
          trend={{ value: '3 new this week', up: false }}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-5">
        {/* Monthly chart */}
        <Card className="p-5">
          <h3 className="text-sm font-bold mb-1">Monthly Disbursements vs Collections (₱M)</h3>
          <p className="text-xs text-primary-400 mb-4">6-month comparison</p>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={chartData} margin={{ top: 4, right: 8, bottom: 0, left: -10 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip formatter={(v: number) => [`₱${v.toFixed(2)}M`]} contentStyle={{ fontSize: 12, borderRadius: 8 }} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Area type="monotone" dataKey="disbursed" name="Disbursed" stroke="#2563EB" fill="#DBEAFE" strokeWidth={2} />
              <Area type="monotone" dataKey="collected" name="Collected" stroke="#14B8A6" fill="#CCFBF1" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        {/* Delinquency aging */}
        <Card className="p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-bold">Delinquency Aging Buckets</h3>
              <p className="text-xs text-primary-400">Out of {portfolio.activeLoans} active accounts</p>
            </div>
            <Link to="/admin/collections" className="text-xs text-secondary-600 hover:underline flex items-center gap-1">
              View All <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="space-y-3">
            {agingData.map(item => (
              <div key={item.label} className="flex items-center gap-3">
                <div className="text-sm font-medium w-20 shrink-0">{item.label}</div>
                <div className="flex-1 h-2.5 bg-primary-100 dark:bg-primary-700 rounded-full overflow-hidden">
                  <div className="h-full rounded-full transition-all duration-700" style={{ width: `${item.pct}%`, background: item.color }} />
                </div>
                <div className="text-sm font-bold font-mono w-8 text-right">{item.value}</div>
              </div>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t border-primary-100 dark:border-primary-700 flex items-center justify-between">
            <span className="text-xs text-primary-400">Collection Efficiency</span>
            <span className="text-lg font-bold text-success-600">{formatPercent(portfolio.collectionEfficiency)}</span>
          </div>
        </Card>
      </div>

      {/* Branch performance */}
      <Card padding={false}>
        <div className="px-5 py-4 border-b border-primary-100 dark:border-primary-700 flex items-center justify-between">
          <h3 className="font-bold flex items-center gap-2"><Building2 className="w-4 h-4 text-primary-400" /> Branch Performance</h3>
          <Link to="/admin/branches" className="text-sm text-secondary-600 hover:underline">Manage Branches →</Link>
        </div>
        <div className="table-container border-0 rounded-none">
          <table className="table-base">
            <thead>
              <tr><th>Branch</th><th>Portfolio (₱)</th><th>Active Loans</th><th>Collection Rate</th><th>Delinquents</th><th>Status</th></tr>
            </thead>
            <tbody>
              {portfolio.branchPerformance.map((b, i) => (
                <tr key={b.branchId}>
                  <td className="font-medium">{b.branchName}</td>
                  <td className="font-mono">{formatCurrency(b.portfolio, 0)}</td>
                  <td className="font-mono">{b.activeLoans}</td>
                  <td>
                    <span className={`font-semibold ${b.collectionRate >= 0.95 ? 'text-success-600' : b.collectionRate >= 0.88 ? 'text-warning-600' : 'text-danger-600'}`}>
                      {formatPercent(b.collectionRate)}
                    </span>
                  </td>
                  <td className={`font-mono ${b.delinquents > 10 ? 'text-danger-600 font-bold' : ''}`}>{b.delinquents}</td>
                  <td>
                    <span className={BRANCH_STATUS[b.delinquents > 15 ? 2 : b.delinquents > 5 ? 1 : 0].className}>
                      {BRANCH_STATUS[b.delinquents > 15 ? 2 : b.delinquents > 5 ? 1 : 0].label}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
