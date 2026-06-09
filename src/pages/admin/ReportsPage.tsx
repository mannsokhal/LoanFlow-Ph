import React from 'react';
import { Download, FileText } from 'lucide-react';
import { PageHeader, Card } from '../../components/ui';

const REPORTS = [
  { icon: '📊', title: 'Portfolio Report', desc: 'By product, branch, and loan officer', color: 'bg-blue-50 dark:bg-blue-900/20' },
  { icon: '💰', title: 'Collection Report', desc: 'Daily / weekly / monthly collections', color: 'bg-green-50 dark:bg-green-900/20' },
  { icon: '⚠️', title: 'Delinquency Report', desc: 'Aging buckets + at-risk accounts', color: 'bg-red-50 dark:bg-red-900/20' },
  { icon: '📈', title: 'Revenue Report', desc: 'Interest earned and fees collected', color: 'bg-teal-50 dark:bg-teal-900/20' },
  { icon: '🏢', title: 'Branch Performance', desc: 'Per-branch comparison and trends', color: 'bg-purple-50 dark:bg-purple-900/20' },
  { icon: '⭐', title: 'Credit Rating Report', desc: 'Borrower risk distribution by rating', color: 'bg-yellow-50 dark:bg-yellow-900/20' },
];

export default function ReportsPage() {
  return (
    <div className="p-6 max-w-5xl">
      <PageHeader title="Reports" subtitle="Generate and export detailed business reports." />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {REPORTS.map(r => (
          <Card key={r.title} className="p-5 hover:shadow-card-hover transition-shadow">
            <div className={`w-12 h-12 ${r.color} rounded-xl flex items-center justify-center text-2xl mb-4`}>{r.icon}</div>
            <h3 className="font-bold mb-1">{r.title}</h3>
            <p className="text-sm text-primary-400 mb-4">{r.desc}</p>
            <div className="flex gap-2">
              <button className="btn btn-outline btn-sm flex-1" onClick={() => alert(`Generating ${r.title} PDF...`)}>
                <FileText className="w-3.5 h-3.5" /> PDF
              </button>
              <button className="btn btn-outline btn-sm flex-1" onClick={() => alert(`Generating ${r.title} Excel...`)}>
                <Download className="w-3.5 h-3.5" /> Excel
              </button>
            </div>
          </Card>
        ))}
      </div>
      <Card className="p-5">
        <h3 className="font-bold mb-4">Custom Date Range Report</h3>
        <div className="grid grid-cols-4 gap-4 items-end">
          <div><label className="form-label">Report Type</label>
            <select className="form-select">{REPORTS.map(r => <option key={r.title}>{r.title}</option>)}</select>
          </div>
          <div><label className="form-label">From Date</label><input className="form-input" type="date" defaultValue="2025-01-01" /></div>
          <div><label className="form-label">To Date</label><input className="form-input" type="date" defaultValue="2025-06-04" /></div>
          <div><label className="form-label">Branch</label><select className="form-select"><option>All Branches</option><option>Mandaluyong HQ</option><option>Quezon City</option></select></div>
        </div>
        <div className="flex gap-3 mt-4">
          <button className="btn btn-primary btn-md" onClick={() => alert('Generating report...')}>Generate Report</button>
          <button className="btn btn-outline btn-md">Preview</button>
        </div>
      </Card>
    </div>
  );
}
