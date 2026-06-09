import React, { useState } from 'react';
import { Plus, Search } from 'lucide-react';
import { PageHeader, Card, CreditRatingBadge, Modal } from '../../components/ui';
import { useBorrowers } from '../../hooks/useQueries';
import { MANDALUYONG_BARANGAYS, EMPLOYMENT_TYPE_LABELS } from '../../data/mockData';

export default function BorrowersPage() {
  const [search, setSearch] = useState('');
  const [showAdd, setShowAdd] = useState(false);
  const { data: borrowers = [] } = useBorrowers(search);

  const statusClass = { active: 'badge badge-success', overdue: 'badge badge-danger', inactive: 'badge badge-neutral' };

  return (
    <div className="p-6 max-w-6xl">
      <PageHeader title="Borrower Management" subtitle={`${borrowers.length} borrowers`}
        action={<button className="btn btn-primary btn-md" onClick={() => setShowAdd(true)}><Plus className="w-4 h-4" /> Add Borrower</button>}
      />
      <div className="flex gap-3 mb-4">
        <div className="relative flex-1 max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-primary-400" />
          <input className="form-input pl-9" placeholder="Search borrowers..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <select className="form-select w-40">
          <option>All Ratings</option>
          {['A','B','C','D','E'].map(r => <option key={r}>Rating {r}</option>)}
        </select>
        <select className="form-select w-40">
          <option>All Branches</option>
          <option>Mandaluyong HQ</option>
          <option>Quezon City</option>
          <option>Cavite</option>
        </select>
      </div>
      <Card padding={false}>
        <div className="table-container border-0 rounded-none">
          <table className="table-base">
            <thead>
              <tr><th>Borrower</th><th>Mobile</th><th>Address (Brgy.)</th><th>Credit</th><th>Active Loans</th><th>Balance</th><th>Status</th><th></th></tr>
            </thead>
            <tbody>
              {borrowers.map(b => (
                <tr key={b.id}>
                  <td>
                    <div className="font-semibold text-sm">{b.firstName} {b.lastName}</div>
                    <div className="text-xs text-primary-400 font-mono">{b.borrowerCode}</div>
                  </td>
                  <td className="font-mono text-sm">{b.mobile}</td>
                  <td className="text-sm">{b.currentAddress.barangay}, {b.currentAddress.municipality}</td>
                  <td><CreditRatingBadge rating={b.creditRating} showLabel size="sm" /></td>
                  <td className="text-center font-mono">2</td>
                  <td className="font-mono text-danger-600">₱42,350</td>
                  <td>
                    <span className={b.isBlacklisted ? 'badge badge-danger' : 'badge badge-success'}>
                      {b.isBlacklisted ? 'Blacklisted' : 'Active'}
                    </span>
                  </td>
                  <td>
                    <button className="btn btn-outline btn-sm">View</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Modal isOpen={showAdd} onClose={() => setShowAdd(false)} title="Add Borrower" size="md">
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div><label className="form-label">First Name</label><input className="form-input" placeholder="Juan" /></div>
            <div><label className="form-label">Last Name</label><input className="form-input" placeholder="dela Cruz" /></div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="form-label">Date of Birth</label><input className="form-input" type="date" /></div>
            <div><label className="form-label">Mobile</label><input className="form-input font-mono" placeholder="0917-XXX-XXXX" /></div>
          </div>
          <div><label className="form-label">Barangay, City</label>
            <div className="grid grid-cols-2 gap-3">
              <select className="form-select">{MANDALUYONG_BARANGAYS.map(b => <option key={b}>{b}</option>)}</select>
              <input className="form-input" placeholder="City/Municipality" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="form-label">Employment Type</label>
              <select className="form-select">{Object.entries(EMPLOYMENT_TYPE_LABELS).map(([v,l]) => <option key={v} value={v}>{l}</option>)}</select>
            </div>
            <div><label className="form-label">Monthly Income (₱)</label><input className="form-input font-mono" placeholder="25000" type="number" /></div>
          </div>
          <div><label className="form-label">Initial Credit Rating</label>
            <select className="form-select">
              {[['A','Excellent'],['B','Good'],['C','Fair'],['D','At Risk']].map(([v,l]) => <option key={v} value={v}>{v} – {l}</option>)}
            </select>
          </div>
          <div className="flex gap-3 pt-2">
            <button className="btn btn-outline btn-md flex-1" onClick={() => setShowAdd(false)}>Cancel</button>
            <button className="btn btn-primary btn-md flex-1" onClick={() => { alert('Borrower created!'); setShowAdd(false); }}>Save Borrower</button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
