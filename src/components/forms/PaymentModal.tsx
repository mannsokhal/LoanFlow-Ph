import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { CheckCircle } from 'lucide-react';
import { Modal, Alert } from '../ui';
import { useRecordPayment } from '../../hooks/useQueries';
import { formatCurrency } from '../../utils/calculations';
import { PH_BANKS } from '../../data/mockData';
import type { Loan, PaymentMethod } from '../../types';

const schema = z.object({
  amount: z.number().min(1, 'Amount required'),
  paymentDate: z.string().min(1, 'Date required'),
  gcashReference: z.string().optional(),
  mayaReference: z.string().optional(),
  bankName: z.string().optional(),
  bankTransactionReference: z.string().optional(),
  cashCollectorName: z.string().optional(),
  notes: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

interface Props {
  isOpen: boolean;
  onClose: () => void;
  loan: Loan | null;
  borrowerId?: string;
  isAdmin?: boolean;
}

const PAYMENT_METHODS: { id: PaymentMethod; label: string; icon: string; desc: string; color: string }[] = [
  { id: 'gcash',         label: 'GCash',         icon: 'G', desc: 'Via GCash reference no.', color: 'bg-green-500' },
  { id: 'maya',          label: 'Maya',          icon: 'M', desc: 'PayMaya / Maya link',      color: 'bg-blue-500' },
  { id: 'bank_transfer', label: 'Bank Transfer', icon: '🏦', desc: 'BDO, BPI, Metrobank...',  color: 'bg-primary-700' },
  { id: 'cash',          label: 'Cash',          icon: '₱', desc: 'Over-the-counter',         color: 'bg-primary-500' },
];

export default function PaymentModal({ isOpen, onClose, loan, borrowerId, isAdmin = false }: Props) {
  const [method, setMethod] = useState<PaymentMethod>('gcash');
  const [success, setSuccess] = useState('');
  const recordPayment = useRecordPayment();

  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      amount: loan?.paymentAmount || 0,
      paymentDate: new Date().toISOString().split('T')[0],
    },
  });

  const onSubmit = async (data: FormData) => {
    if (!loan) return;
    try {
      const result = await recordPayment.mutateAsync({
        loanId: loan.id,
        borrowerId: loan.borrowerId,
        method,
        amount: data.amount,
        principalApplied: Math.round(data.amount * 0.76),
        interestApplied: Math.round(data.amount * 0.24),
        penaltyApplied: 0,
        overpayment: 0,
        paymentDate: data.paymentDate,
        gcashReference: data.gcashReference,
        mayaReference: data.mayaReference,
        bankName: data.bankName,
        bankTransactionReference: data.bankTransactionReference,
        cashCollectorName: data.cashCollectorName,
        status: 'posted',
        postedBy: 'USR-003',
        receiptPrinted: false,
        notes: data.notes,
      });
      setSuccess(`Payment posted! OR No.: ${result.orNumber}`);
      reset();
    } catch {
      // handled by react-query
    }
  };

  const handleClose = () => {
    setSuccess('');
    reset();
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="Record Payment" size="md">
      {success ? (
        <div className="text-center py-6">
          <CheckCircle className="w-16 h-16 text-success-500 mx-auto mb-4" />
          <h3 className="text-lg font-bold text-success-700 dark:text-success-400 mb-2">Payment Successful!</h3>
          <p className="text-sm text-primary-500 mb-6">{success}</p>
          <button className="btn btn-primary btn-md" onClick={handleClose}>Done</button>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* Loan info */}
          {loan && (
            <div className="bg-primary-50 dark:bg-primary-900/50 rounded-xl p-4">
              <div className="flex justify-between items-center">
                <div>
                  <div className="font-mono text-xs text-primary-400">{loan.loanNumber}</div>
                  <div className="font-semibold text-sm">{loan.product?.name || 'Loan'}</div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-primary-400">Outstanding Balance</div>
                  <div className="font-mono font-bold text-danger-600 dark:text-danger-400">
                    {formatCurrency(loan.outstandingBalance)}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Amount & Date */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="form-label">Payment Amount (₱)</label>
              <input
                type="number"
                step="0.01"
                {...register('amount', { valueAsNumber: true })}
                className="form-input font-mono"
              />
              {errors.amount && <p className="form-error">{errors.amount.message}</p>}
            </div>
            <div>
              <label className="form-label">Payment Date</label>
              <input type="date" {...register('paymentDate')} className="form-input" />
            </div>
          </div>

          {/* Payment method selector */}
          <div>
            <label className="form-label">Payment Method</label>
            <div className="grid grid-cols-2 gap-2">
              {PAYMENT_METHODS.map(pm => (
                <div
                  key={pm.id}
                  onClick={() => setMethod(pm.id)}
                  className={`pm-card ${method === pm.id ? 'selected' : ''}`}
                >
                  <div className={`w-9 h-9 rounded-lg ${pm.color} flex items-center justify-center text-white font-bold text-sm shrink-0`}>
                    {pm.icon}
                  </div>
                  <div>
                    <div className="text-sm font-semibold">{pm.label}</div>
                    <div className="text-xs text-primary-400">{pm.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Method-specific fields */}
          {method === 'gcash' && (
            <div>
              <label className="form-label">GCash Reference Number</label>
              <input {...register('gcashReference')} placeholder="13-digit reference number" className="form-input font-mono" />
            </div>
          )}
          {method === 'maya' && (
            <div>
              <label className="form-label">Maya Reference Number</label>
              <input {...register('mayaReference')} placeholder="Maya reference number" className="form-input font-mono" />
            </div>
          )}
          {method === 'bank_transfer' && (
            <div className="space-y-3">
              <div>
                <label className="form-label">Bank Name</label>
                <select {...register('bankName')} className="form-select">
                  <option value="">Select bank...</option>
                  {PH_BANKS.map(b => <option key={b} value={b}>{b}</option>)}
                </select>
              </div>
              <div>
                <label className="form-label">Transaction Reference No.</label>
                <input {...register('bankTransactionReference')} placeholder="Bank transaction reference" className="form-input font-mono" />
              </div>
            </div>
          )}
          {method === 'cash' && (
            <div>
              <label className="form-label">Received By (Collector/Teller)</label>
              <input {...register('cashCollectorName')} placeholder="Name of collector or teller" className="form-input" />
            </div>
          )}

          {/* Notes */}
          <div>
            <label className="form-label">Notes (optional)</label>
            <textarea {...register('notes')} rows={2} className="form-input resize-none" placeholder="Additional notes..." />
          </div>

          {recordPayment.isError && (
            <Alert type="danger" message="Failed to record payment. Please try again." />
          )}

          <div className="flex gap-3 pt-2">
            <button type="button" className="btn btn-outline btn-md flex-1" onClick={handleClose}>Cancel</button>
            <button type="submit" disabled={recordPayment.isPending} className="btn btn-success btn-md flex-1">
              {recordPayment.isPending ? 'Processing...' : '✓ Post Payment'}
            </button>
          </div>
        </form>
      )}
    </Modal>
  );
}
