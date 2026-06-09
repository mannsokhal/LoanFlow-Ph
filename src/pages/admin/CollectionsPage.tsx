import React, { useState } from 'react';
import { MessageSquare, Plus } from 'lucide-react';
import { PageHeader, Card, KpiCard, AgingBadge, Modal } from '../../components/ui';
import { useCollections } from '../../hooks/useQueries';
import { formatCurrency } from '../../utils/calculations';

export default function CollectionsPage() {
  const { data: overdue = [] } = useCollections();
  const [showSms, setShowSms] = useState(false);
  const [showNote, setShowNote] = useState(false);

  return (
    <div className="p-6 max-w-7xl">
      <PageHeader title="Collections" subtitle="Delinquent accounts and follow-up tracking."
        action={
          <div className="flex gap-2">
            <button className="btn btn-outline btn-md">Export</button>
            <button className="btn btn-primary btn-md" onClick={() => setShowSms(true)}><MessageSquare className="w-4 h-4" /> SMS Blast</button>
          </div>
        }
      />
      <div className="grid grid-cols-4 gap-4 mb-5">
        <KpiCard label="🟢 Current" value={300} valueColor="text-success-600" />
        <KpiCard label="🟡 1–30 Days" value={28} valueColor="text-warning-600" />
        <KpiCard label="🟠 31–60 Days" value={12} valueColor="text-orange-600" />
        <KpiCard label="🔴 60+ Days" value={7} valueColor="text-danger-600" />
      </div>
      <Card padding={false}>
        <div className="table-container border-0 rounded-none">
          <table className="table-base">
            <thead><tr><th>Borrower</th><th>Loan ID</th><th>Balance</th><th>Days Overdue</th><th>Aging</th><th>Collector</th><th>Last Contact</th><th>Actions</th></tr></thead>
            <tbody>
              {overdue.map(loan => (
                <tr key={loan.id}>
                  <td>
                    <div className="font-semibold text-sm">{loan.borrower?.firstName} {loan.borrower?.lastName}</div>
                    <div className="font-mono text-xs text-primary-400">{loan.borrower?.mobile}</div>
                  </td>
                  <td className="font-mono text-xs">{loan.loanNumber}</td>
                  <td className="font-mono font-semibold text-danger-600">{formatCurrency(loan.outstandingBalance, 0)}</td>
                  <td className={`font-mono font-bold ${loan.daysOverdue > 30 ? 'text-danger-600' : 'text-warning-600'}`}>{loan.daysOverdue}d</td>
                  <td><AgingBadge bucket={loan.agingBucket} days={loan.daysOverdue} /></td>
                  <td className="text-sm">Ronnie Dela Cruz</td>
                  <td className="text-sm text-primary-400">Jun 2, 2025</td>
                  <td>
                    <div className="flex gap-1.5">
                      <button className="btn btn-outline btn-sm" style={{fontSize:'11px',padding:'2px 8px'}} onClick={() => setShowNote(true)}>Note</button>
                      <button className="btn btn-primary btn-sm" style={{fontSize:'11px',padding:'2px 8px'}} onClick={() => setShowSms(true)}>SMS</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Modal isOpen={showSms} onClose={() => setShowSms(false)} title="SMS Blast">
        <div className="space-y-4">
          <div><label className="form-label">Recipients</label>
            <select className="form-select">
              <option>All Borrowers with Due in 3 Days (45)</option>
              <option>All Overdue Borrowers (47)</option>
              <option>Custom Selection</option>
            </select>
          </div>
          <div><label className="form-label">Language</label>
            <div className="flex gap-2">
              <button className="btn btn-primary btn-sm">Tagalog</button>
              <button className="btn btn-outline btn-sm">English</button>
            </div>
          </div>
          <div><label className="form-label">Message</label>
            <textarea className="form-input resize-none" rows={4} defaultValue="Mahal na [Name], ang inyong bayad na ₱[Amount] ay due na sa [Date]. Maaari kayong magbayad sa pamamagitan ng GCash, Maya, o sa aming branch. Para sa katanungan, tawagan kami sa 0917-123-4567." />
          </div>
          <div className="bg-primary-50 dark:bg-primary-900/50 rounded-lg p-3 text-xs text-primary-500">
            Characters: 142/160 · SMS Count: 1 · Est. Cost: ₱4.50 × 45 = ₱202.50
          </div>
          <div className="flex gap-3">
            <button className="btn btn-outline btn-md flex-1" onClick={() => setShowSms(false)}>Cancel</button>
            <button className="btn btn-primary btn-md flex-1" onClick={() => { alert('SMS blast sent to 45 recipients!'); setShowSms(false); }}>📱 Send SMS Blast</button>
          </div>
        </div>
      </Modal>

      <Modal isOpen={showNote} onClose={() => setShowNote(false)} title="Add Collection Note">
        <div className="space-y-4">
          <div><label className="form-label">Contact Method</label>
            <select className="form-select"><option>Phone Call</option><option>SMS</option><option>Email</option><option>Field Visit</option></select>
          </div>
          <div><label className="form-label">Outcome</label>
            <select className="form-select"><option>No Answer</option><option>Promise to Pay</option><option>Payment Made</option><option>Dispute</option></select>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="form-label">Promise Date</label><input className="form-input" type="date" /></div>
            <div><label className="form-label">Promise Amount (₱)</label><input className="form-input font-mono" type="number" /></div>
          </div>
          <div><label className="form-label">Notes</label><textarea className="form-input resize-none" rows={3} placeholder="Enter collection notes..." /></div>
          <div><label className="form-label">Follow-up Date</label><input className="form-input" type="date" /></div>
          <div className="flex gap-3">
            <button className="btn btn-outline btn-md flex-1" onClick={() => setShowNote(false)}>Cancel</button>
            <button className="btn btn-primary btn-md flex-1" onClick={() => { alert('Note saved!'); setShowNote(false); }}>Save Note</button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
