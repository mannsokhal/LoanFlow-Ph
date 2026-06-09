import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { Card, FrequencySelector, Alert } from '../../components/ui';
import { MANDALUYONG_BARANGAYS, EMPLOYMENT_TYPE_LABELS, DOCUMENT_TYPE_LABELS, mockLoanProducts } from '../../data/mockData';
import { formatCurrency, runLoanCalculation } from '../../utils/calculations';
import type { InterestType, PaymentFrequency } from '../../types';

const STEPS = [
  { num: 1, label: 'Personal Info' },
  { num: 2, label: 'Employment' },
  { num: 3, label: 'Loan Details' },
  { num: 4, label: 'Documents' },
  { num: 5, label: 'Review' },
];

const REQUIRED_DOCS = [
  { type: 'drivers_license', required: true, status: 'uploaded' },
  { type: 'philhealth', required: false, status: 'none' },
  { type: 'payslip', required: true, status: 'uploaded' },
  { type: 'coe', required: false, status: 'none' },
  { type: 'proof_of_billing', required: true, status: 'pending' },
  { type: 'itr', required: false, status: 'none' },
];

function StepIndicator({ current }: { current: number }) {
  return (
    <div className="flex items-center mb-8">
      {STEPS.map((step, idx) => (
        <React.Fragment key={step.num}>
          <div className={`step ${current > step.num ? 'step-done' : current === step.num ? 'step-active' : 'step-pending'} flex items-center gap-2`}>
            <div className="step-circle">
              {current > step.num ? <CheckCircle className="w-4 h-4" /> : step.num}
            </div>
            <span className={`text-xs font-medium hidden sm:block ${current === step.num ? 'text-secondary-600 dark:text-secondary-400' : current > step.num ? 'text-success-600' : 'text-primary-400'}`}>
              {step.label}
            </span>
          </div>
          {idx < STEPS.length - 1 && (
            <div className={`flex-1 h-0.5 mx-2 ${current > step.num ? 'bg-success-400' : 'bg-primary-200 dark:bg-primary-700'}`} />
          )}
        </React.Fragment>
      ))}
    </div>
  );
}

export default function LoanApplicationPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [frequency, setFrequency] = useState<PaymentFrequency>('monthly');
  const [interestType] = useState<InterestType>('flat');
  const [principal, setPrincipal] = useState(50000);
  const [termMonths, setTermMonths] = useState(12);
  const [consent, setConsent] = useState(false);

  const calc = React.useMemo(() => {
    if (!principal || !termMonths) return null;
    return runLoanCalculation(principal, interestType, 0.02, termMonths, frequency);
  }, [principal, termMonths, interestType, frequency]);

  const handleSubmit = () => {
    if (!consent) { alert('Please agree to the e-signature consent.'); return; }
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="p-6 flex items-center justify-center min-h-[60vh]">
        <div className="text-center max-w-md">
          <CheckCircle className="w-20 h-20 text-success-500 mx-auto mb-5" />
          <h2 className="text-2xl font-bold mb-2">Application Submitted!</h2>
          <p className="text-primary-500 mb-2">Application ID: <span className="font-mono font-bold text-secondary-600">LF-2025-NEW001</span></p>
          <p className="text-sm text-primary-400 mb-6">Our loan officer will review your application within 24–48 hours. You'll receive an SMS confirmation shortly.</p>
          <div className="flex gap-3 justify-center">
            <button className="btn btn-outline btn-md" onClick={() => navigate('/portal/loans')}>View My Loans</button>
            <button className="btn btn-primary btn-md" onClick={() => navigate('/portal/dashboard')}>Go to Dashboard</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-3xl">
      <div className="mb-6">
        <h1 className="text-2xl font-bold mb-1">Loan Application</h1>
        <p className="text-sm text-primary-400">Complete all 5 steps to submit your application.</p>
      </div>

      <Card className="p-6">
        <StepIndicator current={step} />

        {/* STEP 1 – Personal Info */}
        {step === 1 && (
          <div>
            <h3 className="text-base font-bold mb-4">Personal Information</h3>
            <div className="space-y-4">
              <div className="grid grid-cols-3 gap-4">
                <div><label className="form-label">First Name</label><input className="form-input" defaultValue="Maria" /></div>
                <div><label className="form-label">Middle Name</label><input className="form-input" defaultValue="Dela" /></div>
                <div><label className="form-label">Last Name</label><input className="form-input" defaultValue="Santos" /></div>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div><label className="form-label">Date of Birth</label><input className="form-input" type="date" defaultValue="1990-05-15" /></div>
                <div><label className="form-label">Civil Status</label>
                  <select className="form-select"><option>Single</option><option selected>Married</option><option>Widowed</option><option>Separated</option></select>
                </div>
                <div><label className="form-label">Gender</label>
                  <select className="form-select"><option>Male</option><option selected>Female</option></select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div><label className="form-label">Mobile Number</label><input className="form-input font-mono" defaultValue="0917-234-5678" /></div>
                <div><label className="form-label">Email Address</label><input className="form-input" defaultValue="maria.santos@email.com" /></div>
              </div>
              <div className="border-t border-primary-100 dark:border-primary-700 pt-4">
                <h4 className="text-sm font-bold mb-3">Current Address (Philippines)</h4>
                <div className="space-y-3">
                  <div><label className="form-label">House/Unit No. & Street</label><input className="form-input" defaultValue="123 Sampaguita Street" /></div>
                  <div className="grid grid-cols-2 gap-4">
                    <div><label className="form-label">Barangay</label>
                      <select className="form-select">{MANDALUYONG_BARANGAYS.map(b => <option key={b} selected={b === 'Barangay Plainview'}>{b}</option>)}</select>
                    </div>
                    <div><label className="form-label">Municipality / City</label><input className="form-input" defaultValue="Mandaluyong City" /></div>
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    <div><label className="form-label">Province</label><input className="form-input" defaultValue="Metro Manila" /></div>
                    <div><label className="form-label">Region</label>
                      <select className="form-select"><option selected>NCR</option><option>Region III</option><option>Region IV-A</option></select>
                    </div>
                    <div><label className="form-label">ZIP Code</label><input className="form-input font-mono" defaultValue="1550" /></div>
                  </div>
                  <div><label className="form-label">Years at Current Address</label><input className="form-input font-mono w-28" defaultValue="5" type="number" /></div>
                </div>
              </div>
            </div>
            <div className="flex justify-end mt-6">
              <button className="btn btn-primary btn-md" onClick={() => setStep(2)}>Next: Employment →</button>
            </div>
          </div>
        )}

        {/* STEP 2 – Employment */}
        {step === 2 && (
          <div>
            <h3 className="text-base font-bold mb-4">Employment & Income</h3>
            <div className="space-y-4">
              <div><label className="form-label">Employment Type</label>
                <select className="form-select">
                  {Object.entries(EMPLOYMENT_TYPE_LABELS).map(([v, l]) => (
                    <option key={v} value={v} selected={v === 'self_employed'}>{l}</option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div><label className="form-label">Employer / Business Name</label><input className="form-input" defaultValue="Santos General Merchandise" /></div>
                <div><label className="form-label">Position / Nature of Business</label><input className="form-input" defaultValue="Owner / Retailer" /></div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div><label className="form-label">Monthly Income (₱)</label><input className="form-input font-mono" defaultValue="45000" type="number" /></div>
                <div><label className="form-label">Years in Employment</label><input className="form-input font-mono" defaultValue="8" type="number" /></div>
              </div>
              <div><label className="form-label">Work Address</label><input className="form-input" defaultValue="456 Rizal Ave, Brgy. 345, Manila" /></div>
              <div className="border-t border-primary-100 dark:border-primary-700 pt-4">
                <h4 className="text-sm font-bold mb-3">Emergency Contact</h4>
                <div className="grid grid-cols-3 gap-4">
                  <div><label className="form-label">Full Name</label><input className="form-input" defaultValue="Jose Santos" /></div>
                  <div><label className="form-label">Relationship</label>
                    <select className="form-select"><option selected>Spouse</option><option>Parent</option><option>Sibling</option></select>
                  </div>
                  <div><label className="form-label">Mobile Number</label><input className="form-input font-mono" defaultValue="0918-765-4321" /></div>
                </div>
              </div>
            </div>
            <div className="flex justify-between mt-6">
              <button className="btn btn-outline btn-md" onClick={() => setStep(1)}>← Back</button>
              <button className="btn btn-primary btn-md" onClick={() => setStep(3)}>Next: Loan Details →</button>
            </div>
          </div>
        )}

        {/* STEP 3 – Loan Details */}
        {step === 3 && (
          <div>
            <h3 className="text-base font-bold mb-4">Loan Details</h3>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div><label className="form-label">Loan Product</label>
                  <select className="form-select">{mockLoanProducts.map(p => <option key={p.id}>{p.name}</option>)}</select>
                </div>
                <div><label className="form-label">Principal Amount (₱)</label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-secondary-500 font-bold">₱</span>
                    <input className="form-input font-mono pl-6" type="number" value={principal} onChange={e => setPrincipal(Number(e.target.value))} />
                  </div>
                </div>
              </div>
              <div>
                <label className="form-label">Payment Frequency</label>
                <FrequencySelector value={frequency} onChange={v => setFrequency(v as PaymentFrequency)} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div><label className="form-label">Loan Term (months)</label>
                  <input className="form-input font-mono" type="number" value={termMonths} onChange={e => setTermMonths(Number(e.target.value))} min={1} max={60} />
                </div>
                <div><label className="form-label">Purpose of Loan</label>
                  <select className="form-select"><option>Business Capital</option><option>Medical Expenses</option><option>Home Improvement</option><option>Education</option><option>Debt Consolidation</option></select>
                </div>
              </div>
              {calc && (
                <div className="bg-secondary-50 dark:bg-secondary-900/20 border border-secondary-200 dark:border-secondary-800 rounded-xl p-4">
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div>
                      <div className="text-xs text-primary-400 mb-1 uppercase tracking-wide">Payment / Period</div>
                      <div className="text-xl font-bold font-mono text-secondary-600">{formatCurrency(calc.periodicPayment, 0)}</div>
                    </div>
                    <div>
                      <div className="text-xs text-primary-400 mb-1 uppercase tracking-wide">Total Interest</div>
                      <div className="text-lg font-bold font-mono text-danger-600">{formatCurrency(calc.totalInterest, 0)}</div>
                    </div>
                    <div>
                      <div className="text-xs text-primary-400 mb-1 uppercase tracking-wide">Total Repayment</div>
                      <div className="text-lg font-bold font-mono">{formatCurrency(calc.totalRepayment, 0)}</div>
                    </div>
                  </div>
                </div>
              )}
            </div>
            <div className="flex justify-between mt-6">
              <button className="btn btn-outline btn-md" onClick={() => setStep(2)}>← Back</button>
              <button className="btn btn-primary btn-md" onClick={() => setStep(4)}>Next: Documents →</button>
            </div>
          </div>
        )}

        {/* STEP 4 – Documents */}
        {step === 4 && (
          <div>
            <h3 className="text-base font-bold mb-1">Government ID & Documents</h3>
            <p className="text-sm text-primary-400 mb-5">Upload clear, readable copies. Accepted: JPG, PNG, PDF. Max 5MB each.</p>
            <div className="grid grid-cols-2 gap-3">
              {REQUIRED_DOCS.map(doc => (
                <div key={doc.type} className="flex items-center gap-3 border border-primary-200 dark:border-primary-700 rounded-xl p-3">
                  <div className="text-xl shrink-0">
                    {doc.status === 'uploaded' ? '✅' : doc.status === 'pending' ? '⏳' : '📄'}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium truncate">{DOCUMENT_TYPE_LABELS[doc.type as keyof typeof DOCUMENT_TYPE_LABELS]}</div>
                    <div className="text-xs text-primary-400">{doc.required ? 'Required' : 'Optional'}</div>
                  </div>
                  <button className="btn btn-outline btn-sm shrink-0" style={{ fontSize: '11px', padding: '3px 10px' }}>
                    {doc.status === 'uploaded' ? 'Replace' : 'Upload'}
                  </button>
                </div>
              ))}
            </div>
            <Alert type="info" message="At least 1 primary government ID and proof of income are required before submission." className="mt-4" />
            <div className="flex justify-between mt-6">
              <button className="btn btn-outline btn-md" onClick={() => setStep(3)}>← Back</button>
              <button className="btn btn-primary btn-md" onClick={() => setStep(5)}>Next: Review →</button>
            </div>
          </div>
        )}

        {/* STEP 5 – Review */}
        {step === 5 && (
          <div>
            <h3 className="text-base font-bold mb-4">Review & Submit</h3>
            <div className="space-y-3 mb-5">
              <div className="bg-primary-50 dark:bg-primary-900/50 rounded-xl p-4">
                <div className="text-xs font-semibold text-primary-400 uppercase tracking-wide mb-2">Personal Information</div>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div><span className="text-primary-400">Name:</span> Maria Dela Santos</div>
                  <div><span className="text-primary-400">DOB:</span> May 15, 1990</div>
                  <div className="col-span-2"><span className="text-primary-400">Address:</span> 123 Sampaguita St., Brgy. Plainview, Mandaluyong City, Metro Manila 1550</div>
                </div>
              </div>
              <div className="bg-primary-50 dark:bg-primary-900/50 rounded-xl p-4">
                <div className="text-xs font-semibold text-primary-400 uppercase tracking-wide mb-2">Employment</div>
                <div className="text-sm">Self-employed · Santos General Merchandise · ₱45,000/mo</div>
              </div>
              <div className="bg-secondary-50 dark:bg-secondary-900/20 border border-secondary-200 dark:border-secondary-800 rounded-xl p-4">
                <div className="text-xs font-semibold text-secondary-600 uppercase tracking-wide mb-2">Loan Details</div>
                <div className="grid grid-cols-3 gap-4 text-sm">
                  <div><span className="text-primary-400">Amount:</span> {formatCurrency(principal, 0)}</div>
                  <div><span className="text-primary-400">Term:</span> {termMonths} months</div>
                  <div><span className="text-primary-400">Payment:</span> {calc ? formatCurrency(calc.periodicPayment, 0) : '—'}/{frequency === 'monthly' ? 'mo' : frequency}</div>
                </div>
              </div>
            </div>

            {/* E-signature consent */}
            <div className="bg-warning-50 dark:bg-warning-900/10 border border-warning-200 dark:border-warning-800 rounded-xl p-4 mb-5">
              <p className="text-sm text-warning-800 dark:text-warning-300 font-semibold mb-2">E-Signature Consent (R.A. 8792 – Electronic Commerce Act)</p>
              <p className="text-xs text-warning-700 dark:text-warning-400 leading-relaxed mb-3">
                By submitting this application, I confirm that all information provided is true and accurate. I authorize LoanFlow PH to verify my information with government agencies and credit bureaus. I understand that this electronic submission has the same legal effect as a handwritten signature.
              </p>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={consent} onChange={e => setConsent(e.target.checked)} className="w-4 h-4" />
                <span className="text-xs font-semibold text-warning-800 dark:text-warning-300">I agree to the terms and conditions and consent to electronic signature.</span>
              </label>
            </div>

            <div className="flex justify-between">
              <button className="btn btn-outline btn-md" onClick={() => setStep(4)}>← Back</button>
              <button className="btn btn-success btn-md" onClick={handleSubmit}>
                ✓ Submit Application
              </button>
            </div>
          </div>
        )}
      </Card>
    </div>
  );
}
