import React from 'react';
import { PageHeader, Card, CreditRatingBadge } from '../../components/ui';
import { useAuthStore } from '../../stores/authStore';
import { mockBorrowers } from '../../data/mockData';
import { DOCUMENT_TYPE_LABELS } from '../../data/mockData';

export default function ProfilePage() {
  const { user } = useAuthStore();
  const borrower = mockBorrowers.find(b => b.userId === user?.id) || mockBorrowers[0];
  const fullName = `${borrower.firstName} ${borrower.middleName ? borrower.middleName + ' ' : ''}${borrower.lastName}`;

  return (
    <div className="p-6 max-w-4xl">
      <PageHeader title="My Profile" action={<button className="btn btn-outline btn-md">Edit Profile</button>} />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <Card className="p-5 mb-5">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 rounded-full bg-secondary-600 flex items-center justify-center text-white text-xl font-bold">
                {borrower.firstName[0]}{borrower.lastName[0]}
              </div>
              <div>
                <div className="text-lg font-bold">{fullName}</div>
                <div className="text-sm text-primary-400">Borrower since Nov 2022 · {borrower.borrowerCode}</div>
                <div className="mt-1"><CreditRatingBadge rating={borrower.creditRating} showLabel size="sm" /></div>
              </div>
            </div>
            <div className="border-t border-primary-100 dark:border-primary-700 pt-4 space-y-2 text-sm">
              {[
                ['Date of Birth', new Date(borrower.dateOfBirth).toLocaleDateString('en-PH', { month: 'long', day: 'numeric', year: 'numeric' })],
                ['Civil Status', borrower.civilStatus.charAt(0).toUpperCase() + borrower.civilStatus.slice(1)],
                ['Mobile', borrower.mobile],
                ['Email', borrower.email],
                ['Address', `${borrower.currentAddress.houseStreet}, ${borrower.currentAddress.barangay}, ${borrower.currentAddress.municipality}, ${borrower.currentAddress.province} ${borrower.currentAddress.zipCode}`],
              ].map(([label, value]) => (
                <div key={label} className="flex gap-2">
                  <span className="text-primary-400 min-w-[120px] shrink-0">{label}</span>
                  <span className="text-primary-700 dark:text-primary-300">{value}</span>
                </div>
              ))}
            </div>
          </Card>
          <Card className="p-5">
            <h3 className="text-sm font-bold mb-3">Government IDs</h3>
            <div className="space-y-2 text-sm">
              {[
                { label: 'SSS Number', value: borrower.governmentIds.sssNumber },
                { label: 'PhilHealth', value: borrower.governmentIds.philhealthNumber },
                { label: 'Pag-IBIG (HDMF)', value: borrower.governmentIds.pagibigNumber },
                { label: 'TIN', value: borrower.governmentIds.tinNumber },
                { label: 'PhilSys (National ID)', value: borrower.governmentIds.philsysNumber },
              ].filter(x => x.value).map(x => (
                <div key={x.label} className="flex justify-between p-2 bg-primary-50 dark:bg-primary-800 rounded-lg">
                  <span className="text-primary-500">{x.label}</span>
                  <span className="font-mono text-xs font-medium">{x.value}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
        <div>
          <Card className="p-5 mb-5">
            <h3 className="text-sm font-bold mb-3">Employment Information</h3>
            <div className="space-y-2 text-sm">
              {[
                ['Type', 'Self-employed'],
                ['Business', borrower.employerName || '—'],
                ['Position', borrower.position || '—'],
                ['Monthly Income', `₱${borrower.monthlyIncome.toLocaleString()}`],
                ['Years in Business', `${borrower.yearsEmployed} years`],
              ].map(([label, value]) => (
                <div key={label} className="flex justify-between">
                  <span className="text-primary-400">{label}</span>
                  <span className="font-medium">{value}</span>
                </div>
              ))}
            </div>
          </Card>
          <Card className="p-5">
            <h3 className="text-sm font-bold mb-3">Credit Summary</h3>
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'Credit Score', value: borrower.creditScore.toString(), color: 'text-secondary-600' },
                { label: 'On-Time Rate', value: '96%', color: 'text-success-600' },
                { label: 'Total Loans', value: '5', color: '' },
                { label: 'Defaults', value: '0', color: 'text-success-600' },
                { label: 'Avg Days Past Due', value: '1.2', color: 'text-success-600' },
                { label: 'Credit Rating', value: borrower.creditRating, color: 'text-secondary-600' },
              ].map(item => (
                <div key={item.label} className="bg-primary-50 dark:bg-primary-800 rounded-xl p-3">
                  <div className="text-xs text-primary-400 mb-1">{item.label}</div>
                  <div className={`text-xl font-bold font-mono ${item.color}`}>{item.value}</div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
