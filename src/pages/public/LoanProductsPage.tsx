import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, ArrowRight } from 'lucide-react';
import { mockLoanProducts } from '../../data/mockData';
import { formatCurrency } from '../../utils/calculations';

const ICONS: Record<string,string> = { personal:'💼', salary:'💰', business:'🏪', emergency:'🚨', ofw:'✈️' };

export default function LoanProductsPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-display font-bold mb-1">Loan Products</h1>
          <p className="text-primary-500">Choose the loan that fits your needs.</p>
        </div>
        <Link to="/register" className="btn btn-primary btn-md">Apply Now</Link>
      </div>
      <div className="flex flex-col gap-5">
        {mockLoanProducts.map(p => (
          <div key={p.id} className="card p-6">
            <div className="flex items-start gap-4">
              <div className="text-3xl">{ICONS[p.type]}</div>
              <div className="flex-1">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h2 className="text-xl font-bold">{p.name}</h2>
                    <p className="text-sm text-primary-500">{p.description}</p>
                  </div>
                  <Link to="/register" className="btn btn-outline btn-sm hidden md:flex">Apply <ArrowRight className="w-3.5 h-3.5" /></Link>
                </div>
                <div className="grid grid-cols-3 gap-4 my-4">
                  <div><div className="text-xs text-primary-400 uppercase tracking-wide mb-0.5">Loan Amount</div><div className="font-semibold text-sm">{formatCurrency(p.minAmount,0)} – {formatCurrency(p.maxAmount,0)}</div></div>
                  <div><div className="text-xs text-primary-400 uppercase tracking-wide mb-0.5">Interest Rate</div><div className="font-semibold text-sm text-secondary-600">{(p.ratesByCredit.A*100).toFixed(1)}%/mo starting</div></div>
                  <div><div className="text-xs text-primary-400 uppercase tracking-wide mb-0.5">Max Term</div><div className="font-semibold text-sm">{p.maxTermMonths} months</div></div>
                </div>
                <div>
                  <div className="text-xs text-primary-400 uppercase tracking-wide mb-2">Requirements</div>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-1">
                    {p.requirements.map(r => (
                      <li key={r} className="flex items-start gap-1.5 text-sm text-primary-600 dark:text-primary-400">
                        <CheckCircle className="w-3.5 h-3.5 text-success-500 shrink-0 mt-0.5" />{r}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
