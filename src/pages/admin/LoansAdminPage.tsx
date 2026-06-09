import React, { useState } from 'react';
import { Plus, Search } from 'lucide-react';
import { PageHeader, Card, LoanStatusBadge, Modal } from '../../components/ui';
import PaymentModal from '../../components/forms/PaymentModal';
import { useLoans } from '../../hooks/useQueries';
import { mockBorrowers, mockLoanProducts } from '../../data/mockData';
import { formatCurrency } from '../../utils/calculations';
import type { Loan } from '../../types';

export default function LoansAdminPage() {
  const { data: loans = [] } = useLoans();
  const [showCreate, setShowCreate] = useState(false);
  const [payLoan, setPayLoan] = useState<Loan | null>(null);

  return (
    <div className="p-6 max-w-7xl">
      <PageHeader title="Loan Management" subtitle={`${loans.length} loans total`}
        action={<button className="btn btn-primary btn-md" onClick={() => setShowCreate(true)}><Plus className="w-4 h-4" /> Create Loan</button>}
      />
      <div className="flex gap-3 mb-4">
        <div className="relative flex-1 max-w-sm"><Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-primary-400" /><input className="form-input pl-9" placeholder="Search loan ID or borrower..." /></div>
        <select className="form-select w-36"><option>All Status</option><option>Pending</option><option>Active</option><option>Overdue</option><option>Closed</option></select>
        <select className="form-select w-40"><option>All Products</option>{mockLoanProducts.map(p => <option key={p.id}>{p.name}</option>)}</select>
      </div>
      <Card padding={false}>
        <div className="table-container border-0 rounded-none">
          <table className="table-base">
            <thead><tr><th>Loan ID</th><th>Borrower</th><th>Product</th><th>Principal</th><th>Balance</th><th>Rate</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>
              {loans.map(loan => (
                <tr key={loan.id}>
                  <td className="font-mono text-xs">{loan.loanNumber}</td>
                  <td><div className="font-medium text-sm">{loan.borrower?.firstName} {loan.borrower?.lastName}</div></td>
                  <td className="text-sm">{loan.product?.name}</td>
                  <td className="font-mono text-sm">{formatCurrency(loan.principalAmount, 0)}</td>
                  <td className="font-mono text-sm text-danger-600 font-semibold">{formatCurrency(loan.outstandingBalance, 0)}</td>
                  <td className="font-mono text-sm">{(loan.interestRate * 100).toFixed(1)}%/mo</td>
                  <td><LoanStatusBadge status={loan.status} /></td>
                  <td>
                    <div className="flex gap-1.5">
                      <button className="btn btn-outline btn-sm" style={{fontSize:'11px',padding:'2px 8px'}}>Edit</button>
                      <button className="btn btn-success btn-sm" style={{fontSize:'11px',padding:'2px 8px'}} onClick={() => setPayLoan(loan as Loan)}>Pay</button>
                      <button className="btn btn-outline btn-sm" style={{fontSize:'11px',padding:'2px 8px'}}>View</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Modal isOpen={showCreate} onClose={() => setShowCreate(false)} title="Create Loan" size="md">
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div><label className="form-label">Borrower</label>
              <select className="form-select">{mockBorrowers.map(b => <option key={b.id}>{b.firstName} {b.lastName} ({b.borrowerCode})</option>)}</select>
            </div>
            <div><label className="form-label">Loan Product</label>
              <select className="form-select">{mockLoanProducts.map(p => <option key={p.id}>{p.name}</option>)}</select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="form-label">Principal (₱)</label><input className="form-input font-mono" type="number" defaultValue={50000} /></div>
            <div><label className="form-label">Interest Rate (%/mo)</label><input className="form-input font-mono" type="number" step="0.1" defaultValue={2.0} /></div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="form-label">Interest Type</label><select className="form-select"><option>Flat Rate</option><option>Diminishing Balance</option></select></div>
            <div><label className="form-label">Term (months)</label><input className="form-input font-mono" type="number" defaultValue={12} /></div>
          </div>
          <div><label className="form-label">Payment Frequency</label>
            <select className="form-select"><option>Monthly</option><option>Semi-monthly</option><option>Weekly</option><option>Daily</option></select>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="form-label">Processing Fee (₱)</label><input className="form-input font-mono" type="number" defaultValue={500} /></div>
            <div><label className="form-label">Disbursement Method</label>
              <select className="form-select"><option>GCash</option><option>Maya</option><option>Bank Transfer – BDO</option><option>Cash</option></select>
            </div>
          </div>
          <div className="flex gap-3 pt-2">
            <button className="btn btn-outline btn-md flex-1" onClick={() => setShowCreate(false)}>Cancel</button>
            <button className="btn btn-primary btn-md flex-1" onClick={() => { alert('Loan created! LF-2025-NEW001'); setShowCreate(false); }}>Create Loan</button>
          </div>
        </div>
      </Modal>

      <PaymentModal isOpen={!!payLoan} onClose={() => setPayLoan(null)} loan={payLoan} borrowerId={payLoan?.borrowerId} isAdmin />
    </div>
  );
}
