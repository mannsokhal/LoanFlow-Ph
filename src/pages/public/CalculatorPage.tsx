import React from 'react';
import LoanCalculator from '../../components/forms/LoanCalculator';

export default function CalculatorPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-display font-bold mb-2">Loan Calculator</h1>
        <p className="text-primary-500">Estimate your loan payments and see the full amortization schedule.</p>
      </div>
      <LoanCalculator />
    </div>
  );
}
