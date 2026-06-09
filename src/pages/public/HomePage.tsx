import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle, Star, ChevronDown, ChevronUp, Phone, MessageCircle, Mail } from 'lucide-react';
import LoanCalculator from '../../components/forms/LoanCalculator';
import { mockLoanProducts } from '../../data/mockData';
import { formatCurrency } from '../../utils/calculations';

const PRODUCT_ICONS: Record<string, string> = {
  personal: '💼', salary: '💰', business: '🏪', emergency: '🚨', ofw: '✈️'
};
const PRODUCT_COLORS: Record<string, string> = {
  personal: 'bg-blue-50 dark:bg-blue-900/20',
  salary: 'bg-green-50 dark:bg-green-900/20',
  business: 'bg-yellow-50 dark:bg-yellow-900/20',
  emergency: 'bg-red-50 dark:bg-red-900/20',
  ofw: 'bg-teal-50 dark:bg-teal-900/20',
};

const faqs = [
  { q: 'What are the requirements for a Personal Loan?', a: 'Valid government ID (UMID, PhilSys, Driver\'s License, or Passport), proof of income (payslip or ITR), proof of billing (utility bill), and completed application form. Employed applicants also need a Certificate of Employment.' },
  { q: 'How long does loan approval take?', a: 'Standard approval takes 24–48 hours for complete applications. Emergency loans may be approved within 4 hours during banking days. You\'ll receive SMS and email notifications throughout the process.' },
  { q: 'What payment methods are accepted?', a: 'We accept GCash, Maya (PayMaya), bank transfers (BDO, BPI, Metrobank, UnionBank, Landbank, and more), and cash at any LoanFlow PH branch. Payment frequency can be daily, weekly, semi-monthly, or monthly.' },
  { q: 'Can I pay my loan early?', a: 'Yes! Early settlement is allowed. For flat rate loans, a rebate on unearned interest (Rule of 78) applies. Log in to your borrower portal or contact your branch for an early settlement computation.' },
  { q: 'What happens if I miss a payment?', a: 'A late penalty charge of 0.5% per day on the unpaid amount will apply. Our collection team will contact you via SMS and phone. We also offer loan restructuring for borrowers facing financial difficulty — please reach out before your due date.' },
  { q: 'Is LoanFlow PH licensed?', a: 'Yes. LoanFlow PH Lending Investor Corp. is duly registered with the Securities and Exchange Commission (SEC) and holds a valid Certificate of Authority to operate as a Lending Investor in the Philippines.' },
];

const testimonials = [
  { name: 'Maria Reyes', role: 'Sari-sari Store Owner, Quezon City', rating: 5, text: '"Napakabilis ng proseso! Nag-apply ako ng umaga, approved na ng hapon. Malaking tulong sa aming negosyo. Ang baba ng interest at flexible ang bayad."', avatar: 'MR', color: '#2563EB' },
  { name: 'Jose Santos', role: 'OFW Family, Cavite', rating: 5, text: '"Ang liit ng interest at flexible ang bayad. Sulit talaga ang LoanFlow para sa mga OFW families namin dito sa Pilipinas. Madali lang mag-apply online."', avatar: 'JS', color: '#0F766E' },
  { name: 'Ana Cruz', role: 'Government Employee, Marikina', rating: 4, text: '"Swabe ang GCash payment. Hindi na kailangan pang pumunta sa opisina para magbayad. Highly recommended sa lahat ng naghahanap ng mabilis na pautang!"', avatar: 'AC', color: '#7C3AED' },
];

function StarRating({ n }: { n: number }) {
  return <div className="flex gap-0.5 mb-3">{Array.from({ length: 5 }, (_, i) => <Star key={i} className={`w-4 h-4 ${i < n ? 'fill-warning-400 text-warning-400' : 'text-primary-300'}`} />)}</div>;
}

export default function HomePage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div>
      {/* HERO */}
      <section className="relative bg-primary-900 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-secondary-900/50 via-primary-900 to-accent-900/30 pointer-events-none" />
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-secondary-600/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-accent-600/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-6xl mx-auto px-4 py-20 lg:py-28">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 text-sm text-primary-300 mb-6">
              🇵🇭 Trusted by 10,000+ Filipino borrowers
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white mb-5 leading-tight">
              Fast Loans for<br /><span className="text-secondary-400">Every Filipino</span>
            </h1>
            <p className="text-lg text-primary-300 max-w-xl mx-auto mb-8 leading-relaxed">
              Get approved in 24 hours. Low interest rates starting at 1.2% per month. Flexible payment via GCash, Maya, and bank transfer.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link to="/register" className="btn btn-primary btn-lg">
                Apply for a Loan <ArrowRight className="w-5 h-5" />
              </Link>
              <Link to="/calculator" className="btn btn-lg bg-white/10 text-white border border-white/30 hover:bg-white/20">
                Calculate Your Loan
              </Link>
            </div>
          </div>

          {/* Embedded calculator */}
          <div className="max-w-lg mx-auto">
            <LoanCalculator compact darkBg defaultPrincipal={50000} defaultRate={2} defaultTerm={12} />
          </div>
        </div>
      </section>

      {/* STATS BAR */}
      <div className="bg-secondary-600 py-4">
        <div className="max-w-5xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-4 text-center text-white">
          {[
            { value: '10,000+', label: 'Happy Borrowers' },
            { value: '₱500M+', label: 'Loans Disbursed' },
            { value: '24 hrs', label: 'Average Approval' },
            { value: '5 Branches', label: 'Across Philippines' },
          ].map(s => (
            <div key={s.label}>
              <div className="text-2xl font-bold font-mono">{s.value}</div>
              <div className="text-sm text-secondary-200">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* LOAN PRODUCTS */}
      <section className="py-16 px-4 bg-primary-50 dark:bg-primary-900">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <div className="text-xs font-semibold text-accent-600 dark:text-accent-400 uppercase tracking-widest mb-2">Our Products</div>
            <h2 className="text-3xl font-display font-bold mb-3">Loan Solutions for Every Need</h2>
            <p className="text-primary-500 dark:text-primary-400 max-w-xl mx-auto">From personal emergencies to business expansion, we have a loan product designed for you.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {mockLoanProducts.map(p => (
              <div key={p.id} className="card p-6 hover:shadow-card-hover hover:-translate-y-0.5 transition-all cursor-pointer group">
                <div className={`w-12 h-12 ${PRODUCT_COLORS[p.type]} rounded-xl flex items-center justify-center text-2xl mb-4`}>
                  {PRODUCT_ICONS[p.type]}
                </div>
                <h3 className="text-lg font-bold mb-1 group-hover:text-secondary-600 transition-colors">{p.name}</h3>
                <p className="text-sm text-primary-400 mb-3">{formatCurrency(p.minAmount, 0)} – {formatCurrency(p.maxAmount, 0)}</p>
                <div className="text-sm text-primary-500">
                  Rate from <span className="text-secondary-600 font-semibold">{(p.ratesByCredit.A * 100).toFixed(1)}%/mo</span>
                  {' · '}Up to {p.maxTermMonths} months
                </div>
                <div className="mt-4 pt-4 border-t border-primary-100 dark:border-primary-700">
                  <Link to="/register" className="text-sm text-secondary-600 font-semibold hover:underline flex items-center gap-1">
                    Apply Now <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
            <div className="card p-6 border-dashed flex flex-col items-center justify-center text-center bg-primary-50/50 dark:bg-primary-800/50">
              <div className="text-3xl mb-2">🤝</div>
              <div className="font-semibold text-primary-500 mb-2">Need help choosing?</div>
              <Link to="/contact" className="btn btn-outline btn-sm">Talk to Us</Link>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-16 px-4 bg-white dark:bg-primary-800">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <div className="text-xs font-semibold text-accent-600 dark:text-accent-400 uppercase tracking-widest mb-2">Simple Process</div>
            <h2 className="text-3xl font-display font-bold">Get Your Loan in 3 Easy Steps</h2>
          </div>
          <div className="relative grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="hidden md:block absolute top-8 left-[calc(16.66%+2rem)] right-[calc(16.66%+2rem)] h-0.5 bg-primary-200 dark:bg-primary-600" />
            {[
              { num: 1, title: 'Apply Online', desc: 'Fill out our quick 5-step form with your personal details and loan requirements. Takes only 5 minutes.', icon: '📝' },
              { num: 2, title: 'Get Approved', desc: 'Our loan officers review your application within 24 hours. We\'ll notify you via SMS and email.', icon: '✅' },
              { num: 3, title: 'Receive Funds', desc: 'Approved funds are released to your GCash, Maya, or bank account on the same day.', icon: '💸' },
            ].map(step => (
              <div key={step.num} className="flex flex-col items-center text-center relative">
                <div className="w-14 h-14 rounded-full bg-secondary-600 text-white flex items-center justify-center text-xl font-bold mb-4 relative z-10 shadow-lg">
                  {step.num}
                </div>
                <div className="text-2xl mb-2">{step.icon}</div>
                <h3 className="text-lg font-bold mb-2">{step.title}</h3>
                <p className="text-sm text-primary-500 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/register" className="btn btn-primary btn-lg">Start Your Application →</Link>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-16 px-4 bg-primary-50 dark:bg-primary-900">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <div className="text-xs font-semibold text-accent-600 dark:text-accent-400 uppercase tracking-widest mb-2">Happy Borrowers</div>
            <h2 className="text-3xl font-display font-bold">What Our Clients Say</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {testimonials.map(t => (
              <div key={t.name} className="card p-6">
                <StarRating n={t.rating} />
                <p className="text-sm text-primary-500 dark:text-primary-400 italic leading-relaxed mb-5">{t.text}</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold shrink-0" style={{ background: t.color }}>
                    {t.avatar}
                  </div>
                  <div>
                    <div className="text-sm font-semibold">{t.name}</div>
                    <div className="text-xs text-primary-400">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 px-4 bg-white dark:bg-primary-800">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <div className="text-xs font-semibold text-accent-600 dark:text-accent-400 uppercase tracking-widest mb-2">FAQ</div>
            <h2 className="text-3xl font-display font-bold">Frequently Asked Questions</h2>
          </div>
          <div>
            {faqs.map((faq, i) => (
              <div key={i} className="border-b border-primary-100 dark:border-primary-700 py-5">
                <button
                  className="w-full flex items-start justify-between gap-4 text-left"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                >
                  <span className="font-semibold text-primary-800 dark:text-primary-100">{faq.q}</span>
                  {openFaq === i
                    ? <ChevronUp className="w-5 h-5 text-primary-400 shrink-0 mt-0.5" />
                    : <ChevronDown className="w-5 h-5 text-primary-400 shrink-0 mt-0.5" />}
                </button>
                {openFaq === i && (
                  <p className="mt-3 text-sm text-primary-500 dark:text-primary-400 leading-relaxed animate-fade-in">{faq.a}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="py-14 px-4 bg-secondary-600">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-display font-bold text-white mb-3">Ready to Apply?</h2>
          <p className="text-secondary-200 mb-6">Join 10,000+ Filipinos who trust LoanFlow PH for their financial needs.</p>
          <Link to="/register" className="btn btn-lg bg-white text-secondary-700 hover:bg-secondary-50">
            Apply Now — It's Free <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-primary-900 text-primary-400 py-10 px-4">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="font-display text-xl text-white mb-2">LoanFlow PH</div>
            <p className="text-sm leading-relaxed">Licensed Lending Investor. Bringing fair and accessible credit to every Filipino.</p>
          </div>
          <div>
            <div className="text-sm font-semibold text-white mb-3">Products</div>
            {['Personal Loan', 'Salary Loan', 'Business Loan', 'Emergency Loan', 'OFW Loan'].map(l => (
              <Link key={l} to="/loans" className="block text-sm py-0.5 hover:text-white transition-colors">{l}</Link>
            ))}
          </div>
          <div>
            <div className="text-sm font-semibold text-white mb-3">Company</div>
            {[['About Us', '/about'], ['Loan Calculator', '/calculator'], ['Contact', '/contact'], ['Login', '/login']].map(([l, to]) => (
              <Link key={l} to={to} className="block text-sm py-0.5 hover:text-white transition-colors">{l}</Link>
            ))}
          </div>
          <div>
            <div className="text-sm font-semibold text-white mb-3">Contact Us</div>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2"><Phone className="w-3.5 h-3.5" /> (02) 8800-1234</div>
              <div className="flex items-center gap-2"><MessageCircle className="w-3.5 h-3.5" /> 0917-123-4567 (Viber)</div>
              <div className="flex items-center gap-2"><Mail className="w-3.5 h-3.5" /> info@loanflowph.com</div>
              <div className="text-xs mt-3 text-primary-500">Mon–Fri: 8AM–6PM · Sat: 9AM–3PM</div>
            </div>
          </div>
        </div>
        <div className="border-t border-primary-800 pt-6 flex flex-col md:flex-row justify-between items-center gap-2 text-xs text-primary-600">
          <span>© 2025 LoanFlow PH Lending Investor Corp. All rights reserved.</span>
          <span>Regulated by the Securities and Exchange Commission of the Philippines · Certificate of Authority No. 2024-XXXXXX</span>
        </div>
      </footer>
    </div>
  );
}
