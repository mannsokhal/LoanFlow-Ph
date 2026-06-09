import React, { useState } from 'react';
import { FileText, Download, Eye } from 'lucide-react';
import { PageHeader, Card, Tabs, LoanStatusBadge, ProgressBar, Modal } from '../../components/ui';
import AmortizationTable from '../../components/charts/AmortizationTable';
import PaymentModal from '../../components/forms/PaymentModal';
import { useLoans } from '../../hooks/useQueries';
import { useAuthStore } from '../../stores/authStore';
import { mockBorrowers } from '../../data/mockData';
import { formatCurrency, buildAmortizationSchedule } from '../../utils/calculations';
import type { Loan } from '../../types';
import { generatePromissoryNote } from '../../utils/pdfGenerator';

export default function MyLoansPage() {
  const { user } = useAuthStore();
  const borrower = mockBorrowers.find(b => b.userId === user?.id) || mockBorrowers[0];
  const { data: loans = [] } = useLoans(borrower.id);
  const [tab, setTab] = useState('active');
  const [payLoan, setPayLoan] = useState<Loan | null>(null);
  const [schedLoan, setSchedLoan] = useState<Loan | null>(null);

  const active = loans.filter(l => l.status === 'active' || l.status === 'overdue');
  const closed = loans.filter(l => l.status === 'closed');
  const restructured = loans.filter(l => l.status === 'restructured');

  const schedRows = schedLoan ? buildAmortizationSchedule(
    schedLoan.principalAmount, schedLoan.interestType, schedLoan.interestRate,
    schedLoan.termMonths, schedLoan.paymentFrequency
  ) : [];

  return (
    <div className="p-6 max-w-5xl">
      <PageHeader title="My Loans" subtitle="View and manage all your loan accounts." />
      <Tabs
        tabs={[{ id: 'active', label: 'Active', count: active.length }, { id: 'closed', label: 'Closed', count: closed.length }, { id: 'restructured', label: 'Restructured', count: restructured.length }]}
        activeTab={tab}
        onChange={setTab}
      />

      {tab === 'active' && (
        <div className="space-y-4">
          {active.length === 0 && <div className="text-center py-10 text-primary-400">No active loans.</div>}
          {active.map(loan => {
            const progress = Math.round((loan.paidAmount / loan.totalRepayment) * 100);
            return (
              <Card key={loan.id} className="p-5">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <span className="font-mono text-xs text-primary-400">{loan.loanNumber}</span>
                    <div className="text-lg font-bold">{loan.product?.name} – {formatCurrency(loan.principalAmount, 0)}</div>
                    <div className="text-sm text-primary-400">
                      {loan.interestType === 'flat' ? 'Flat' : 'Diminishing'} {(loan.interestRate * 100).toFixed(1)}%/mo · {loan.termMonths} months · {loan.paymentFrequency}
                    </div>
                  </div>
                  <LoanStatusBadge status={loan.status} />
                </div>
                <div className="grid grid-cols-4 gap-4 mb-4">
                  <div><div className="text-xs text-primary-400 mb-0.5">Outstanding</div><div className="font-mono font-bold text-danger-600">{formatCurrency(loan.outstandingBalance, 0)}</div></div>
                  <div><div className="text-xs text-primary-400 mb-0.5">Next Payment</div><div className="font-mono font-semibold">{formatCurrency(loan.paymentAmount, 0)}</div></div>
                  <div><div className="text-xs text-primary-400 mb-0.5">Due Date</div><div className="text-sm font-medium">Jun 15, 2025</div></div>
                  <div><div className="text-xs text-primary-400 mb-0.5">Progress</div><div className="text-sm font-medium">{progress}% paid</div></div>
                </div>
                <ProgressBar value={progress} max={100} />
                <div className="flex gap-2 mt-4">
                  <button className="btn btn-primary btn-sm" onClick={() => setPayLoan(loan as Loan)}>Make Payment</button>
                  <button className="btn btn-outline btn-sm" onClick={() => setSchedLoan(loan as Loan)}><Eye className="w-3.5 h-3.5" /> Schedule</button>
                  <button className="btn btn-outline btn-sm" onClick={() => generatePromissoryNote(loan as Loan, borrower)}><Download className="w-3.5 h-3.5" /> Promissory Note</button>
                </div>
              </Card>
            );
          })}
        </div>
      )}

      {tab === 'closed' && (
        <div className="table-container">
          <table className="table-base">
            <thead><tr><th>Loan ID</th><th>Product</th><th>Principal</th><th>Closed Date</th><th>Status</th></tr></thead>
            <tbody>
              {closed.length === 0 && <tr><td colSpan={5} className="text-center py-8 text-primary-400">No closed loans.</td></tr>}
              {closed.map(l => (
                <tr key={l.id}>
                  <td className="font-mono text-xs">{l.loanNumber}</td>
                  <td>{l.product?.name}</td>
                  <td className="font-mono">{formatCurrency(l.principalAmount, 0)}</td>
                  <td>—</td>
                  <td><span className="badge badge-info">Fully Paid</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'restructured' && (
        <div className="text-center py-10 text-primary-400">No restructured loans.</div>
      )}

      <PaymentModal isOpen={!!payLoan} onClose={() => setPayLoan(null)} loan={payLoan} borrowerId={borrower.id} />

      <Modal isOpen={!!schedLoan} onClose={() => setSchedLoan(null)} title={`Amortization Schedule – ${schedLoan?.loanNumber}`} size="xl">
        {schedLoan && <AmortizationTable rows={schedRows} showStatus />}
      </Modal>
    </div>
  );
}
