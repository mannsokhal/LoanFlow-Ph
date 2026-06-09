import React from 'react';
import { Plus, Shield } from 'lucide-react';
import { PageHeader, Card } from '../../components/ui';
import { useUsers } from '../../hooks/useQueries';
import { format } from 'date-fns';

const ROLE_BADGES: Record<string, string> = {
  superadmin: 'badge badge-danger',
  admin: 'badge badge-neutral',
  branch_manager: 'badge badge-info',
  loan_officer: 'badge badge-accent',
  collector: 'badge badge-warning',
  borrower: 'badge badge-success',
};

const PERMS = [
  ['View Dashboard', true, true, true, true, true],
  ['Create/Edit Loans', true, true, true, false, false],
  ['Approve Loans', true, true, false, false, false],
  ['Record Payments', true, true, true, true, false],
  ['Collection Module', true, true, false, true, false],
  ['Send SMS Blast', true, true, false, false, false],
  ['View Reports', true, true, '◑', false, false],
  ['System Settings', true, false, false, false, false],
];
const ROLE_HEADERS = ['Permission', 'Admin', 'Br. Manager', 'Loan Officer', 'Collector', 'Borrower'];

export default function UsersPage() {
  const { data: users = [] } = useUsers();
  const staff = users.filter(u => u.role !== 'borrower');

  return (
    <div className="p-6 max-w-5xl">
      <PageHeader title="User Management" subtitle={`${staff.length} staff accounts`}
        action={<button className="btn btn-primary btn-md"><Plus className="w-4 h-4" /> Add User</button>}
      />
      <Card padding={false} className="mb-5">
        <div className="table-container border-0 rounded-none">
          <table className="table-base">
            <thead><tr><th>Name</th><th>Role</th><th>Branch</th><th>Email</th><th>Last Login</th><th>Status</th><th></th></tr></thead>
            <tbody>
              {staff.map(u => (
                <tr key={u.id}>
                  <td className="font-semibold text-sm">{u.firstName} {u.lastName}</td>
                  <td><span className={ROLE_BADGES[u.role] || 'badge badge-neutral'}>{u.role.replace(/_/g,' ')}</span></td>
                  <td className="text-sm text-primary-500">{u.branchId ? 'Mandaluyong HQ' : 'All Branches'}</td>
                  <td className="text-sm font-mono text-xs">{u.email}</td>
                  <td className="text-xs text-primary-400">{u.lastLogin ? format(new Date(u.lastLogin), 'MMM d, h:mm aa') : '—'}</td>
                  <td><span className="badge badge-success">Active</span></td>
                  <td><button className="btn btn-outline btn-sm">Edit</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
      <Card padding={false}>
        <div className="px-5 py-4 border-b border-primary-100 dark:border-primary-700 flex items-center gap-2">
          <Shield className="w-4 h-4 text-primary-400" />
          <h3 className="font-bold">Role Permissions Matrix</h3>
        </div>
        <div className="table-container border-0 rounded-none">
          <table className="table-base text-sm">
            <thead><tr>{ROLE_HEADERS.map(h => <th key={h}>{h}</th>)}</tr></thead>
            <tbody>
              {PERMS.map(([label, ...vals]) => (
                <tr key={label as string}>
                  <td className="font-medium">{label}</td>
                  {vals.map((v, i) => (
                    <td key={i} className="text-center">{v === true ? '✅' : v === false ? '❌' : <span className="badge badge-warning">Limited</span>}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
