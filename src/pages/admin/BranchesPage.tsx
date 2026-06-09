import React from 'react';
import { Plus, Building2 } from 'lucide-react';
import { PageHeader, Card } from '../../components/ui';
import { useBranches } from '../../hooks/useQueries';

export default function BranchesPage() {
  const { data: branches = [] } = useBranches();
  return (
    <div className="p-6 max-w-5xl">
      <PageHeader title="Branch Management" subtitle={`${branches.length} branches`}
        action={<button className="btn btn-primary btn-md"><Plus className="w-4 h-4" /> Add Branch</button>}
      />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {branches.map(b => (
          <Card key={b.id} className="p-5">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-secondary-100 dark:bg-secondary-900/30 rounded-xl flex items-center justify-center">
                  <Building2 className="w-5 h-5 text-secondary-600" />
                </div>
                <div>
                  <div className="font-bold">{b.name}</div>
                  <div className="text-xs font-mono text-primary-400">{b.code}</div>
                </div>
              </div>
              <span className="badge badge-success">Active</span>
            </div>
            <div className="text-sm text-primary-500 space-y-1 mb-3">
              <div>{b.address.houseStreet}</div>
              <div>{b.address.barangay}, {b.address.municipality}</div>
              <div>{b.address.province} {b.address.zipCode}</div>
            </div>
            <div className="border-t border-primary-100 dark:border-primary-700 pt-3 flex items-center justify-between text-sm">
              <div><span className="text-primary-400">Manager: </span><span className="font-medium">{b.managerName}</span></div>
              <div className="text-primary-400">{b.phone}</div>
            </div>
            <div className="mt-3 flex gap-2">
              <button className="btn btn-outline btn-sm flex-1">Edit</button>
              <button className="btn btn-outline btn-sm flex-1">View Dashboard</button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
