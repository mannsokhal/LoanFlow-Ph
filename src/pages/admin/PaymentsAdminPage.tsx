import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { PageHeader, Card, PaymentMethodBadge, Modal } from '../../components/ui';
import { usePayments } from '../../hooks/useQueries';
import { mockLoans, mockBorrowers, PH_BANKS } from '../../data/mockData';
import { formatCurrency } from '../../utils/calculations';
import { format } from 'date-fns';

export default function PaymentsAdminPage() {
  const { data: payments = [] } = usePayments();
  const [showRecord, setShowRecord] = useState(false);

  return (
    <div className="p-6 max-w-7xl">
      <PageHeader title="Payment Management" subtitle={`${payments.length} payments recorded`}
        action={<button className="btn btn-primary btn-md" onClick={() => setShowRecord(true)}><Plus className="w-4 h-4" /> Record Payment</button>}
      />
      <Card padding={false}>
        <div className="table-container border-0 rounded-none">
          <table className="table-base">
            <thead><tr><th>OR No.</th><th>Date</th><th>Borrower</th><th>Loan ID</th><th>Amount</th><th>Principal</th><th>Interest</th><th>Method</th><th>Status</th></tr></thead>
            <tbody>
              {payments.map(p => {
                const borrower = mockBorrowers.find(b => b.id === p.borrowerId);
                return (
                  <tr key={p.id}>
                    <td className="font-mono text-xs">{p.orNumber}</td>
                    <td className="text-sm">{format(new Date(p.paymentDate), 'MMM d, yyyy')}</td>
                    <td className="text-sm font-medium">{borrower?.firstName} {borrower?.lastName}</td>
                    <td className="font-mono text-xs text-primary-400">{p.loanId}</td>
                    <td className="font-mono font-semibold">{formatCurrency(p.amount, 0)}</td>
                    <td className="font-mono text-secondary-600 text-sm">{formatCurrency(p.principalApplied, 0)}</td>
                    <td className="font-mono text-danger-600 text-sm">{formatCurrency(p.interestApplied, 0)}</td>
                    <td><PaymentMethodBadge method={p.method} /></td>
                    <td><span className="badge badge-success">Posted</span></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>

      <Modal isOpen={showRecord} onClose={() => setShowRecord(false)} title="Record Payment">
        <div className="space-y-4">
          <div><label className="form-label">Loan ID</label><input className="form-input font-mono" placeholder="LF-XXXX-XXXX" /></div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="form-label">Amount (₱)</label><input className="form-input font-mono" type="number" placeholder="5000" /></div>
            <div><label className="form-label">Payment Date</label><input className="form-input" type="date" defaultValue={new Date().toISOString().split('T')[0]} /></div>
          </div>
          <div><label className="form-label">Payment Method</label>
            <select className="form-select"><option>GCash</option><option>Maya</option><option>Bank Transfer</option><option>Cash</option></select>
          </div>
          <div><label className="form-label">Reference / OR Number</label><input className="form-input font-mono" placeholder="Reference or OR number" /></div>
          <div><label className="form-label">Received By</label><input className="form-input" defaultValue="Ana Villanueva" /></div>
          <div className="flex gap-3 pt-2">
            <button className="btn btn-outline btn-md flex-1" onClick={() => setShowRecord(false)}>Cancel</button>
            <button className="btn btn-success btn-md flex-1" onClick={() => { alert('Payment posted! OR-2025-NEW001'); setShowRecord(false); }}>Post Payment</button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
