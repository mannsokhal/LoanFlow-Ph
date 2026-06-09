import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { MANDALUYONG_BARANGAYS } from '../../data/mockData';
import { useAuthStore } from '../../stores/authStore';

export default function RegisterPage() {
  const navigate = useNavigate();
  const { login } = useAuthStore();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await login('maria.santos@email.com', 'password123');
    navigate('/portal/dashboard');
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <div className="text-center mb-6">
        <div className="font-display text-2xl font-bold text-secondary-600 mb-1">LoanFlow PH</div>
        <p className="text-primary-500 text-sm">Create your borrower account and apply for a loan</p>
      </div>
      <form onSubmit={handleSubmit} className="card p-6 space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div><label className="form-label">First Name</label><input className="form-input" placeholder="Juan" required /></div>
          <div><label className="form-label">Last Name</label><input className="form-input" placeholder="dela Cruz" required /></div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div><label className="form-label">Mobile Number</label><input className="form-input" placeholder="0917-XXX-XXXX" required /></div>
          <div><label className="form-label">Email Address</label><input className="form-input" type="email" placeholder="juan@email.com" required /></div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div><label className="form-label">Password</label><input className="form-input" type="password" placeholder="Min. 8 characters" required /></div>
          <div><label className="form-label">Confirm Password</label><input className="form-input" type="password" placeholder="Repeat password" required /></div>
        </div>
        <div className="border-t border-primary-100 dark:border-primary-700 pt-4">
          <h3 className="text-sm font-bold mb-3">Current Address (Philippines)</h3>
          <div className="space-y-3">
            <div><label className="form-label">House/Unit No. & Street</label><input className="form-input" placeholder="123 Rizal Street" /></div>
            <div className="grid grid-cols-2 gap-4">
              <div><label className="form-label">Barangay</label>
                <select className="form-select"><option value="">Select Barangay</option>{MANDALUYONG_BARANGAYS.map(b => <option key={b}>{b}</option>)}</select>
              </div>
              <div><label className="form-label">Municipality / City</label><input className="form-input" placeholder="Mandaluyong City" /></div>
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div><label className="form-label">Province</label><input className="form-input" placeholder="Metro Manila" /></div>
              <div><label className="form-label">Region</label><select className="form-select"><option>NCR</option><option>Region III</option><option>Region IV-A</option></select></div>
              <div><label className="form-label">ZIP Code</label><input className="form-input font-mono" placeholder="1550" /></div>
            </div>
          </div>
        </div>
        <label className="flex items-start gap-2 cursor-pointer">
          <input type="checkbox" required className="mt-0.5 w-4 h-4" />
          <span className="text-xs text-primary-500">I agree to the <a href="#" className="text-secondary-600">Terms and Conditions</a> and <a href="#" className="text-secondary-600">Privacy Policy</a>. I consent to LoanFlow PH collecting and processing my personal data in accordance with the Data Privacy Act of 2012 (RA 10173).</span>
        </label>
        <button type="submit" className="btn btn-primary btn-md w-full">Create Account & Apply for a Loan</button>
      </form>
      <p className="text-center mt-4 text-sm text-primary-500">Already have an account? <Link to="/login" className="text-secondary-600 font-semibold hover:underline">Sign In</Link></p>
    </div>
  );
}
