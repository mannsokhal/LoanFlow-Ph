import type { Borrower, Loan, LoanProduct, LoanPayment, Branch, User, SmsLog, PaymentSchedule, CollectionRecord, Notification, PortfolioSummary } from '../types';

// ─── Branches ────────────────────────────────────────────────────────────────

export const mockBranches: Branch[] = [
  {
    id: 'BR-001', code: 'MNL-HQ', name: 'Mandaluyong HQ',
    address: { houseStreet: 'Unit 4B, Cityland Tower, EDSA', barangay: 'Barangay Wack-Wack', municipality: 'Mandaluyong City', province: 'Metro Manila', region: 'NCR', zipCode: '1550' },
    managerName: 'Carlo Reyes', phone: '(02) 8800-1234', email: 'mandaluyong@loanflowph.com', isActive: true, createdAt: '2018-01-15T00:00:00Z'
  },
  {
    id: 'BR-002', code: 'QC-001', name: 'Quezon City Branch',
    address: { houseStreet: '2/F Robinsons Galleria', barangay: 'Barangay Ugong Norte', municipality: 'Quezon City', province: 'Metro Manila', region: 'NCR', zipCode: '1110' },
    managerName: 'Liza Fernandez', phone: '(02) 8700-5678', email: 'qc@loanflowph.com', isActive: true, createdAt: '2019-03-01T00:00:00Z'
  },
  {
    id: 'BR-003', code: 'CAV-001', name: 'Bacoor, Cavite Branch',
    address: { houseStreet: 'Bacoor Commercial Complex', barangay: 'Barangay Poblacion I', municipality: 'Bacoor City', province: 'Cavite', region: 'Region IV-A', zipCode: '4102' },
    managerName: 'Renato Santiago', phone: '(046) 416-7890', email: 'cavite@loanflowph.com', isActive: true, createdAt: '2020-06-15T00:00:00Z'
  },
  {
    id: 'BR-004', code: 'LAG-001', name: 'Sta. Rosa, Laguna Branch',
    address: { houseStreet: 'SM City Sta. Rosa, 2/F', barangay: 'Barangay Tagapo', municipality: 'Sta. Rosa City', province: 'Laguna', region: 'Region IV-A', zipCode: '4026' },
    managerName: 'Grace Malabanan', phone: '(049) 500-1234', email: 'laguna@loanflowph.com', isActive: true, createdAt: '2021-02-01T00:00:00Z'
  },
  {
    id: 'BR-005', code: 'BUL-001', name: 'Marilao, Bulacan Branch',
    address: { houseStreet: 'SM City Marilao', barangay: 'Barangay Saog', municipality: 'Marilao', province: 'Bulacan', region: 'Region III', zipCode: '3019' },
    managerName: 'Dennis Ocampo', phone: '(044) 815-5678', email: 'bulacan@loanflowph.com', isActive: true, createdAt: '2022-08-15T00:00:00Z'
  },
];

// ─── Users ───────────────────────────────────────────────────────────────────

export const mockUsers: User[] = [
  { id: 'USR-001', email: 'bernadette@loanflowph.com', mobile: '0917-100-0001', firstName: 'Bernadette', lastName: 'Cruz', role: 'superadmin', isActive: true, lastLogin: '2025-06-04T09:01:00Z', createdAt: '2018-01-15T00:00:00Z' },
  { id: 'USR-002', email: 'carlo@loanflowph.com', mobile: '0917-100-0002', firstName: 'Carlo', lastName: 'Reyes', role: 'branch_manager', branchId: 'BR-001', isActive: true, lastLogin: '2025-06-04T07:52:00Z', createdAt: '2018-01-15T00:00:00Z' },
  { id: 'USR-003', email: 'ana.v@loanflowph.com', mobile: '0917-100-0003', firstName: 'Ana', lastName: 'Villanueva', role: 'loan_officer', branchId: 'BR-001', isActive: true, lastLogin: '2025-06-04T08:15:00Z', createdAt: '2019-05-01T00:00:00Z' },
  { id: 'USR-004', email: 'ronnie@loanflowph.com', mobile: '0917-100-0004', firstName: 'Ronnie', lastName: 'Dela Cruz', role: 'collector', branchId: 'BR-003', isActive: true, lastLogin: '2025-06-03T17:12:00Z', createdAt: '2020-01-10T00:00:00Z' },
  { id: 'USR-005', email: 'maria.santos@email.com', mobile: '0917-234-5678', firstName: 'Maria', middleName: 'Dela', lastName: 'Santos', role: 'borrower', isActive: true, lastLogin: '2025-06-04T10:30:00Z', createdAt: '2022-11-01T00:00:00Z' },
];

// ─── Loan Products ────────────────────────────────────────────────────────────

export const mockLoanProducts: LoanProduct[] = [
  {
    id: 'LP-001', name: 'Personal Loan', type: 'personal',
    description: 'For personal needs including home improvement, medical, education, or travel.',
    minAmount: 5000, maxAmount: 200000, minTermMonths: 3, maxTermMonths: 24,
    defaultInterestType: 'flat',
    ratesByCredit: { A: 0.015, B: 0.0175, C: 0.02, D: 0.025, E: 0.035 },
    allowedFrequencies: ['monthly', 'semimonthly', 'weekly'],
    processingFee: 500, processingFeeType: 'flat', serviceCharge: 0.01,
    notarialFee: 300, documentaryStampTax: 150, latePenaltyRate: 0.005,
    latePenaltyType: 'daily_percent',
    requirements: ['Valid Government ID (UMID, PhilSys, Driver\'s License, Passport)', 'Proof of Income (Payslip or ITR)', 'Proof of Billing (Utility Bill)', 'Certificate of Employment (for employed)'],
    isActive: true,
  },
  {
    id: 'LP-002', name: 'Salary Loan', type: 'salary',
    description: 'Quick cash advance against your salary. Payroll deduction available.',
    minAmount: 3000, maxAmount: 100000, minTermMonths: 1, maxTermMonths: 12,
    defaultInterestType: 'flat',
    ratesByCredit: { A: 0.012, B: 0.014, C: 0.016, D: 0.02, E: 0.025 },
    allowedFrequencies: ['monthly', 'semimonthly'],
    processingFee: 300, processingFeeType: 'flat', serviceCharge: 0.005,
    notarialFee: 0, documentaryStampTax: 75, latePenaltyRate: 0.005,
    latePenaltyType: 'daily_percent',
    requirements: ['Company ID', 'Last 2 payslips', 'Certificate of Employment with compensation', 'Proof of Billing'],
    isActive: true,
  },
  {
    id: 'LP-003', name: 'Business Loan', type: 'business',
    description: 'Capital for entrepreneurs, SMEs, and business expansion.',
    minAmount: 50000, maxAmount: 2000000, minTermMonths: 6, maxTermMonths: 36,
    defaultInterestType: 'diminishing',
    ratesByCredit: { A: 0.018, B: 0.02, C: 0.022, D: 0.028, E: 0.035 },
    allowedFrequencies: ['monthly', 'semimonthly', 'weekly'],
    processingFee: 0.01, processingFeeType: 'percentage', serviceCharge: 0.015,
    notarialFee: 500, documentaryStampTax: 0.015, latePenaltyRate: 0.003,
    latePenaltyType: 'daily_percent',
    requirements: ['DTI/SEC Registration', 'BIR Form 2303', 'Last 6 months bank statements', '2 years ITR', 'Business photos'],
    isActive: true,
  },
  {
    id: 'LP-004', name: 'Emergency Loan', type: 'emergency',
    description: 'Same-day approval for urgent financial needs.',
    minAmount: 1000, maxAmount: 50000, minTermMonths: 1, maxTermMonths: 6,
    defaultInterestType: 'flat',
    ratesByCredit: { A: 0.02, B: 0.02, C: 0.025, D: 0.03, E: 0.035 },
    allowedFrequencies: ['monthly', 'weekly', 'daily'],
    processingFee: 200, processingFeeType: 'flat', serviceCharge: 0,
    notarialFee: 0, documentaryStampTax: 0, latePenaltyRate: 0.005,
    latePenaltyType: 'daily_percent',
    requirements: ['Valid Government ID', 'Proof of emergency (medical, disaster, etc.)', 'Active LoanFlow account required'],
    isActive: true,
  },
  {
    id: 'LP-005', name: 'OFW Loan', type: 'ofw',
    description: 'Designed for Overseas Filipino Workers and their families.',
    minAmount: 10000, maxAmount: 500000, minTermMonths: 6, maxTermMonths: 48,
    defaultInterestType: 'diminishing',
    ratesByCredit: { A: 0.013, B: 0.015, C: 0.018, D: 0.022, E: 0.028 },
    allowedFrequencies: ['monthly', 'semimonthly'],
    processingFee: 1000, processingFeeType: 'flat', serviceCharge: 0.01,
    notarialFee: 500, documentaryStampTax: 150, latePenaltyRate: 0.003,
    latePenaltyType: 'daily_percent',
    requirements: ['Philippine Passport', 'OFW ID / POEA Certificate', 'Proof of deployment / employment contract', 'SPA (Special Power of Attorney) if applying through representative'],
    isActive: true,
  },
];

// ─── Borrowers ────────────────────────────────────────────────────────────────

export const mockBorrowers: Borrower[] = [
  {
    id: 'BRW-001', userId: 'USR-005', borrowerCode: 'LF-B-00001',
    firstName: 'Maria', middleName: 'Dela', lastName: 'Santos', suffix: undefined,
    dateOfBirth: '1990-05-15', civilStatus: 'married', gender: 'female',
    mobile: '0917-234-5678', email: 'maria.santos@email.com',
    currentAddress: { houseStreet: '123 Sampaguita Street', barangay: 'Barangay Plainview', municipality: 'Mandaluyong City', province: 'Metro Manila', region: 'NCR', zipCode: '1550', yearsAtAddress: 5 },
    employmentType: 'self_employed', employerName: 'Santos General Merchandise', position: 'Owner',
    workAddress: '456 Rizal Ave, Manila', monthlyIncome: 45000, yearsEmployed: 8,
    emergencyContactName: 'Jose Santos', emergencyContactRelation: 'Spouse', emergencyContactMobile: '0918-765-4321',
    governmentIds: { sssNumber: '03-3456789-0', philhealthNumber: '12-345678901-2', pagibigNumber: '1234-5678-9012', tinNumber: '123-456-789', philsysNumber: '1234-5678-9012-3456' },
    creditRating: 'B', creditScore: 82, isBlacklisted: false, branchId: 'BR-001', createdAt: '2022-11-01T00:00:00Z', updatedAt: '2025-06-01T00:00:00Z',
  },
  {
    id: 'BRW-002', userId: 'USR-006', borrowerCode: 'LF-B-00002',
    firstName: 'Pedro', lastName: 'Cruz',
    dateOfBirth: '1985-09-22', civilStatus: 'married', gender: 'male',
    mobile: '0918-876-5432', email: 'pedro.cruz@gmail.com',
    currentAddress: { houseStreet: '789 Mabini Street', barangay: 'Barangay San Agustin', municipality: 'Cavite City', province: 'Cavite', region: 'Region IV-A', zipCode: '4100', yearsAtAddress: 12 },
    employmentType: 'government', employerName: 'Cavite City Hall', position: 'Senior Clerk IV',
    monthlyIncome: 35000, yearsEmployed: 15,
    emergencyContactName: 'Rosa Cruz', emergencyContactRelation: 'Spouse', emergencyContactMobile: '0919-111-2222',
    governmentIds: { sssNumber: '06-7891234-5', gsisNumber: 'GSIS-123456', philhealthNumber: '14-789012345-6', pagibigNumber: '5678-9012-3456', tinNumber: '456-789-012' },
    creditRating: 'A', creditScore: 93, isBlacklisted: false, branchId: 'BR-003', createdAt: '2021-04-10T00:00:00Z', updatedAt: '2025-05-15T00:00:00Z',
  },
  {
    id: 'BRW-003', userId: 'USR-007', borrowerCode: 'LF-B-00003',
    firstName: 'Ana', lastName: 'Reyes',
    dateOfBirth: '1995-03-10', civilStatus: 'single', gender: 'female',
    mobile: '0919-234-5678', email: 'ana.reyes@yahoo.com',
    currentAddress: { houseStreet: '45 Katipunan Avenue', barangay: 'Barangay Ugong Norte', municipality: 'Quezon City', province: 'Metro Manila', region: 'NCR', zipCode: '1110', yearsAtAddress: 3 },
    employmentType: 'employed_private', employerName: 'BPO Solutions Inc.', position: 'Customer Service Representative',
    workAddress: 'Eastwood City, Quezon City', monthlyIncome: 22000, yearsEmployed: 2,
    emergencyContactName: 'Luisa Reyes', emergencyContactRelation: 'Mother', emergencyContactMobile: '0920-333-4444',
    governmentIds: { sssNumber: '09-1234567-8', philhealthNumber: '11-234567890-1', pagibigNumber: '9012-3456-7890', tinNumber: '789-012-345' },
    creditRating: 'C', creditScore: 67, isBlacklisted: false, branchId: 'BR-002', createdAt: '2023-07-20T00:00:00Z', updatedAt: '2025-06-01T00:00:00Z',
  },
  {
    id: 'BRW-004', userId: 'USR-008', borrowerCode: 'LF-B-00004',
    firstName: 'Jose', lastName: 'Villanueva',
    dateOfBirth: '1978-12-05', civilStatus: 'married', gender: 'male',
    mobile: '0917-888-9999', email: 'jose.villanueva@business.ph',
    currentAddress: { houseStreet: '12 Circumferential Road', barangay: 'Barangay Bagong Ilog', municipality: 'Pasig City', province: 'Metro Manila', region: 'NCR', zipCode: '1600', yearsAtAddress: 20 },
    employmentType: 'self_employed', employerName: 'Villanueva Hardware & Construction Supply', position: 'Owner/Proprietor',
    monthlyIncome: 120000, yearsEmployed: 18,
    emergencyContactName: 'Carmen Villanueva', emergencyContactRelation: 'Spouse', emergencyContactMobile: '0917-777-8888',
    governmentIds: { sssNumber: '01-2345678-9', tinNumber: '012-345-678', philhealthNumber: '10-123456789-0', pagibigNumber: '2345-6789-0123' },
    creditRating: 'B', creditScore: 78, isBlacklisted: false, branchId: 'BR-001', createdAt: '2020-09-14T00:00:00Z', updatedAt: '2025-05-20T00:00:00Z',
  },
  {
    id: 'BRW-005', userId: 'USR-009', borrowerCode: 'LF-B-00005',
    firstName: 'Carmen', lastName: 'Santos',
    dateOfBirth: '1972-07-18', civilStatus: 'widowed', gender: 'female',
    mobile: '0920-111-2222', email: 'carmen.santos@gmail.com',
    currentAddress: { houseStreet: '88 Buendia Avenue', barangay: 'Barangay Pio del Pilar', municipality: 'Makati City', province: 'Metro Manila', region: 'NCR', zipCode: '1230', yearsAtAddress: 25 },
    employmentType: 'employed_private', employerName: 'Manila Department Store', position: 'Sales Supervisor',
    monthlyIncome: 28000, yearsEmployed: 20,
    emergencyContactName: 'Ricardo Santos Jr.', emergencyContactRelation: 'Son', emergencyContactMobile: '0921-222-3333',
    governmentIds: { sssNumber: '04-5678901-2', philhealthNumber: '13-456789012-3', pagibigNumber: '6789-0123-4567', tinNumber: '345-678-901' },
    creditRating: 'D', creditScore: 48, isBlacklisted: false, branchId: 'BR-001', createdAt: '2019-11-05T00:00:00Z', updatedAt: '2025-06-01T00:00:00Z',
  },
  {
    id: 'BRW-006', userId: 'USR-010', borrowerCode: 'LF-B-00006',
    firstName: 'Roberto', middleName: 'Andres', lastName: 'Dela Cruz',
    dateOfBirth: '1988-04-25', civilStatus: 'single', gender: 'male',
    mobile: '0921-333-4444', email: 'roberto.delacruz@ofw.ph',
    currentAddress: { houseStreet: '56 Commonwealth Avenue', barangay: 'Barangay Kaligayahan', municipality: 'Quezon City', province: 'Metro Manila', region: 'NCR', zipCode: '1119', yearsAtAddress: 1 },
    employmentType: 'ofw', employerName: 'Al-Futtaim Group (Dubai, UAE)', position: 'Senior Engineer',
    monthlyIncome: 180000, yearsEmployed: 10,
    emergencyContactName: 'Erlinda Dela Cruz', emergencyContactRelation: 'Mother', emergencyContactMobile: '0922-444-5555',
    governmentIds: { sssNumber: '07-8901234-5', philhealthNumber: '15-890123456-7', pagibigNumber: '8901-2345-6789', passportNumber: 'P1234567A' },
    creditRating: 'A', creditScore: 96, isBlacklisted: false, branchId: 'BR-002', createdAt: '2024-01-20T00:00:00Z', updatedAt: '2025-04-10T00:00:00Z',
  },
];

// ─── Loans ────────────────────────────────────────────────────────────────────

export const mockLoans: Loan[] = [
  {
    id: 'LN-001', loanNumber: 'LF-2024-0891', applicationId: 'APP-001',
    borrowerId: 'BRW-001', productId: 'LP-001',
    principalAmount: 50000, interestType: 'flat', interestRate: 0.02, termMonths: 12,
    paymentFrequency: 'monthly', totalInterest: 12000, totalRepayment: 62000,
    paymentAmount: 4167, processingFee: 500, serviceCharge: 500, notarialFee: 300,
    documentaryStampTax: 150, netProceeds: 48550,
    outstandingBalance: 24350, paidAmount: 25000, totalPenalties: 0,
    disbursedAt: '2024-11-15T00:00:00Z', disbursementMethod: 'gcash',
    disbursementReference: 'GCASH-2024-1115-00123',
    firstPaymentDate: '2024-12-15', maturityDate: '2025-11-15',
    status: 'active', daysOverdue: 0, agingBucket: 'current',
    branchId: 'BR-001', assignedOfficerId: 'USR-003',
    latePenaltyRate: 0.005, createdAt: '2024-11-14T00:00:00Z', updatedAt: '2025-06-01T00:00:00Z',
  },
  {
    id: 'LN-002', loanNumber: 'LF-2025-0042', applicationId: 'APP-002',
    borrowerId: 'BRW-001', productId: 'LP-002',
    principalAmount: 20000, interestType: 'flat', interestRate: 0.014, termMonths: 12,
    paymentFrequency: 'monthly', totalInterest: 3360, totalRepayment: 23360,
    paymentAmount: 1947, processingFee: 300, serviceCharge: 100, notarialFee: 0,
    documentaryStampTax: 75, netProceeds: 19525,
    outstandingBalance: 18000, paidAmount: 1947, totalPenalties: 0,
    disbursedAt: '2025-01-10T00:00:00Z', disbursementMethod: 'gcash',
    disbursementReference: 'GCASH-2025-0110-00567',
    firstPaymentDate: '2025-02-10', maturityDate: '2026-01-10',
    status: 'active', daysOverdue: 0, agingBucket: 'current',
    branchId: 'BR-001', assignedOfficerId: 'USR-003',
    latePenaltyRate: 0.005, createdAt: '2025-01-09T00:00:00Z', updatedAt: '2025-06-01T00:00:00Z',
  },
  {
    id: 'LN-003', loanNumber: 'LF-2025-0098', applicationId: 'APP-003',
    borrowerId: 'BRW-002', productId: 'LP-001',
    principalAmount: 30000, interestType: 'flat', interestRate: 0.015, termMonths: 12,
    paymentFrequency: 'monthly', totalInterest: 5400, totalRepayment: 35400,
    paymentAmount: 2950, processingFee: 500, serviceCharge: 300, notarialFee: 300,
    documentaryStampTax: 150, netProceeds: 28750,
    outstandingBalance: 18000, paidAmount: 11800, totalPenalties: 0,
    disbursedAt: '2025-02-20T00:00:00Z', disbursementMethod: 'bank_transfer',
    firstPaymentDate: '2025-03-20', maturityDate: '2026-02-20',
    status: 'active', daysOverdue: 0, agingBucket: 'current',
    branchId: 'BR-003', assignedOfficerId: 'USR-003',
    latePenaltyRate: 0.005, createdAt: '2025-02-19T00:00:00Z', updatedAt: '2025-06-01T00:00:00Z',
  },
  {
    id: 'LN-004', loanNumber: 'LF-2024-1243', applicationId: 'APP-004',
    borrowerId: 'BRW-003', productId: 'LP-004',
    principalAmount: 10000, interestType: 'flat', interestRate: 0.02, termMonths: 6,
    paymentFrequency: 'monthly', totalInterest: 1200, totalRepayment: 11200,
    paymentAmount: 1867, processingFee: 200, serviceCharge: 0, notarialFee: 0,
    documentaryStampTax: 0, netProceeds: 9800,
    outstandingBalance: 9500, paidAmount: 500, totalPenalties: 350,
    disbursedAt: '2024-12-01T00:00:00Z', disbursementMethod: 'gcash',
    firstPaymentDate: '2025-01-01', maturityDate: '2025-06-01',
    status: 'overdue', daysOverdue: 7, agingBucket: '1_30',
    branchId: 'BR-002', assignedOfficerId: 'USR-003', collectorId: 'USR-004',
    latePenaltyRate: 0.005, createdAt: '2024-11-30T00:00:00Z', updatedAt: '2025-06-04T00:00:00Z',
  },
  {
    id: 'LN-005', loanNumber: 'LF-2025-0201', applicationId: 'APP-005',
    borrowerId: 'BRW-004', productId: 'LP-003',
    principalAmount: 200000, interestType: 'diminishing', interestRate: 0.02, termMonths: 24,
    paymentFrequency: 'monthly', totalInterest: 44740, totalRepayment: 244740,
    paymentAmount: 10197, processingFee: 2000, serviceCharge: 3000, notarialFee: 500,
    documentaryStampTax: 3000, netProceeds: 191500,
    outstandingBalance: 55200, paidAmount: 40788, totalPenalties: 0,
    disbursedAt: '2025-02-01T00:00:00Z', disbursementMethod: 'bank_transfer',
    firstPaymentDate: '2025-03-01', maturityDate: '2027-02-01',
    status: 'active', daysOverdue: 0, agingBucket: 'current',
    branchId: 'BR-001', assignedOfficerId: 'USR-003',
    latePenaltyRate: 0.003, createdAt: '2025-01-31T00:00:00Z', updatedAt: '2025-06-01T00:00:00Z',
  },
  {
    id: 'LN-006', loanNumber: 'LF-2024-0789', applicationId: 'APP-006',
    borrowerId: 'BRW-005', productId: 'LP-001',
    principalAmount: 15000, interestType: 'flat', interestRate: 0.025, termMonths: 6,
    paymentFrequency: 'monthly', totalInterest: 2250, totalRepayment: 17250,
    paymentAmount: 2875, processingFee: 500, serviceCharge: 150, notarialFee: 300,
    documentaryStampTax: 75, netProceeds: 13975,
    outstandingBalance: 12000, paidAmount: 2875, totalPenalties: 750,
    disbursedAt: '2024-11-20T00:00:00Z', disbursementMethod: 'cash',
    firstPaymentDate: '2024-12-20', maturityDate: '2025-05-20',
    status: 'overdue', daysOverdue: 15, agingBucket: '1_30',
    branchId: 'BR-001', assignedOfficerId: 'USR-003', collectorId: 'USR-004',
    latePenaltyRate: 0.005, createdAt: '2024-11-19T00:00:00Z', updatedAt: '2025-06-04T00:00:00Z',
  },
];

// ─── Payments ─────────────────────────────────────────────────────────────────

export const mockPayments: LoanPayment[] = [
  {
    id: 'PAY-001', orNumber: 'OR-2025-0891', loanId: 'LN-001', borrowerId: 'BRW-001',
    paymentDate: '2025-05-15T14:30:00Z', amount: 4167, principalApplied: 3167, interestApplied: 1000,
    penaltyApplied: 0, overpayment: 0, method: 'gcash', gcashReference: '2025051512345678',
    status: 'posted', postedBy: 'USR-003', receiptPrinted: false, createdAt: '2025-05-15T14:31:00Z',
  },
  {
    id: 'PAY-002', orNumber: 'OR-2025-0644', loanId: 'LN-002', borrowerId: 'BRW-001',
    paymentDate: '2025-05-15T14:35:00Z', amount: 1500, principalApplied: 1200, interestApplied: 300,
    penaltyApplied: 0, overpayment: 0, method: 'gcash', gcashReference: '2025051598765432',
    status: 'posted', postedBy: 'USR-003', receiptPrinted: false, createdAt: '2025-05-15T14:36:00Z',
  },
  {
    id: 'PAY-003', orNumber: 'OR-2025-0507', loanId: 'LN-001', borrowerId: 'BRW-001',
    paymentDate: '2025-04-15T10:00:00Z', amount: 4167, principalApplied: 3167, interestApplied: 1000,
    penaltyApplied: 0, overpayment: 0, method: 'bank_transfer',
    bankName: 'BDO Unibank', bankAccountName: 'LoanFlow PH', bankAccountNumber: '0123456789', bankTransactionReference: 'BDO20250415001234',
    status: 'posted', postedBy: 'USR-003', receiptPrinted: true, createdAt: '2025-04-15T10:05:00Z',
  },
  {
    id: 'PAY-004', orNumber: 'OR-2025-0890', loanId: 'LN-003', borrowerId: 'BRW-002',
    paymentDate: '2025-06-03T09:45:00Z', amount: 2950, principalApplied: 2350, interestApplied: 600,
    penaltyApplied: 0, overpayment: 0, method: 'maya', mayaReference: 'MAYA20250603567890',
    status: 'posted', postedBy: 'USR-003', receiptPrinted: false, createdAt: '2025-06-03T09:46:00Z',
  },
  {
    id: 'PAY-005', orNumber: 'OR-2025-0889', loanId: 'LN-005', borrowerId: 'BRW-004',
    paymentDate: '2025-06-03T11:00:00Z', amount: 10197, principalApplied: 6864, interestApplied: 3333,
    penaltyApplied: 0, overpayment: 0, method: 'bank_transfer',
    bankName: 'BPI', bankAccountName: 'LoanFlow PH Lending', bankAccountNumber: '9876543210', bankTransactionReference: 'BPI20250603009876',
    status: 'posted', postedBy: 'USR-002', receiptPrinted: true, createdAt: '2025-06-03T11:05:00Z',
  },
];

// ─── SMS Logs ─────────────────────────────────────────────────────────────────

export const mockSmsLogs: SmsLog[] = [
  { id: 'SMS-001', borrowerId: 'BRW-001', borrowerName: 'Maria Santos', mobile: '0917-234-5678', message: 'Mahal na Maria, ang inyong bayad na ₱4,167 ay due na sa Jun 15, 2025. Maaari kayong magbayad sa pamamagitan ng GCash, Maya, o sa aming branch. Para sa katanungan, tawagan kami sa 0917-123-4567.', trigger: 'due_3days', status: 'delivered', provider: 'Semaphore', messageId: 'SEM-001234', cost: 4.5, sentAt: '2025-06-04T08:05:00Z', deliveredAt: '2025-06-04T08:05:08Z' },
  { id: 'SMS-002', borrowerId: 'BRW-002', borrowerName: 'Pedro Cruz', mobile: '0918-876-5432', message: 'Dear Pedro, your payment of ₱2,950 is due on Jun 20, 2025. Please pay on time to maintain your excellent credit rating. LoanFlow PH 0917-123-4567.', trigger: 'due_3days', status: 'delivered', provider: 'Semaphore', messageId: 'SEM-001235', cost: 4.5, sentAt: '2025-06-04T08:05:00Z', deliveredAt: '2025-06-04T08:05:10Z' },
  { id: 'SMS-003', borrowerId: 'BRW-003', borrowerName: 'Ana Reyes', mobile: '0919-234-5678', message: 'Mahal na Ana, ang inyong bayad na ₱1,867 ay OVERDUE na ng 7 araw. Makipag-ugnayan sa amin AGAD sa 0917-123-4567 upang maiwasan ang dagdag na multa.', trigger: 'overdue_7days', status: 'failed', provider: 'Semaphore', messageId: 'SEM-001236', cost: 4.5, sentAt: '2025-06-04T08:04:00Z' },
  { id: 'SMS-004', borrowerId: 'BRW-005', borrowerName: 'Carmen Santos', mobile: '0920-111-2222', message: 'Mahal na Carmen, ang inyong bayad na ₱2,875 ay OVERDUE na ng 15 araw. Mangyari pong makipag-ugnayan sa aming collection team. LoanFlow PH (02) 8800-1234.', trigger: 'overdue_7days', status: 'delivered', provider: 'Semaphore', cost: 4.5, sentAt: '2025-06-04T08:04:30Z', deliveredAt: '2025-06-04T08:04:38Z' },
];

// ─── Collection Records ───────────────────────────────────────────────────────

export const mockCollectionRecords: CollectionRecord[] = [
  { id: 'COL-001', loanId: 'LN-004', borrowerId: 'BRW-003', collectorId: 'USR-004', contactDate: '2025-06-02T10:00:00Z', contactMethod: 'call', outcome: 'promise_to_pay', promiseDate: '2025-06-10', promiseAmount: 1867, notes: 'Borrower promised to pay on June 10. Awaiting payroll.', followUpDate: '2025-06-10', isEscalated: false, createdAt: '2025-06-02T10:15:00Z' },
  { id: 'COL-002', loanId: 'LN-006', borrowerId: 'BRW-005', collectorId: 'USR-004', contactDate: '2025-06-01T14:00:00Z', contactMethod: 'sms', outcome: 'no_answer', notes: 'Sent follow-up SMS. No reply as of COB.', followUpDate: '2025-06-05', isEscalated: false, createdAt: '2025-06-01T14:10:00Z' },
  { id: 'COL-003', loanId: 'LN-006', borrowerId: 'BRW-005', collectorId: 'USR-004', contactDate: '2025-05-28T11:00:00Z', contactMethod: 'call', outcome: 'dispute', notes: 'Borrower disputes penalty amount. Escalated to loan officer for review.', isEscalated: true, escalationReason: 'Penalty dispute requires officer review', createdAt: '2025-05-28T11:30:00Z' },
];

// ─── Notifications ────────────────────────────────────────────────────────────

export const mockNotifications: Notification[] = [
  { id: 'NTF-001', userId: 'USR-005', type: 'due_reminder', title: 'Payment Due in 11 Days', message: 'Your loan LF-2024-0891 payment of ₱4,167 is due on June 15, 2025. Please ensure on-time payment to maintain your B credit rating.', isRead: false, relatedLoanId: 'LN-001', createdAt: '2025-06-04T08:00:00Z' },
  { id: 'NTF-002', userId: 'USR-005', type: 'payment_confirmed', title: 'Payment Confirmed', message: 'Payment of ₱4,167 for loan LF-2024-0891 has been successfully posted. OR No.: OR-2025-0891. Thank you for paying on time!', isRead: false, relatedLoanId: 'LN-001', createdAt: '2025-05-15T14:35:00Z' },
  { id: 'NTF-003', userId: 'USR-005', type: 'approval', title: 'Loan Approved & Disbursed!', message: 'Your Salary Loan application (LF-2025-0042) for ₱20,000 has been APPROVED. Funds have been sent to your GCash account (0917-234-5678).', isRead: true, relatedLoanId: 'LN-002', createdAt: '2025-01-10T14:30:00Z' },
  { id: 'NTF-004', userId: 'USR-005', type: 'system', title: 'Welcome to LoanFlow PH!', message: 'Your borrower account has been successfully created. You can now apply for loans online. For assistance, contact us at (02) 8800-1234 or 0917-123-4567.', isRead: true, createdAt: '2022-11-01T10:00:00Z' },
];

// ─── Portfolio Summary ────────────────────────────────────────────────────────

export const mockPortfolioSummary: PortfolioSummary = {
  totalPortfolio: 12400000,
  activeLoans: 347,
  disbursedThisMonth: 1820000,
  collectionsToday: 245800,
  collectionEfficiency: 0.923,
  delinquentCount: 47,
  agingBuckets: { current: 300, days1_30: 28, days31_60: 12, days61_90: 5, days90plus: 2 },
  branchPerformance: [
    { branchId: 'BR-001', branchName: 'Mandaluyong HQ', portfolio: 4820000, activeLoans: 124, collectionRate: 0.962, delinquents: 5 },
    { branchId: 'BR-002', branchName: 'Quezon City', portfolio: 3240000, activeLoans: 89, collectionRate: 0.948, delinquents: 9 },
    { branchId: 'BR-003', branchName: 'Cavite', portfolio: 2180000, activeLoans: 67, collectionRate: 0.881, delinquents: 18 },
    { branchId: 'BR-004', branchName: 'Laguna', portfolio: 1520000, activeLoans: 45, collectionRate: 0.823, delinquents: 15 },
    { branchId: 'BR-005', branchName: 'Bulacan', portfolio: 640000, activeLoans: 22, collectionRate: 0.974, delinquents: 0 },
  ],
  monthlyDisbursements: [
    { month: 'Jan', amount: 1200000 }, { month: 'Feb', amount: 1380000 },
    { month: 'Mar', amount: 1250000 }, { month: 'Apr', amount: 1560000 },
    { month: 'May', amount: 1710000 }, { month: 'Jun', amount: 1820000 },
  ],
  monthlyCollections: [
    { month: 'Jan', amount: 980000 }, { month: 'Feb', amount: 1120000 },
    { month: 'Mar', amount: 1050000 }, { month: 'Apr', amount: 1340000 },
    { month: 'May', amount: 1450000 }, { month: 'Jun', amount: 1230000 },
  ],
};

// ─── Philippine Barangays (sample for forms) ──────────────────────────────────

export const MANILA_BARANGAYS = [
  'Barangay 001 (Paco)', 'Barangay 002', 'Barangay 003', 'Barangay 004 (Paco)',
  'Barangay 005', 'Barangay 006', 'Barangay 007', 'Barangay 008 (Paco)',
];

export const MANDALUYONG_BARANGAYS = [
  'Barangay Addition Hills', 'Barangay Bagong Silang', 'Barangay Barangka Drive',
  'Barangay Barangka Itaas', 'Barangay Barangka Ilaya', 'Barangay Buayang Bato',
  'Barangay Burol', 'Barangay Daang Bakal', 'Barangay Hagdang Bato Itaas',
  'Barangay Hagdang Bato Libis', 'Barangay Harapin Ang Bukas', 'Barangay Highway Hills',
  'Barangay Hulo', 'Barangay Mabini-J. Rizal', 'Barangay Malamig', 'Barangay Mauway',
  'Barangay Namayan', 'Barangay New Zañiga', 'Barangay Old Zañiga', 'Barangay Pag-Asa',
  'Barangay Plainview', 'Barangay Pleasant Hills', 'Barangay Poblacion', 'Barangay San Jose',
  'Barangay Vergara', 'Barangay Wack-Wack Greenhills', 'Barangay Tatlong Kawayan',
];

export const QC_BARANGAYS = [
  'Barangay Alicia', 'Barangay Amihan', 'Barangay Apolonio Samson', 'Barangay Aurora',
  'Barangay Bagong Lipunan ng Crame', 'Barangay Bagong Pag-Asa', 'Barangay Bagong Silangan',
  'Barangay Bagumbayan', 'Barangay Bahay Toro', 'Barangay Batasan Hills',
  'Barangay Botocan', 'Barangay Culiat', 'Barangay Damayang Lagi', 'Barangay Del Monte',
  'Barangay Don Manuel', 'Barangay Duyan-Duyan', 'Barangay Escopa I',
  'Barangay Kaligayahan', 'Barangay Kristong Hari', 'Barangay Ugong Norte',
];

export const EMPLOYMENT_TYPE_LABELS: Record<string, string> = {
  employed_private: 'Employed (Private)',
  government: 'Government Employee',
  self_employed: 'Self-Employed / Business Owner',
  ofw: 'OFW (Overseas Filipino Worker)',
  freelancer: 'Freelancer / Contractual',
  pensioner: 'Pensioner',
  informal: 'Informal Sector',
};

export const DOCUMENT_TYPE_LABELS: Record<string, string> = {
  sss_id: 'SSS ID',
  gsis_id: 'GSIS ID',
  philhealth: 'PhilHealth Card',
  pagibig: 'Pag-IBIG (HDMF) Card',
  tin: 'TIN ID',
  passport: 'Philippine Passport',
  drivers_license: "Driver's License",
  umid: 'UMID (Unified Multi-Purpose ID)',
  philsys: 'PhilSys (National ID)',
  voters_id: "Voter's ID",
  barangay_clearance: 'Barangay Clearance',
  nbi_clearance: 'NBI Clearance',
  coe: 'Certificate of Employment (COE)',
  bir_2316: 'BIR Form 2316',
  itr: 'Income Tax Return (ITR)',
  proof_of_billing: 'Proof of Billing (Utility Bill)',
  payslip: 'Payslip (last 2 months)',
  bank_statement: 'Bank Statement (last 6 months)',
  business_permit: 'Business Permit',
  dti_sec_reg: 'DTI/SEC Registration',
};

export const PH_BANKS = [
  'BDO Unibank', 'Bank of the Philippine Islands (BPI)', 'Metrobank',
  'UnionBank of the Philippines', 'Land Bank of the Philippines',
  'Development Bank of the Philippines (DBP)', 'Security Bank',
  'EastWest Bank', 'RCBC (Rizal Commercial Banking Corp.)',
  'Philippine National Bank (PNB)', 'China Banking Corporation',
  'PS Bank', 'Asia United Bank (AUB)', 'Maybank Philippines',
  'Sterling Bank of Asia', 'Others (specify)',
];
