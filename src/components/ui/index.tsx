import React from 'react';
import { Loader2, Inbox } from 'lucide-react';
import { getCreditRatingColor, getCreditRatingLabel, getLoanStatusBadge, formatCurrency } from '../../utils/calculations';
import type { CreditRating, LoanStatus, AgingBucket } from '../../types';

// ─── Spinner ─────────────────────────────────────────────────────────────────
export function Spinner({ size = 'md', className = '' }: { size?: 'sm' | 'md' | 'lg'; className?: string }) {
  const s = { sm: 'w-4 h-4', md: 'w-6 h-6', lg: 'w-8 h-8' }[size];
  return <Loader2 className={`${s} animate-spin text-secondary-600 ${className}`} />;
}

// ─── Empty State ──────────────────────────────────────────────────────────────
export function EmptyState({ icon: Icon = Inbox, title, description, action }: {
  icon?: React.ElementType;
  title: string;
  description?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      <Icon className="w-12 h-12 text-primary-300 dark:text-primary-600 mb-4" />
      <h3 className="text-base font-semibold text-primary-700 dark:text-primary-300 mb-2">{title}</h3>
      {description && <p className="text-sm text-primary-400 dark:text-primary-500 max-w-sm">{description}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}

// ─── Credit Rating Badge ──────────────────────────────────────────────────────
export function CreditRatingBadge({ rating, showLabel = false, size = 'md' }: {
  rating: CreditRating | string;
  showLabel?: boolean;
  size?: 'sm' | 'md' | 'lg';
}) {
  const colorClass = getCreditRatingColor(rating);
  const label = getCreditRatingLabel(rating);
  const sizeClass = { sm: 'w-6 h-6 text-xs', md: 'w-8 h-8 text-sm', lg: 'w-10 h-10 text-base' }[size];

  return (
    <div className="inline-flex items-center gap-2">
      <div className={`${sizeClass} rounded-full flex items-center justify-center font-bold ${colorClass}`}>
        {rating}
      </div>
      {showLabel && <span className={`text-sm font-medium ${colorClass.split(' ').find(c => c.startsWith('text-'))}`}>{label}</span>}
    </div>
  );
}

// ─── Loan Status Badge ────────────────────────────────────────────────────────
export function LoanStatusBadge({ status }: { status: LoanStatus | string }) {
  const { label, className } = getLoanStatusBadge(status);
  return <span className={className}>{label}</span>;
}

// ─── Aging Badge ──────────────────────────────────────────────────────────────
export function AgingBadge({ bucket, days }: { bucket: AgingBucket | string; days: number }) {
  const configs: Record<string, { label: string; className: string }> = {
    current:  { label: '🟢 Current',   className: 'badge badge-success' },
    '1_30':   { label: '🟡 1–30 Days', className: 'badge badge-warning' },
    '31_60':  { label: '🟠 31–60 Days',className: 'badge text-orange-700 bg-orange-100 dark:bg-orange-700/30 dark:text-orange-300' },
    '61_90':  { label: '🔴 61–90 Days',className: 'badge badge-danger' },
    '90_plus':{ label: '🔴 90+ Days',  className: 'badge badge-danger' },
  };
  const config = configs[bucket] || configs['current'];
  return <span className={config.className}>{days > 0 ? `${days}d overdue` : config.label}</span>;
}

// ─── Payment Method Badge ─────────────────────────────────────────────────────
export function PaymentMethodBadge({ method }: { method: string }) {
  const configs: Record<string, { label: string; className: string }> = {
    gcash:         { label: 'GCash',         className: 'badge badge-accent' },
    maya:          { label: 'Maya',           className: 'badge badge-info' },
    bank_transfer: { label: 'Bank Transfer', className: 'badge badge-info' },
    cash:          { label: 'Cash',           className: 'badge badge-neutral' },
  };
  const config = configs[method] || { label: method, className: 'badge badge-neutral' };
  return <span className={config.className}>{config.label}</span>;
}

// ─── KPI Card ─────────────────────────────────────────────────────────────────
export function KpiCard({
  label, value, sub, valueColor, icon: Icon, trend
}: {
  label: string;
  value: string | number;
  sub?: string;
  valueColor?: string;
  icon?: React.ElementType;
  trend?: { value: string; up: boolean };
}) {
  return (
    <div className="kpi-card">
      <div className="flex items-start justify-between mb-2">
        <div className="kpi-label">{label}</div>
        {Icon && <Icon className="w-4 h-4 text-primary-400 dark:text-primary-500" />}
      </div>
      <div className={`kpi-value ${valueColor || ''}`}>
        {typeof value === 'number' && value > 1000 ? formatCurrency(value, 0) : value}
      </div>
      {sub && <div className="text-xs text-primary-400 dark:text-primary-500 mt-1">{sub}</div>}
      {trend && (
        <div className={`text-xs mt-1 font-medium ${trend.up ? 'text-success-600 dark:text-success-400' : 'text-danger-600 dark:text-danger-400'}`}>
          {trend.up ? '↑' : '↓'} {trend.value}
        </div>
      )}
    </div>
  );
}

// ─── Section Header ───────────────────────────────────────────────────────────
export function PageHeader({ title, subtitle, action }: {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex items-start justify-between mb-6">
      <div>
        <h1 className="text-2xl font-bold text-primary-900 dark:text-primary-50">{title}</h1>
        {subtitle && <p className="text-sm text-primary-500 dark:text-primary-400 mt-1">{subtitle}</p>}
      </div>
      {action && <div className="flex items-center gap-2">{action}</div>}
    </div>
  );
}

// ─── Card ─────────────────────────────────────────────────────────────────────
export function Card({ children, className = '', padding = true }: {
  children: React.ReactNode;
  className?: string;
  padding?: boolean;
}) {
  return (
    <div className={`card ${padding ? 'p-6' : ''} ${className}`}>
      {children}
    </div>
  );
}

// ─── Progress Bar ─────────────────────────────────────────────────────────────
export function ProgressBar({ value, max, color = 'bg-secondary-500', label }: {
  value: number;
  max: number;
  color?: string;
  label?: string;
}) {
  const pct = Math.min(100, (value / max) * 100);
  return (
    <div>
      <div className="h-2 bg-primary-100 dark:bg-primary-700 rounded-full overflow-hidden">
        <div className={`h-full ${color} rounded-full transition-all duration-500`} style={{ width: `${pct}%` }} />
      </div>
      {label && <div className="text-xs text-primary-400 mt-1">{label}</div>}
    </div>
  );
}

// ─── Modal ────────────────────────────────────────────────────────────────────
export function Modal({ isOpen, onClose, title, children, size = 'md' }: {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}) {
  if (!isOpen) return null;
  const widths = { sm: 'max-w-sm', md: 'max-w-lg', lg: 'max-w-2xl', xl: 'max-w-4xl' };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex min-h-full items-center justify-center p-4">
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
        <div className={`relative bg-white dark:bg-primary-800 rounded-2xl shadow-modal w-full ${widths[size]} animate-slide-up`}>
          <div className="flex items-center justify-between px-6 pt-6 pb-4 border-b border-primary-100 dark:border-primary-700">
            <h2 className="text-lg font-bold text-primary-900 dark:text-primary-50">{title}</h2>
            <button onClick={onClose} className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-primary-100 dark:hover:bg-primary-700 text-primary-400 hover:text-primary-600 transition-colors text-xl leading-none">×</button>
          </div>
          <div className="p-6">{children}</div>
        </div>
      </div>
    </div>
  );
}

// ─── Tabs ─────────────────────────────────────────────────────────────────────
export function Tabs({ tabs, activeTab, onChange }: {
  tabs: { id: string; label: string; count?: number }[];
  activeTab: string;
  onChange: (id: string) => void;
}) {
  return (
    <div className="flex border-b border-primary-200 dark:border-primary-700 mb-6">
      {tabs.map(tab => (
        <button
          key={tab.id}
          onClick={() => onChange(tab.id)}
          className={`px-4 py-2.5 text-sm font-medium border-b-2 transition-all ${
            activeTab === tab.id
              ? 'border-secondary-600 text-secondary-700 dark:text-secondary-400 dark:border-secondary-400'
              : 'border-transparent text-primary-500 hover:text-primary-700 dark:hover:text-primary-300'
          }`}
        >
          {tab.label}
          {tab.count !== undefined && (
            <span className={`ml-2 px-1.5 py-0.5 rounded-full text-xs ${activeTab === tab.id ? 'bg-secondary-100 text-secondary-700 dark:bg-secondary-900/50 dark:text-secondary-300' : 'bg-primary-100 text-primary-500 dark:bg-primary-700 dark:text-primary-400'}`}>
              {tab.count}
            </span>
          )}
        </button>
      ))}
    </div>
  );
}

// ─── Frequency Selector ───────────────────────────────────────────────────────
export function FrequencySelector({
  value, onChange, options
}: {
  value: string;
  onChange: (v: string) => void;
  options?: { value: string; label: string }[];
}) {
  const defaultOptions = [
    { value: 'daily', label: 'Daily' },
    { value: 'weekly', label: 'Weekly' },
    { value: 'semimonthly', label: 'Semi-Monthly' },
    { value: 'monthly', label: 'Monthly' },
  ];
  const opts = options || defaultOptions;
  return (
    <div className="flex border border-primary-200 dark:border-primary-600 rounded-xl overflow-hidden">
      {opts.map(opt => (
        <button
          key={opt.value}
          type="button"
          onClick={() => onChange(opt.value)}
          className={`freq-btn ${value === opt.value ? 'active' : ''}`}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}

// ─── Alert ────────────────────────────────────────────────────────────────────
export function Alert({ type = 'info', title, message, className = '' }: {
  type?: 'info' | 'success' | 'warning' | 'danger';
  title?: string;
  message: string;
  className?: string;
}) {
  const styles = {
    info: 'bg-secondary-50 dark:bg-secondary-900/20 border-secondary-200 dark:border-secondary-700 text-secondary-800 dark:text-secondary-200',
    success: 'bg-success-50 dark:bg-success-900/20 border-success-200 dark:border-success-700 text-success-800 dark:text-success-200',
    warning: 'bg-warning-50 dark:bg-warning-900/20 border-warning-200 dark:border-warning-700 text-warning-800 dark:text-warning-200',
    danger: 'bg-danger-50 dark:bg-danger-900/20 border-danger-200 dark:border-danger-700 text-danger-800 dark:text-danger-200',
  };
  return (
    <div className={`border rounded-xl p-4 ${styles[type]} ${className}`}>
      {title && <div className="font-semibold text-sm mb-1">{title}</div>}
      <div className="text-sm">{message}</div>
    </div>
  );
}
