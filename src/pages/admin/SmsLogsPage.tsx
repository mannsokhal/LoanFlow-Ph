import React from 'react';
import { MessageSquare } from 'lucide-react';
import { PageHeader, Card, KpiCard } from '../../components/ui';
import { useSmsLogs } from '../../hooks/useQueries';
import { format } from 'date-fns';

export default function SmsLogsPage() {
  const { data: logs = [] } = useSmsLogs();
  const delivered = logs.filter(l => l.status === 'delivered').length;
  const failed = logs.filter(l => l.status === 'failed').length;

  return (
    <div className="p-6 max-w-6xl">
      <PageHeader title="SMS Logs" subtitle="SMS delivery status and history."
        action={<button className="btn btn-primary btn-md"><MessageSquare className="w-4 h-4" /> Send SMS</button>}
      />
      <div className="grid grid-cols-3 gap-4 mb-5">
        <KpiCard label="Sent Today" value={logs.length} />
        <KpiCard label="Delivered" value={delivered} valueColor="text-success-600" />
        <KpiCard label="Failed" value={failed} valueColor="text-danger-600" />
      </div>
      <div className="card p-5 mb-5">
        <h3 className="text-sm font-bold mb-3">Provider: Semaphore</h3>
        <div className="grid grid-cols-4 gap-4 text-sm">
          <div><div className="text-xs text-primary-400 mb-1">API Status</div><span className="badge badge-success">Connected</span></div>
          <div><div className="text-xs text-primary-400 mb-1">Sender Name</div><span className="font-mono font-medium">LOANFLOWPH</span></div>
          <div><div className="text-xs text-primary-400 mb-1">Credits Remaining</div><span className="font-mono font-medium">4,850</span></div>
          <div><div className="text-xs text-primary-400 mb-1">Cost/SMS</div><span className="font-mono font-medium">₱4.50</span></div>
        </div>
      </div>
      <div className="card overflow-hidden p-0">
        <div className="table-container border-0 rounded-none">
          <table className="table-base">
            <thead><tr><th>Date/Time</th><th>Recipient</th><th>Mobile</th><th>Trigger</th><th>Message Preview</th><th>Status</th></tr></thead>
            <tbody>
              {logs.map(log => (
                <tr key={log.id}>
                  <td className="text-xs whitespace-nowrap">{format(new Date(log.sentAt), 'MMM d h:mm aa')}</td>
                  <td className="font-medium text-sm">{log.borrowerName}</td>
                  <td className="font-mono text-xs">{log.mobile}</td>
                  <td><span className="badge badge-neutral text-xs">{log.trigger.replace(/_/g,' ')}</span></td>
                  <td className="text-xs text-primary-500 max-w-xs truncate">{log.message}</td>
                  <td><span className={`badge ${log.status === 'delivered' ? 'badge-success' : log.status === 'failed' ? 'badge-danger' : 'badge-warning'}`}>{log.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
