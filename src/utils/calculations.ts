import { addDays, addWeeks, addMonths, format } from 'date-fns';
import type { InterestType, PaymentFrequency, LoanCalculation, AmortizationRow } from '../types';

export const FREQUENCY_MULTIPLIERS: Record<PaymentFrequency, number> = {
  daily: 30,
  weekly: 4.33,
  semimonthly: 2,
  monthly: 1,
};

export const FREQUENCY_LABELS: Record<PaymentFrequency, string> = {
  daily: 'Daily',
  weekly: 'Weekly',
  semimonthly: 'Semi-Monthly',
  monthly: 'Monthly',
};

export function getPeriodsPerMonth(freq: PaymentFrequency): number {
  return FREQUENCY_MULTIPLIERS[freq];
}

export function getNextDueDate(current: Date, freq: PaymentFrequency, index: number): Date {
  const start = new Date(current);
  switch (freq) {
    case 'daily':
      return addDays(start, index);
    case 'weekly':
      return addWeeks(start, index);
    case 'semimonthly':
      // Every 15 days
      return addDays(start, index * 15);
    case 'monthly':
    default:
      return addMonths(start, index);
  }
}

export function calculatePeriods(termMonths: number, freq: PaymentFrequency): number {
  return Math.round(termMonths * FREQUENCY_MULTIPLIERS[freq]);
}

export function calculatePeriodicRate(monthlyRate: number, freq: PaymentFrequency): number {
  return monthlyRate / FREQUENCY_MULTIPLIERS[freq];
}

export function calculateFlatRate(
  principal: number,
  monthlyRate: number,
  termMonths: number,
  freq: PaymentFrequency
): { payment: number; totalInterest: number; totalRepayment: number } {
  const totalInterest = principal * monthlyRate * termMonths;
  const periods = calculatePeriods(termMonths, freq);
  const payment = (principal + totalInterest) / periods;
  return { payment, totalInterest, totalRepayment: principal + totalInterest };
}

export function calculateDiminishing(
  principal: number,
  monthlyRate: number,
  termMonths: number,
  freq: PaymentFrequency
): { payment: number; totalInterest: number; totalRepayment: number } {
  const periods = calculatePeriods(termMonths, freq);
  const r = monthlyRate / FREQUENCY_MULTIPLIERS[freq];

  if (r === 0) {
    const payment = principal / periods;
    return { payment, totalInterest: 0, totalRepayment: principal };
  }

  const payment = principal * (r * Math.pow(1 + r, periods)) / (Math.pow(1 + r, periods) - 1);
  const totalRepayment = payment * periods;
  const totalInterest = totalRepayment - principal;
  return { payment, totalInterest, totalRepayment };
}

export function calculateEffectiveAPR(
  interestType: InterestType,
  monthlyRate: number,
  freq: PaymentFrequency
): number {
  if (interestType === 'flat') {
    // Rule of 78 approximation: flat rate ≈ 1.85x the stated rate for APR
    return monthlyRate * 2 * 12;
  }
  // Diminishing: periodic rate annualized
  return (monthlyRate / FREQUENCY_MULTIPLIERS[freq]) * FREQUENCY_MULTIPLIERS[freq] * 12;
}

export function buildAmortizationSchedule(
  principal: number,
  interestType: InterestType,
  monthlyRate: number,
  termMonths: number,
  freq: PaymentFrequency,
  firstPaymentDate: Date = new Date()
): AmortizationRow[] {
  const periods = calculatePeriods(termMonths, freq);
  const periodicRate = monthlyRate / FREQUENCY_MULTIPLIERS[freq];

  let payment: number;
  if (interestType === 'flat') {
    const { payment: p } = calculateFlatRate(principal, monthlyRate, termMonths, freq);
    payment = p;
  } else {
    const { payment: p } = calculateDiminishing(principal, monthlyRate, termMonths, freq);
    payment = p;
  }

  const rows: AmortizationRow[] = [];
  let balance = principal;

  for (let i = 1; i <= periods; i++) {
    const dueDate = getNextDueDate(firstPaymentDate, freq, i);
    let interest: number;
    let principalComp: number;

    if (interestType === 'flat') {
      // Equal interest each period
      const totalInterest = principal * monthlyRate * termMonths;
      interest = totalInterest / periods;
      principalComp = payment - interest;
    } else {
      interest = balance * periodicRate;
      principalComp = payment - interest;
    }

    // Last period: clear remaining balance
    if (i === periods || balance - principalComp < 0.01) {
      principalComp = balance;
      payment = principalComp + interest;
    }

    const endingBalance = Math.max(balance - principalComp, 0);

    rows.push({
      period: i,
      dueDate: format(dueDate, 'MMM d, yyyy'),
      beginningBalance: balance,
      payment,
      principal: principalComp,
      interest,
      penalty: 0,
      endingBalance,
      status: 'pending',
    });

    balance = endingBalance;
    if (balance < 0.01) break;
  }

  return rows;
}

export function runLoanCalculation(
  principal: number,
  interestType: InterestType,
  monthlyRate: number,
  termMonths: number,
  freq: PaymentFrequency,
  firstPaymentDate?: Date
): LoanCalculation {
  const periods = calculatePeriods(termMonths, freq);

  const { payment, totalInterest, totalRepayment } =
    interestType === 'flat'
      ? calculateFlatRate(principal, monthlyRate, termMonths, freq)
      : calculateDiminishing(principal, monthlyRate, termMonths, freq);

  const effectiveApr = calculateEffectiveAPR(interestType, monthlyRate, freq);
  const schedule = buildAmortizationSchedule(
    principal, interestType, monthlyRate, termMonths, freq, firstPaymentDate
  );

  return {
    principal,
    interestType,
    monthlyRate,
    termMonths,
    frequency: freq,
    periodicPayment: payment,
    totalInterest,
    totalRepayment,
    effectiveApr,
    periods,
    schedule,
  };
}

export function calculateEarlySettlement(
  loan: { principalAmount: number; outstandingBalance: number; interestType: InterestType; totalInterest: number; termMonths: number; paidAmount: number; totalPenalties: number },
  periodsRemaining: number,
  totalPeriods: number
): { outstandingPrincipal: number; accruedInterest: number; penalties: number; rebate: number; netSettlement: number } {
  const outstandingPrincipal = loan.outstandingBalance;
  const accruedInterest = 0; // Already baked into periodic payment for flat rate

  // Rebate of unearned interest (Rule of 78 for flat rate)
  let rebate = 0;
  if (loan.interestType === 'flat' && periodsRemaining > 0) {
    const n = totalPeriods;
    const k = periodsRemaining;
    const sumOfDigits = n * (n + 1) / 2;
    const remainingDigits = k * (k + 1) / 2;
    rebate = loan.totalInterest * (remainingDigits / sumOfDigits);
  }

  const penalties = loan.totalPenalties;
  const netSettlement = outstandingPrincipal + accruedInterest + penalties - rebate;

  return { outstandingPrincipal, accruedInterest, penalties, rebate, netSettlement };
}

// ─── Formatting helpers ───────────────────────────────────────────────────────

export function formatCurrency(amount: number, decimals = 2): string {
  return new Intl.NumberFormat('en-PH', {
    style: 'currency',
    currency: 'PHP',
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(amount);
}

export function formatCurrencyCompact(amount: number): string {
  if (amount >= 1_000_000) return `₱${(amount / 1_000_000).toFixed(2)}M`;
  if (amount >= 1_000) return `₱${(amount / 1_000).toFixed(1)}K`;
  return formatCurrency(amount, 0);
}

export function formatPercent(rate: number, decimals = 2): string {
  return `${(rate * 100).toFixed(decimals)}%`;
}

export function numberToWords(n: number): string {
  const ones = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine',
    'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'];
  const tens = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];

  if (n === 0) return 'Zero';

  function chunk(num: number): string {
    if (num < 20) return ones[num];
    if (num < 100) return tens[Math.floor(num / 10)] + (num % 10 ? ' ' + ones[num % 10] : '');
    return ones[Math.floor(num / 100)] + ' Hundred' + (num % 100 ? ' ' + chunk(num % 100) : '');
  }

  const int = Math.floor(n);
  const dec = Math.round((n - int) * 100);
  let result = '';

  if (int >= 1_000_000_000) result += chunk(Math.floor(int / 1_000_000_000)) + ' Billion ';
  if (int >= 1_000_000) result += chunk(Math.floor((int % 1_000_000_000) / 1_000_000)) + ' Million ';
  if (int >= 1_000) result += chunk(Math.floor((int % 1_000_000) / 1_000)) + ' Thousand ';
  if (int % 1_000 > 0) result += chunk(int % 1_000);

  result = result.trim() + ' Pesos';
  if (dec > 0) result += ` and ${dec}/100 Centavos`;
  return result;
}

export function getCreditRatingColor(rating: string): string {
  const colors: Record<string, string> = {
    A: 'text-success-700 bg-success-100 dark:text-success-300 dark:bg-success-700/30',
    B: 'text-secondary-700 bg-secondary-100 dark:text-secondary-300 dark:bg-secondary-700/30',
    C: 'text-warning-700 bg-warning-100 dark:text-warning-300 dark:bg-warning-700/30',
    D: 'text-orange-700 bg-orange-100 dark:text-orange-300 dark:bg-orange-700/30',
    E: 'text-danger-700 bg-danger-100 dark:text-danger-300 dark:bg-danger-700/30',
  };
  return colors[rating] || colors['C'];
}

export function getCreditRatingLabel(rating: string): string {
  const labels: Record<string, string> = {
    A: 'Excellent', B: 'Good', C: 'Fair', D: 'At Risk', E: 'Poor',
  };
  return labels[rating] || 'Unknown';
}

export function getLoanStatusBadge(status: string): { label: string; className: string } {
  const map: Record<string, { label: string; className: string }> = {
    pending: { label: 'Pending', className: 'badge badge-neutral' },
    under_review: { label: 'Under Review', className: 'badge badge-info' },
    approved: { label: 'Approved', className: 'badge badge-accent' },
    active: { label: 'Active', className: 'badge badge-success' },
    overdue: { label: 'Overdue', className: 'badge badge-danger' },
    restructured: { label: 'Restructured', className: 'badge badge-warning' },
    closed: { label: 'Closed', className: 'badge badge-neutral' },
    rejected: { label: 'Rejected', className: 'badge badge-danger' },
    written_off: { label: 'Written Off', className: 'badge badge-danger' },
  };
  return map[status] || { label: status, className: 'badge badge-neutral' };
}

export function getAgingLabel(bucket: string): { label: string; color: string } {
  const map: Record<string, { label: string; color: string }> = {
    current: { label: 'Current', color: 'text-success-600' },
    '1_30': { label: '1–30 Days', color: 'text-warning-600' },
    '31_60': { label: '31–60 Days', color: 'text-orange-600' },
    '61_90': { label: '61–90 Days', color: 'text-danger-600' },
    '90_plus': { label: '90+ Days', color: 'text-danger-700' },
  };
  return map[bucket] || { label: 'Unknown', color: 'text-primary-500' };
}
