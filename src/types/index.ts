// ─── Enums ───────────────────────────────────────────────────────────────────

export type UserRole = 'admin' | 'superadmin' | 'branch_manager' | 'loan_officer' | 'collector' | 'borrower';
export type CreditRating = 'A' | 'B' | 'C' | 'D' | 'E';
export type LoanStatus = 'pending' | 'under_review' | 'approved' | 'active' | 'overdue' | 'restructured' | 'closed' | 'rejected' | 'written_off';
export type PaymentStatus = 'pending' | 'posted' | 'void' | 'reversed';
export type PaymentMethod = 'gcash' | 'maya' | 'bank_transfer' | 'cash';
export type InterestType = 'flat' | 'diminishing';
export type PaymentFrequency = 'daily' | 'weekly' | 'semimonthly' | 'monthly';
export type EmploymentType = 'employed_private' | 'government' | 'self_employed' | 'ofw' | 'freelancer' | 'pensioner' | 'informal';
export type DocumentType = 'sss_id' | 'gsis_id' | 'philhealth' | 'pagibig' | 'tin' | 'passport' | 'drivers_license' | 'umid' | 'philsys' | 'voters_id' | 'barangay_clearance' | 'nbi_clearance' | 'coe' | 'bir_2316' | 'itr' | 'proof_of_billing' | 'payslip' | 'bank_statement' | 'business_permit' | 'dti_sec_reg';
export type LoanProductType = 'personal' | 'salary' | 'business' | 'emergency' | 'ofw';
export type AgingBucket = 'current' | '1_30' | '31_60' | '61_90' | '90_plus';
export type SmsStatus = 'sent' | 'delivered' | 'failed' | 'pending';

// ─── Philippine Address ───────────────────────────────────────────────────────

export interface PHAddress {
  houseStreet: string;
  barangay: string;
  municipality: string;
  province: string;
  region: string;
  zipCode: string;
  yearsAtAddress?: number;
}

export const PH_REGIONS = [
  'NCR', 'CAR', 'Region I', 'Region II', 'Region III', 'Region IV-A',
  'Region IV-B', 'Region V', 'Region VI', 'Region VII', 'Region VIII',
  'Region IX', 'Region X', 'Region XI', 'Region XII', 'CARAGA', 'BARMM',
] as const;

// ─── User & Auth ─────────────────────────────────────────────────────────────

export interface User {
  id: string;
  email: string;
  mobile: string;
  firstName: string;
  middleName?: string;
  lastName: string;
  suffix?: string;
  role: UserRole;
  branchId?: string;
  isActive: boolean;
  lastLogin?: string;
  createdAt: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
}

// ─── Borrower ─────────────────────────────────────────────────────────────────

export interface GovernmentIds {
  sssNumber?: string;
  gsisNumber?: string;
  philhealthNumber?: string;
  pagibigNumber?: string;
  tinNumber?: string;
  passportNumber?: string;
  driversLicenseNumber?: string;
  umidNumber?: string;
  philsysNumber?: string;
  votersIdNumber?: string;
}

export interface Borrower {
  id: string;
  userId: string;
  borrowerCode: string;
  firstName: string;
  middleName?: string;
  lastName: string;
  suffix?: string;
  dateOfBirth: string;
  civilStatus: 'single' | 'married' | 'widowed' | 'separated';
  gender: 'male' | 'female';
  mobile: string;
  email: string;
  currentAddress: PHAddress;
  permanentAddress?: PHAddress;
  employmentType: EmploymentType;
  employerName?: string;
  position?: string;
  workAddress?: string;
  monthlyIncome: number;
  yearsEmployed?: number;
  emergencyContactName: string;
  emergencyContactRelation: string;
  emergencyContactMobile: string;
  governmentIds: GovernmentIds;
  creditRating: CreditRating;
  creditScore: number;
  isBlacklisted: boolean;
  blacklistReason?: string;
  branchId: string;
  assignedOfficerId?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

// ─── Loan Product ─────────────────────────────────────────────────────────────

export interface LoanProduct {
  id: string;
  name: string;
  type: LoanProductType;
  description: string;
  minAmount: number;
  maxAmount: number;
  minTermMonths: number;
  maxTermMonths: number;
  defaultInterestType: InterestType;
  ratesByCredit: Record<CreditRating, number>;
  allowedFrequencies: PaymentFrequency[];
  processingFee: number;
  processingFeeType: 'flat' | 'percentage';
  serviceCharge: number;
  notarialFee: number;
  documentaryStampTax: number;
  latePenaltyRate: number;
  latePenaltyType: 'daily_percent' | 'flat_per_period';
  requirements: string[];
  isActive: boolean;
}

// ─── Loan Application ─────────────────────────────────────────────────────────

export interface LoanApplication {
  id: string;
  applicationNumber: string;
  borrowerId: string;
  borrower?: Borrower;
  productId: string;
  product?: LoanProduct;
  principalAmount: number;
  interestType: InterestType;
  interestRate: number;
  termMonths: number;
  paymentFrequency: PaymentFrequency;
  purpose: string;
  status: LoanStatus;
  submittedAt: string;
  reviewedAt?: string;
  reviewedBy?: string;
  rejectionReason?: string;
  documents: LoanDocument[];
  eSignatureDate?: string;
  eSignatureIp?: string;
  notes?: string;
  assignedOfficerId?: string;
  branchId: string;
}

// ─── Loan ─────────────────────────────────────────────────────────────────────

export interface Loan {
  id: string;
  loanNumber: string;
  applicationId: string;
  borrowerId: string;
  borrower?: Borrower;
  productId: string;
  product?: LoanProduct;
  principalAmount: number;
  interestType: InterestType;
  interestRate: number;
  termMonths: number;
  paymentFrequency: PaymentFrequency;
  totalInterest: number;
  totalRepayment: number;
  paymentAmount: number;
  processingFee: number;
  serviceCharge: number;
  notarialFee: number;
  documentaryStampTax: number;
  netProceeds: number;
  latePenaltyRate: number;
  outstandingBalance: number;
  paidAmount: number;
  totalPenalties: number;
  disbursedAt?: string;
  disbursementMethod?: PaymentMethod;
  disbursementReference?: string;
  firstPaymentDate: string;
  maturityDate: string;
  status: LoanStatus;
  daysOverdue: number;
  agingBucket: AgingBucket;
  collectorId?: string;
  branchId: string;
  assignedOfficerId?: string;
  restructuredFromId?: string;
  closedAt?: string;
  closureType?: 'fully_paid' | 'early_settlement' | 'written_off';
  promissoryNoteDate?: string;
  agreementDate?: string;
  createdAt: string;
  updatedAt: string;
}

// ─── Payment Schedule ─────────────────────────────────────────────────────────

export interface PaymentSchedule {
  id: string;
  loanId: string;
  periodNumber: number;
  dueDate: string;
  beginningBalance: number;
  scheduledPayment: number;
  principalComponent: number;
  interestComponent: number;
  penaltyAmount: number;
  endingBalance: number;
  paidAmount: number;
  paidDate?: string;
  status: 'pending' | 'paid' | 'partial' | 'overdue' | 'waived';
}

// ─── Payment ─────────────────────────────────────────────────────────────────

export interface LoanPayment {
  id: string;
  orNumber: string;
  loanId: string;
  loan?: Loan;
  borrowerId: string;
  paymentDate: string;
  amount: number;
  principalApplied: number;
  interestApplied: number;
  penaltyApplied: number;
  overpayment: number;
  method: PaymentMethod;
  gcashReference?: string;
  mayaReference?: string;
  bankName?: string;
  bankAccountName?: string;
  bankAccountNumber?: string;
  bankTransactionReference?: string;
  cashCollectorName?: string;
  cashBranchId?: string;
  status: PaymentStatus;
  postedBy: string;
  voidedBy?: string;
  voidReason?: string;
  notes?: string;
  receiptPrinted: boolean;
  createdAt: string;
}

// ─── Documents ────────────────────────────────────────────────────────────────

export interface LoanDocument {
  id: string;
  loanId?: string;
  borrowerId?: string;
  applicationId?: string;
  type: DocumentType;
  fileName: string;
  fileUrl: string;
  fileSize: number;
  mimeType: string;
  isVerified: boolean;
  verifiedBy?: string;
  verifiedAt?: string;
  uploadedAt: string;
}

// ─── Collection ────────────────────────────────────────────────────────────────

export interface CollectionRecord {
  id: string;
  loanId: string;
  loan?: Loan;
  borrowerId: string;
  borrower?: Borrower;
  collectorId: string;
  contactDate: string;
  contactMethod: 'sms' | 'call' | 'email' | 'visit' | 'letter';
  outcome: 'no_answer' | 'promise_to_pay' | 'payment_made' | 'dispute' | 'skip' | 'other';
  promiseDate?: string;
  promiseAmount?: number;
  notes: string;
  followUpDate?: string;
  isEscalated: boolean;
  escalationReason?: string;
  createdAt: string;
}

// ─── Branch ───────────────────────────────────────────────────────────────────

export interface Branch {
  id: string;
  code: string;
  name: string;
  address: PHAddress;
  managerName: string;
  managerId?: string;
  phone: string;
  email?: string;
  isActive: boolean;
  createdAt: string;
}

// ─── SMS ──────────────────────────────────────────────────────────────────────

export interface SmsLog {
  id: string;
  borrowerId: string;
  borrowerName: string;
  mobile: string;
  message: string;
  trigger: 'due_3days' | 'due_1day' | 'due_today' | 'overdue_1day' | 'overdue_7days' | 'manual' | 'blast';
  status: SmsStatus;
  provider: string;
  messageId?: string;
  cost?: number;
  sentAt: string;
  deliveredAt?: string;
}

// ─── Credit Rating History ────────────────────────────────────────────────────

export interface CreditRatingHistory {
  id: string;
  borrowerId: string;
  previousRating: CreditRating;
  newRating: CreditRating;
  previousScore: number;
  newScore: number;
  reason: string;
  changedBy: string;
  changedAt: string;
}

// ─── Audit Log ───────────────────────────────────────────────────────────────

export interface AuditLog {
  id: string;
  userId: string;
  userName: string;
  action: string;
  entity: string;
  entityId: string;
  oldValues?: Record<string, unknown>;
  newValues?: Record<string, unknown>;
  ipAddress?: string;
  userAgent?: string;
  createdAt: string;
}

// ─── Reports ─────────────────────────────────────────────────────────────────

export interface PortfolioSummary {
  totalPortfolio: number;
  activeLoans: number;
  disbursedThisMonth: number;
  collectionsToday: number;
  collectionEfficiency: number;
  delinquentCount: number;
  agingBuckets: {
    current: number;
    days1_30: number;
    days31_60: number;
    days61_90: number;
    days90plus: number;
  };
  branchPerformance: BranchPerformance[];
  monthlyDisbursements: MonthlyData[];
  monthlyCollections: MonthlyData[];
}

export interface BranchPerformance {
  branchId: string;
  branchName: string;
  portfolio: number;
  activeLoans: number;
  collectionRate: number;
  delinquents: number;
}

export interface MonthlyData {
  month: string;
  amount: number;
}

// ─── Calculation Helpers ──────────────────────────────────────────────────────

export interface LoanCalculation {
  principal: number;
  interestType: InterestType;
  monthlyRate: number;
  termMonths: number;
  frequency: PaymentFrequency;
  periodicPayment: number;
  totalInterest: number;
  totalRepayment: number;
  effectiveApr: number;
  periods: number;
  schedule: AmortizationRow[];
}

export interface AmortizationRow {
  period: number;
  dueDate: string;
  beginningBalance: number;
  payment: number;
  principal: number;
  interest: number;
  penalty: number;
  endingBalance: number;
  status?: PaymentSchedule['status'];
}

// ─── Form Types ───────────────────────────────────────────────────────────────

export interface LoginForm {
  credential: string;
  password: string;
  rememberMe: boolean;
}

export interface RegisterForm {
  firstName: string;
  lastName: string;
  mobile: string;
  email: string;
  password: string;
  confirmPassword: string;
  address: PHAddress;
  agreeTerms: boolean;
}

export interface LoanApplicationForm {
  step1: PersonalInfoForm;
  step2: EmploymentForm;
  step3: LoanDetailsForm;
  step4: DocumentsForm;
}

export interface PersonalInfoForm {
  firstName: string;
  middleName?: string;
  lastName: string;
  suffix?: string;
  dateOfBirth: string;
  civilStatus: string;
  gender: string;
  mobile: string;
  email: string;
  address: PHAddress;
}

export interface EmploymentForm {
  employmentType: EmploymentType;
  employerName?: string;
  position?: string;
  workAddress?: string;
  monthlyIncome: number;
  yearsEmployed?: number;
  emergencyContactName: string;
  emergencyContactRelation: string;
  emergencyContactMobile: string;
}

export interface LoanDetailsForm {
  productId: string;
  principalAmount: number;
  interestType: InterestType;
  termMonths: number;
  paymentFrequency: PaymentFrequency;
  purpose: string;
}

export interface DocumentsForm {
  documents: File[];
  documentTypes: DocumentType[];
}

// ─── Notification ─────────────────────────────────────────────────────────────

export interface Notification {
  id: string;
  userId: string;
  type: 'due_reminder' | 'approval' | 'rejection' | 'payment_confirmed' | 'collection_notice' | 'system';
  title: string;
  message: string;
  isRead: boolean;
  relatedLoanId?: string;
  createdAt: string;
}
