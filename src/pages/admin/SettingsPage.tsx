import React from 'react';
import { PageHeader, Card } from '../../components/ui';

export default function SettingsPage() {
  return (
    <div className="p-6 max-w-5xl">
      <PageHeader title="System Settings" action={<button className="btn btn-primary btn-md">Save Changes</button>} />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <Card className="p-5">
          <h3 className="font-bold mb-4">Company Profile</h3>
          <div className="space-y-3">
            <div><label className="form-label">Company Name</label><input className="form-input" defaultValue="LoanFlow PH Lending Investor Corp." /></div>
            <div><label className="form-label">SEC License No.</label><input className="form-input font-mono" defaultValue="CS202400123456" /></div>
            <div><label className="form-label">Address</label><input className="form-input" defaultValue="Unit 4B, Cityland Tower, EDSA" /></div>
            <div className="grid grid-cols-2 gap-3">
              <div><label className="form-label">Barangay</label><input className="form-input" defaultValue="Brgy. Wack-Wack" /></div>
              <div><label className="form-label">City</label><input className="form-input" defaultValue="Mandaluyong City" /></div>
            </div>
          </div>
        </Card>
        <Card className="p-5">
          <h3 className="font-bold mb-4">SMS Provider</h3>
          <div className="space-y-3">
            <div><label className="form-label">Provider</label>
              <select className="form-select"><option>Semaphore</option><option>Infobip</option><option>Globe Labs</option><option>Twilio</option></select>
            </div>
            <div><label className="form-label">API Key</label><input className="form-input font-mono" type="password" defaultValue="sk_live_••••••••••••••••" /></div>
            <div><label className="form-label">Sender Name</label><input className="form-input" defaultValue="LOANFLOWPH" /></div>
            <div><label className="form-label">Auto-Reminder Triggers</label>
              <div className="space-y-1.5 mt-1">
                {['3 days before due', '1 day before due', 'Day of due date', '1 day overdue', '7 days overdue'].map(t => (
                  <label key={t} className="flex items-center gap-2 text-sm cursor-pointer">
                    <input type="checkbox" defaultChecked className="w-4 h-4" />{t}
                  </label>
                ))}
              </div>
            </div>
          </div>
        </Card>
        <Card className="p-5">
          <h3 className="font-bold mb-4">Interest Rate Config (by Credit Rating)</h3>
          <div className="table-container">
            <table className="table-base text-sm">
              <thead><tr><th>Product</th><th>A</th><th>B</th><th>C</th><th>D</th></tr></thead>
              <tbody>
                {[['Personal','1.5%','1.75%','2.0%','2.5%'],['Salary','1.2%','1.4%','1.6%','2.0%'],['Business','1.8%','2.0%','2.2%','2.8%'],['Emergency','2.0%','2.0%','2.5%','3.0%'],['OFW','1.3%','1.5%','1.8%','2.2%']].map(([name,...rates]) => (
                  <tr key={name}><td className="font-medium">{name}</td>{rates.map((r,i) => <td key={i} className="font-mono text-xs">{r}</td>)}</tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
        <Card className="p-5">
          <h3 className="font-bold mb-4">Payment Methods</h3>
          <div className="space-y-3">
            {[['GCash', 'Digital wallet payments'], ['Maya (PayMaya)', 'Maya payment link'], ['Bank Transfer', 'All major PH banks'], ['Cash', 'Over-the-counter at branches']].map(([name, desc]) => (
              <div key={name} className="flex items-center justify-between">
                <div><div className="text-sm font-medium">{name}</div><div className="text-xs text-primary-400">{desc}</div></div>
                <input type="checkbox" defaultChecked className="w-5 h-5 cursor-pointer" />
              </div>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t border-primary-100 dark:border-primary-700">
            <h4 className="text-sm font-bold mb-3">Penalty Settings</h4>
            <div className="grid grid-cols-2 gap-3">
              <div><label className="form-label">Penalty Rate (%/day)</label><input className="form-input font-mono" defaultValue="0.5" type="number" step="0.1" /></div>
              <div><label className="form-label">Grace Period (days)</label><input className="form-input font-mono" defaultValue="0" type="number" /></div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
