import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { mockBorrowers, mockLoans, mockPayments, mockLoanProducts, mockBranches, mockSmsLogs, mockCollectionRecords, mockNotifications, mockPortfolioSummary, mockUsers } from '../data/mockData';
import type { Borrower, Loan, LoanPayment, LoanProduct, PaymentFrequency, InterestType } from '../types';
import { runLoanCalculation } from '../utils/calculations';

// Simulated delay
const delay = (ms = 300) => new Promise(r => setTimeout(r, ms));

// ─── Borrowers ───────────────────────────────────────────────────────────────

export function useBorrowers(search?: string) {
  return useQuery({
    queryKey: ['borrowers', search],
    queryFn: async () => {
      await delay();
      if (!search) return mockBorrowers;
      const q = search.toLowerCase();
      return mockBorrowers.filter(b =>
        `${b.firstName} ${b.lastName}`.toLowerCase().includes(q) ||
        b.mobile.includes(q) || b.email.toLowerCase().includes(q) ||
        b.borrowerCode.includes(q)
      );
    },
  });
}

export function useBorrower(id?: string) {
  return useQuery({
    queryKey: ['borrower', id],
    queryFn: async () => {
      await delay();
      return mockBorrowers.find(b => b.id === id) ?? null;
    },
    enabled: !!id,
  });
}

export function useCreateBorrower() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (data: Partial<Borrower>) => {
      await delay(800);
      const newBorrower = { ...data, id: `BRW-${Date.now()}`, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() } as Borrower;
      mockBorrowers.push(newBorrower);
      return newBorrower;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ['borrowers'] }),
  });
}

// ─── Loans ────────────────────────────────────────────────────────────────────

export function useLoans(borrowerId?: string, status?: string) {
  return useQuery({
    queryKey: ['loans', borrowerId, status],
    queryFn: async () => {
      await delay();
      let loans = mockLoans;
      if (borrowerId) loans = loans.filter(l => l.borrowerId === borrowerId);
      if (status) loans = loans.filter(l => l.status === status);
      return loans.map(l => ({
        ...l,
        borrower: mockBorrowers.find(b => b.id === l.borrowerId),
        product: mockLoanProducts.find(p => p.id === l.productId),
      }));
    },
  });
}

export function useLoan(id?: string) {
  return useQuery({
    queryKey: ['loan', id],
    queryFn: async () => {
      await delay();
      const loan = mockLoans.find(l => l.id === id);
      if (!loan) return null;
      return {
        ...loan,
        borrower: mockBorrowers.find(b => b.id === loan.borrowerId),
        product: mockLoanProducts.find(p => p.id === loan.productId),
      };
    },
    enabled: !!id,
  });
}

export function useCreateLoan() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (data: Partial<Loan>) => {
      await delay(1000);
      const newLoan = { ...data, id: `LN-${Date.now()}`, loanNumber: `LF-2025-${Math.floor(Math.random() * 9000) + 1000}`, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() } as Loan;
      mockLoans.push(newLoan);
      return newLoan;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ['loans'] }),
  });
}

export function useApproveLoan() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ loanId, approved, reason }: { loanId: string; approved: boolean; reason?: string }) => {
      await delay(500);
      const loan = mockLoans.find(l => l.id === loanId);
      if (loan) loan.status = approved ? 'approved' : 'rejected';
      return { loanId, approved, reason };
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ['loans'] }),
  });
}

// ─── Payments ─────────────────────────────────────────────────────────────────

export function usePayments(loanId?: string) {
  return useQuery({
    queryKey: ['payments', loanId],
    queryFn: async () => {
      await delay();
      if (loanId) return mockPayments.filter(p => p.loanId === loanId);
      return mockPayments;
    },
  });
}

export function useRecordPayment() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (data: Partial<LoanPayment>) => {
      await delay(800);
      const newPayment = {
        ...data,
        id: `PAY-${Date.now()}`,
        orNumber: `OR-2025-${Math.floor(Math.random() * 9000) + 1000}`,
        createdAt: new Date().toISOString(),
      } as LoanPayment;
      mockPayments.push(newPayment);
      // Update loan balance
      const loan = mockLoans.find(l => l.id === data.loanId);
      if (loan && data.amount) {
        loan.outstandingBalance = Math.max(0, loan.outstandingBalance - (data.principalApplied || 0));
        loan.paidAmount += data.amount;
      }
      return newPayment;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['payments'] });
      qc.invalidateQueries({ queryKey: ['loans'] });
    },
  });
}

// ─── Loan Products ────────────────────────────────────────────────────────────

export function useLoanProducts() {
  return useQuery({
    queryKey: ['loan-products'],
    queryFn: async () => {
      await delay(200);
      return mockLoanProducts.filter(p => p.isActive);
    },
  });
}

export function useLoanProduct(id?: string) {
  return useQuery({
    queryKey: ['loan-product', id],
    queryFn: async () => {
      await delay(150);
      return mockLoanProducts.find(p => p.id === id) ?? null;
    },
    enabled: !!id,
  });
}

// ─── Loan Calculation ─────────────────────────────────────────────────────────

export function useLoanCalculation(
  principal: number,
  interestType: InterestType,
  monthlyRate: number,
  termMonths: number,
  frequency: PaymentFrequency
) {
  return useQuery({
    queryKey: ['calc', principal, interestType, monthlyRate, termMonths, frequency],
    queryFn: async () => {
      if (!principal || !monthlyRate || !termMonths) return null;
      return runLoanCalculation(principal, interestType, monthlyRate, termMonths, frequency);
    },
    enabled: principal > 0 && monthlyRate > 0 && termMonths > 0,
  });
}

// ─── Branches ─────────────────────────────────────────────────────────────────

export function useBranches() {
  return useQuery({
    queryKey: ['branches'],
    queryFn: async () => {
      await delay(200);
      return mockBranches;
    },
  });
}

// ─── Collections ─────────────────────────────────────────────────────────────

export function useCollections() {
  return useQuery({
    queryKey: ['collections'],
    queryFn: async () => {
      await delay();
      const overdueLoans = mockLoans.filter(l => l.status === 'overdue' || l.daysOverdue > 0);
      return overdueLoans.map(l => ({
        ...l,
        borrower: mockBorrowers.find(b => b.id === l.borrowerId),
        collectionRecords: mockCollectionRecords.filter(c => c.loanId === l.id),
      }));
    },
  });
}

export function useAddCollectionNote() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (data: Partial<(typeof mockCollectionRecords)[0]>) => {
      await delay(400);
      const note = { ...data, id: `COL-${Date.now()}`, createdAt: new Date().toISOString() };
      mockCollectionRecords.push(note as typeof mockCollectionRecords[0]);
      return note;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ['collections'] }),
  });
}

// ─── SMS Logs ─────────────────────────────────────────────────────────────────

export function useSmsLogs() {
  return useQuery({
    queryKey: ['sms-logs'],
    queryFn: async () => {
      await delay();
      return mockSmsLogs;
    },
  });
}

export function useSendSmsBlast() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (data: { recipients: string[]; message: string; trigger: string }) => {
      await delay(1200);
      return { sent: data.recipients.length, delivered: Math.floor(data.recipients.length * 0.97) };
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ['sms-logs'] }),
  });
}

// ─── Notifications ────────────────────────────────────────────────────────────

export function useNotifications(userId?: string) {
  return useQuery({
    queryKey: ['notifications', userId],
    queryFn: async () => {
      await delay(200);
      if (userId) return mockNotifications.filter(n => n.userId === userId);
      return mockNotifications;
    },
  });
}

// ─── Portfolio / Reports ──────────────────────────────────────────────────────

export function usePortfolioSummary() {
  return useQuery({
    queryKey: ['portfolio-summary'],
    queryFn: async () => {
      await delay(400);
      return mockPortfolioSummary;
    },
  });
}

// ─── Users ───────────────────────────────────────────────────────────────────

export function useUsers() {
  return useQuery({
    queryKey: ['users'],
    queryFn: async () => {
      await delay();
      return mockUsers;
    },
  });
}
