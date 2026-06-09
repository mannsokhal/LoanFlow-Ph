import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CreditCard, Calendar, DollarSign, TrendingUp, Flame, Plus } from 'lucide-react';
import { KpiCard, PageHeader, Card, LoanStatusBadge, CreditRatingBadge, ProgressBar } from '../../components/ui';
import PaymentModal from '../../components/forms/PaymentModal';
import { useLoans, usePayments } from '../../hooks/useQueries';
import { useAuthStore } from '../../stores/authStore';
import { mockBorrowers } from '../../data/mockData';
import { formatCurrency } from '../../utils/calculations';
import { format } from 'date-fns';
import type { Loan } from '../../types';

export default function BorrowerDashboard() {
  const { user } = useAuthStore();
  const [payLoan, setPayLoan] = useState<Loan | null>(null);
  const borrower = mockBorrowers.find(b => b.userId === user?.id) || mockBorrowers[0];
  const { data: loans = [] } = useLoans(borrower.id);

  const activeLoans = loans.filter(l => l.status === 'active' || l.status === 'overdue');
  const totalBalance = activeLoans.reduce((s, l) => s + l.outstandingBalance, 0);
  const nextDue = activeLoans[0] ?? null;
  const paidMonths = 8;

  return (
    <div className="p-6 max-w-6xl">
      <PageHeader
        title={`Welcome back, ${user?.firstName}! 👋`}
        subtitle="Here's an overview of your loan accounts."
        action={<Link to="/portal/apply" className="btn btn-primary btn-md"><Plus className="w-4 h-4" />New Loan</Link>}
      />

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <KpiCard label="Active Loans" value={activeLoans.length} icon={CreditCard} />
        <KpiCard label="Outstanding Balance" value={formatCurrency(totalBalance, 0)} valueColor="text-danger-600 dark:text-danger-400" icon={DollarSign} />
        <KpiCard label="Next Due Date" value={nextDue ? 'Jun 15' : '—'} icon={Calendar} />
        <KpiCard label="Next Due Amount" value={nextDue ? formatCurrency(nextDue.paymentAmount, 0) : '—'} valueColor="text-warning-600" icon={TrendingUp} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-6">
        {/* Credit profile */}
        <Card className="p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold">Credit Profile</h3>
            <CreditRatingBadge rating={borrower.creditRating} showLabel />
          </div>
          <div className="space-y-3">
            {[
              { label: 'Credit Score', value: `${borrower.creditScore}/100`, pct: borrower.creditScore, color: 'bg-secondary-500' },
              { label: 'On-Time Rate', value: '96%', pct: 96, color: 'bg-success-500' },
              { label: 'Completed Loans', value: '3', pct: 75, color: 'bg-accent-500' },
            ].map(item => (
              <div key={item.label}>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-primary-500">{item.label}</span>
                  <span className="font-semibold">{item.value}</span>
                </div>
                <ProgressBar value={item.pct} max={100} color={item.color} />
              </div>
            ))}
          </div>
          <p className="text-xs text-success-600 dark:text-success-400 mt-3 font-medium">
            ✓ Your rating may improve to A next review.
          </p>
        </Card>

        {/* Payment streak */}
        <Card className="p-5 lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-bold flex items-center gap-2">
                <Flame className="w-4 h-4 text-warning-500" /> Payment Streak
              </h3>
              <p className="text-xs text-primary-400 mt-0.5">On-time payments build your credit score.</p>
            </div>
            <div className="text-3xl font-bold font-mono text-warning-500">
              {paidMonths}<span className="text-sm text-primary-400 ml-1">months</span>
            </div>
          </div>
          <div className="flex gap-1.5 mb-2">
            {Array.from({ length: 12 }).map((_, i) => (
              <div key={i} className={`flex-1 h-3 rounded-full ${i < paidMonths ? 'bg-success-500' : 'bg-primary-200 dark:bg-primary-700'}`} />
            ))}
          </div>
          <div className="flex justify-between text-xs text-primary-400">
            <span>Oct 2024</span><span>Sep 2025</span>
          </div>
        </Card>
      </div>

      {/* Active loans */}
      <Card padding={false}>
        <div className="px-5 py-4 border-b border-primary-100 dark:border-primary-700 flex items-center justify-between">
          <h3 className="font-bold">Active Loans</h3>
          <Link to="/portal/loans" className="text-sm text-secondary-600 hover:underline">View all →</Link>
        </div>
        {activeLoans.length === 0 ? (
          <div className="text-center py-12 text-primary-400">
            <CreditCard className="w-10 h-10 mx-auto mb-3 opacity-30" />
            <p className="text-sm mb-3">No active loans yet.</p>
            <Link to="/portal/apply" className="btn btn-primary btn-sm">Apply for a Loan</Link>
          </div>
        ) : (
          <div className="table-container border-0 rounded-none">
            <table className="table-base">
              <thead>
                <tr>
                  <th>Loan ID</th><th>Product</th><th>Principal</th><th>Balance</th>
                  <th>Progress</th><th>Status</th><th></th>
                </tr>
              </thead>
              <tbody>
                {activeLoans.map(loan => {
                  const progress = Math.round((loan.paidAmount / loan.totalRepayment) * 100);
                  return (
                    <tr key={loan.id}>
                      <td><span className="font-mono text-xs text-primary-400">{loan.loanNumber}</span></td>
                      <td className="font-medium text-sm">{loan.product?.name ?? 'Loan'}</td>
                      <td className="font-mono text-sm">{formatCurrency(loan.principalAmount, 0)}</td>
                      <td className="font-mono text-sm text-danger-600 dark:text-danger-400 font-semibold">{formatCurrency(loan.outstandingBalance, 0)}</td>
                      <td className="min-w-[120px]">
                        <ProgressBar value={progress} max={100} label={`${progress}% paid`} />
                      </td>
                      <td><LoanStatusBadge status={loan.status} /></td>
                      <td>
                        <button className="btn btn-primary btn-sm" onClick={() => setPayLoan(loan as Loan)}>
                          Pay
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      <PaymentModal
        isOpen={!!payLoan}
        onClose={() => setPayLoan(null)}
        loan={payLoan}
        borrowerId={borrower.id}
      />
    </div>
  );
}
