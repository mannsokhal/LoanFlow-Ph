import React from 'react';
import { mockBranches } from '../../data/mockData';

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-display font-bold mb-2">About LoanFlow PH</h1>
      <p className="text-primary-500 mb-8">Our story, mission, and the people behind your trusted lender.</p>
      <div className="card p-6 mb-5">
        <h3 className="text-lg font-bold mb-3">Our Story</h3>
        <p className="text-primary-600 dark:text-primary-400 leading-relaxed mb-3">Founded in 2018, LoanFlow PH started with a simple mission: provide accessible, fair, and transparent financial services to every Filipino. We believe credit should not be a privilege — it should be a tool for every hardworking Filipino to achieve their dreams.</p>
        <p className="text-primary-600 dark:text-primary-400 leading-relaxed">From a small office in Mandaluyong, we've grown to serve over 10,000 borrowers across Metro Manila, Cavite, Laguna, and Bulacan, disbursing over ₱500 million in loans.</p>
      </div>
      <div className="grid grid-cols-2 gap-5 mb-5">
        <div className="card p-6"><div className="text-3xl mb-3">🎯</div><h3 className="font-bold mb-2">Our Mission</h3><p className="text-sm text-primary-500 leading-relaxed">To empower every Filipino with fair access to credit through responsible and transparent lending practices.</p></div>
        <div className="card p-6"><div className="text-3xl mb-3">🔭</div><h3 className="font-bold mb-2">Our Vision</h3><p className="text-sm text-primary-500 leading-relaxed">To be the most trusted lending institution in the Philippines, known for integrity and genuine care for our borrowers.</p></div>
      </div>
      <div className="card p-6">
        <h3 className="font-bold mb-4">Our Branches</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {mockBranches.map(b => (
            <div key={b.id} className="p-4 bg-primary-50 dark:bg-primary-800 rounded-xl">
              <div className="font-semibold text-sm mb-1">{b.name}</div>
              <div className="text-xs text-primary-500">{b.address.houseStreet}</div>
              <div className="text-xs text-primary-500">{b.address.barangay}, {b.address.municipality}</div>
              <div className="text-xs text-primary-400 mt-1">📞 {b.phone}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
