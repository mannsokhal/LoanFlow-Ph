import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import type { AmortizationRow } from '../../types';
import { formatCurrency } from '../../utils/calculations';

interface Props {
  rows: AmortizationRow[];
  showStatus?: boolean;
  maxVisible?: number;
  className?: string;
}

export default function AmortizationTable({ rows, showStatus = false, maxVisible = 36, className = '' }: Props) {
  const [expanded, setExpanded] = useState(false);

  const visible = expanded ? rows : rows.slice(0, maxVisible);
  const hasMore = rows.length > maxVisible;

  const statusBadge = (status?: string) => {
    if (!status || status === 'pending') return <span className="badge badge-neutral text-xs">Pending</span>;
    if (status === 'paid') return <span className="badge badge-success text-xs">Paid</span>;
    if (status === 'partial') return <span className="badge badge-warning text-xs">Partial</span>;
    if (status === 'overdue') return <span className="badge badge-danger text-xs">Overdue</span>;
    if (status === 'waived') return <span className="badge badge-accent text-xs">Waived</span>;
    return <span className="badge badge-neutral text-xs">{status}</span>;
  };

  return (
    <div className={className}>
      <div className="table-container">
        <table className="table-base text-xs">
          <thead>
            <tr>
              <th className="w-8">#</th>
              <th>Due Date</th>
              <th className="text-right">Beg. Balance</th>
              <th className="text-right">Payment</th>
              <th className="text-right text-secondary-600">Principal</th>
              <th className="text-right text-danger-600">Interest</th>
              {rows.some(r => r.penalty > 0) && <th className="text-right text-warning-600">Penalty</th>}
              <th className="text-right">End Balance</th>
              {showStatus && <th>Status</th>}
            </tr>
          </thead>
          <tbody>
            {visible.map(row => (
              <tr key={row.period} className={row.status === 'overdue' ? 'bg-danger-50/50 dark:bg-danger-900/10' : row.status === 'paid' ? 'bg-success-50/30 dark:bg-success-900/10' : ''}>
                <td className="font-mono text-primary-400">{row.period}</td>
                <td className="whitespace-nowrap">{row.dueDate}</td>
                <td className="font-mono text-right">{formatCurrency(row.beginningBalance, 0)}</td>
                <td className="font-mono text-right font-semibold">{formatCurrency(row.payment, 0)}</td>
                <td className="font-mono text-right text-secondary-600 dark:text-secondary-400">{formatCurrency(row.principal, 0)}</td>
                <td className="font-mono text-right text-danger-600 dark:text-danger-400">{formatCurrency(row.interest, 0)}</td>
                {rows.some(r => r.penalty > 0) && (
                  <td className="font-mono text-right text-warning-600 dark:text-warning-400">{formatCurrency(row.penalty, 0)}</td>
                )}
                <td className="font-mono text-right">{formatCurrency(row.endingBalance, 0)}</td>
                {showStatus && <td>{statusBadge(row.status)}</td>}
              </tr>
            ))}
          </tbody>
          {/* Totals row */}
          <tfoot>
            <tr className="bg-primary-50 dark:bg-primary-900/50 font-semibold border-t-2 border-primary-200 dark:border-primary-600">
              <td colSpan={3} className="px-4 py-2 text-xs text-primary-500">Total ({rows.length} periods)</td>
              <td className="font-mono text-right px-4 py-2 text-xs">
                {formatCurrency(rows.reduce((s, r) => s + r.payment, 0), 0)}
              </td>
              <td className="font-mono text-right px-4 py-2 text-xs text-secondary-600">
                {formatCurrency(rows.reduce((s, r) => s + r.principal, 0), 0)}
              </td>
              <td className="font-mono text-right px-4 py-2 text-xs text-danger-600">
                {formatCurrency(rows.reduce((s, r) => s + r.interest, 0), 0)}
              </td>
              {rows.some(r => r.penalty > 0) && (
                <td className="font-mono text-right px-4 py-2 text-xs text-warning-600">
                  {formatCurrency(rows.reduce((s, r) => s + r.penalty, 0), 0)}
                </td>
              )}
              <td colSpan={showStatus ? 2 : 1} />
            </tr>
          </tfoot>
        </table>
      </div>

      {hasMore && (
        <button
          onClick={() => setExpanded(v => !v)}
          className="mt-2 flex items-center gap-1 text-xs text-secondary-600 dark:text-secondary-400 hover:underline"
        >
          {expanded ? <><ChevronUp className="w-3 h-3" /> Show less</> : <><ChevronDown className="w-3 h-3" /> Show all {rows.length} periods</>}
        </button>
      )}
    </div>
  );
}
