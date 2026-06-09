import React, { useState } from 'react';
import { PageHeader, Card, PaymentMethodBadge } from '../../components/ui';
import PaymentModal from '../../components/forms/PaymentModal';
import { useLoans, usePayments } from '../../hooks/useQueries';
import { useAuthStore } from '../../stores/authStore';
import { mockBorrowers } from '../../data/mockData';
import { formatCurrency } from '../../utils/calculations';
import { format } from 'date-fns';
import type { Loan } from '../../types';

export default function PaymentsPage() {
  const { user } = useAuthStore();
  const borrower = mockBorrowers.find(b => b.userId === user?.id) || mockBorrowers[0];
  const { data: loans = [] } = useLoans(borrower.id);
  const { data: payments = [] } = usePayments();
  const [payLoan, setPayLoan] = useState<Loan | null>(null);
  const activeLoans = loans.filter(l => l.status === 'active' || l.status === 'overdue');

  return (
    <div className="p-6 max-w-4xl">
      <PageHeader title="Payments" subtitle="Upcoming dues and payment history."
        action={<button className="btn btn-primary btn-md" onClick={() => setPayLoan(activeLoans[0] as Loan)}>Make a Payment</button>}
      />
      <Card className="p-5 mb-5">
        <h3 className="text-sm font-bold mb-4">Upcoming Payments</h3>
        <div className="space-y-3">
          {activeLoans.map(loan => (
            <div key={loan.id} className="flex items-center justify-between p-4 bg-warning-50 dark:bg-warning-900/10 border border-warning-200 dark:border-warning-800 rounded-xl">
              <div>
                <div className="font-semibold text-sm text-warning-700 dark:text-warning-400">Jun 15, 2025 — Due in 11 days</div>
                <div className="text-xs text-primary-400 mt-0.5">{loan.loanNumber} · {loan.product?.name}</div>
              </div>
              <div className="flex items-center gap-4">
                <div className="font-mono font-bold text-warning-700 dark:text-warning-400">{formatCurrency(loan.paymentAmount, 0)}</div>
                <button className="btn btn-primary btn-sm" onClick={() => setPayLoan(loan as Loan)}>Pay Now</button>
              </div>
            </div>
          ))}
        </div>
      </Card>
      <Card padding={false}>
        <div className="px-5 py-4 border-b border-primary-100 dark:border-primary-700">
          <h3 className="font-bold">Payment History</h3>
        </div>
        <div className="table-container border-0 rounded-none">
          <table className="table-base">
            <thead><tr><th>OR No.</th><th>Date</th><th>Loan</th><th>Amount</th><th>Principal</th><th>Interest</th><th>Method</th><th>Status</th></tr></thead>
            <tbody>
              {payments.map(p => (
                <tr key={p.id}>
                  <td className="font-mono text-xs">{p.orNumber}</td>
                  <td className="text-sm">{format(new Date(p.paymentDate), 'MMM d, yyyy')}</td>
                  <td className="font-mono text-xs text-primary-400">{p.loanId}</td>
                  <td className="font-mono font-semibold">{formatCurrency(p.amount, 0)}</td>
                  <td className="font-mono text-secondary-600 text-sm">{formatCurrency(p.principalApplied, 0)}</td>
                  <td className="font-mono text-danger-600 text-sm">{formatCurrency(p.interestApplied, 0)}</td>
                  <td><PaymentMethodBadge method={p.method} /></td>
                  <td><span className="badge badge-success">Posted</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
      <PaymentModal isOpen={!!payLoan} onClose={() => setPayLoan(null)} loan={payLoan} borrowerId={borrower.id} />
    </div>
  );
}
