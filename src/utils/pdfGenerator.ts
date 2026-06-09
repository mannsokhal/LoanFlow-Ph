import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { format } from 'date-fns';
import { formatCurrency, numberToWords, buildAmortizationSchedule } from '../utils/calculations';
import type { Loan, Borrower, LoanPayment } from '../types';

const COMPANY = {
  name: 'LoanFlow PH Lending Investor Corp.',
  sec: 'Certificate of Authority No. 2024-XXXXXX',
  address: 'Unit 4B, Cityland Tower, EDSA, Barangay Wack-Wack',
  city: 'Mandaluyong City, Metro Manila 1550',
  tel: '(02) 8800-1234',
  mobile: '0917-123-4567',
  email: 'info@loanflowph.com',
};

function addLetterhead(doc: jsPDF) {
  doc.setFillColor(15, 23, 42);
  doc.rect(0, 0, 210, 28, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(16);
  doc.setFont('helvetica', 'bold');
  doc.text('LoanFlow PH', 14, 12);
  doc.setFontSize(8);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(148, 163, 184);
  doc.text(COMPANY.sec, 14, 18);
  doc.text(`${COMPANY.address} · ${COMPANY.city}`, 14, 23);
  doc.text(`Tel: ${COMPANY.tel} · ${COMPANY.mobile} · ${COMPANY.email}`, 14, 28);
  doc.setTextColor(0, 0, 0);
}

function addFooter(doc: jsPDF, pageNum: number) {
  const pageH = doc.internal.pageSize.getHeight();
  doc.setDrawColor(226, 232, 240);
  doc.line(14, pageH - 14, 196, pageH - 14);
  doc.setFontSize(7);
  doc.setTextColor(148, 163, 184);
  doc.text(`Page ${pageNum} · LoanFlow PH Lending Investor Corp. · Regulated by Securities and Exchange Commission`, 14, pageH - 8);
  doc.text(`Printed: ${format(new Date(), 'MMMM d, yyyy h:mm aa')}`, 196, pageH - 8, { align: 'right' });
}

// ─── Promissory Note ──────────────────────────────────────────────────────────

export function generatePromissoryNote(loan: Loan, borrower: Borrower) {
  const doc = new jsPDF({ unit: 'mm', format: 'a4' });
  addLetterhead(doc);

  let y = 38;

  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(15, 23, 42);
  doc.text('PROMISSORY NOTE', 105, y, { align: 'center' });
  y += 6;
  doc.setFontSize(8);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(100, 116, 139);
  doc.text(`Loan No.: ${loan.loanNumber}  ·  Date: ${format(new Date(loan.createdAt), 'MMMM d, yyyy')}`, 105, y, { align: 'center' });
  y += 10;

  // Divider
  doc.setDrawColor(37, 99, 235);
  doc.setLineWidth(0.5);
  doc.line(14, y, 196, y);
  y += 8;

  // Body text
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(15, 23, 42);

  const borrowerFullName = `${borrower.firstName} ${borrower.middleName ? borrower.middleName + ' ' : ''}${borrower.lastName}${borrower.suffix ? ', ' + borrower.suffix : ''}`.toUpperCase();
  const borrowerAddress = `${borrower.currentAddress.houseStreet}, ${borrower.currentAddress.barangay}, ${borrower.currentAddress.municipality}, ${borrower.currentAddress.province} ${borrower.currentAddress.zipCode}`;

  const para1 = `FOR VALUE RECEIVED, I, ${borrowerFullName}, of legal age, Filipino, ${borrower.civilStatus}, with address at ${borrowerAddress}, hereinafter referred to as the "BORROWER," promise to pay LOANFLOW PH LENDING INVESTOR CORP., with principal office at ${COMPANY.address}, ${COMPANY.city}, hereinafter referred to as the "LENDER," the sum of:`;

  const lines1 = doc.splitTextToSize(para1, 182);
  doc.text(lines1, 14, y);
  y += lines1.length * 5 + 4;

  // Amount box
  doc.setFillColor(239, 246, 255);
  doc.setDrawColor(191, 219, 254);
  doc.roundedRect(30, y, 150, 18, 3, 3, 'FD');
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(37, 99, 235);
  doc.text(formatCurrency(loan.principalAmount), 105, y + 7, { align: 'center' });
  doc.setFontSize(9);
  doc.setTextColor(100, 116, 139);
  doc.text(`(${numberToWords(loan.principalAmount)})`, 105, y + 14, { align: 'center' });
  y += 24;

  const interestDesc = loan.interestType === 'flat'
    ? `at a FLAT RATE of ${(loan.interestRate * 100).toFixed(2)}% per month`
    : `at a DIMINISHING BALANCE rate of ${(loan.interestRate * 100).toFixed(2)}% per month`;

  const freqMap: Record<string, string> = { monthly: 'monthly', weekly: 'weekly', semimonthly: 'semi-monthly', daily: 'daily' };
  const freq = freqMap[loan.paymentFrequency] || 'monthly';

  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(15, 23, 42);
  const para2 = `together with interest ${interestDesc}, payable in ${loan.termMonths * (loan.paymentFrequency === 'monthly' ? 1 : loan.paymentFrequency === 'semimonthly' ? 2 : loan.paymentFrequency === 'weekly' ? 4 : 30)} equal ${freq} installments of ${formatCurrency(loan.paymentAmount)} each, beginning on ${format(new Date(loan.firstPaymentDate), 'MMMM d, yyyy')}, and on the same date of each subsequent period thereafter, until fully paid.`;
  const lines2 = doc.splitTextToSize(para2, 182);
  doc.text(lines2, 14, y);
  y += lines2.length * 5 + 6;

  // TILA Disclosure
  doc.setFillColor(255, 251, 235);
  doc.setDrawColor(253, 230, 138);
  doc.roundedRect(14, y, 182, 22, 2, 2, 'FD');
  doc.setFontSize(8);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(146, 64, 14);
  doc.text('TRUTH IN LENDING DISCLOSURE (Republic Act No. 3765)', 16, y + 5);
  doc.setFont('helvetica', 'normal');
  doc.text(`Annual Percentage Rate (APR): ${(loan.interestRate * (loan.interestType === 'flat' ? 2 : 1) * 12 * 100).toFixed(2)}%    Total Finance Charge: ${formatCurrency(loan.totalInterest)}    Net Proceeds: ${formatCurrency(loan.netProceeds)}`, 16, y + 10);
  doc.text(`Processing Fee: ${formatCurrency(loan.processingFee)}    Service Charge: ${formatCurrency(loan.serviceCharge)}    Notarial Fee: ${formatCurrency(loan.notarialFee)}    DST: ${formatCurrency(loan.documentaryStampTax)}`, 16, y + 15);
  doc.text(`Total Amount Payable: ${formatCurrency(loan.totalRepayment)}    Maturity Date: ${format(new Date(loan.maturityDate), 'MMMM d, yyyy')}`, 16, y + 20);
  y += 28;

  // Penalty clause
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(15, 23, 42);
  const penaltyText = `In case of default, the BORROWER shall pay a penalty of ${(loan.latePenaltyRate * 100).toFixed(2)}% per day on the unpaid overdue amount. The BORROWER waives presentment, demand, dishonor, and notice of dishonor.`;
  const penaltyLines = doc.splitTextToSize(penaltyText, 182);
  doc.text(penaltyLines, 14, y);
  y += penaltyLines.length * 5 + 8;

  // Amortization schedule
  doc.setFontSize(10);
  doc.setFont('helvetica', 'bold');
  doc.text('PAYMENT SCHEDULE (Annex "A")', 14, y);
  y += 4;

  const schedule = buildAmortizationSchedule(
    loan.principalAmount, loan.interestType, loan.interestRate,
    loan.termMonths, loan.paymentFrequency, new Date(loan.firstPaymentDate)
  );

  const tableRows = schedule.slice(0, 24).map(row => [
    row.period.toString(),
    row.dueDate,
    formatCurrency(row.beginningBalance, 0),
    formatCurrency(row.payment, 0),
    formatCurrency(row.principal, 0),
    formatCurrency(row.interest, 0),
    formatCurrency(row.endingBalance, 0),
  ]);

  autoTable(doc, {
    startY: y,
    head: [['#', 'Due Date', 'Beg. Balance', 'Payment', 'Principal', 'Interest', 'End Balance']],
    body: tableRows,
    styles: { fontSize: 8, cellPadding: 2 },
    headStyles: { fillColor: [15, 23, 42], textColor: 255, fontStyle: 'bold' },
    alternateRowStyles: { fillColor: [248, 250, 252] },
    columnStyles: {
      0: { halign: 'center', cellWidth: 10 },
      2: { halign: 'right', font: 'courier' },
      3: { halign: 'right', font: 'courier', fontStyle: 'bold' },
      4: { halign: 'right', font: 'courier' },
      5: { halign: 'right', font: 'courier' },
      6: { halign: 'right', font: 'courier' },
    },
    margin: { left: 14, right: 14 },
  });

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  y = (doc as any).lastAutoTable.finalY + 12;

  // Signature block
  if (y + 50 > doc.internal.pageSize.getHeight() - 20) {
    doc.addPage();
    addLetterhead(doc);
    y = 38;
  }

  doc.setFontSize(10);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(15, 23, 42);
  doc.text('IN WITNESS WHEREOF, the parties have signed this Promissory Note on the date and place first above written.', 14, y);
  y += 12;

  const sigY = y + 18;
  doc.line(14, sigY, 84, sigY);
  doc.line(96, sigY, 166, sigY);
  doc.setFontSize(9);
  doc.setFont('helvetica', 'bold');
  doc.text(borrowerFullName, 49, sigY + 5, { align: 'center' });
  doc.text('LOANFLOW PH', 131, sigY + 5, { align: 'center' });
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(100, 116, 139);
  doc.text('BORROWER', 49, sigY + 9, { align: 'center' });
  doc.text('Authorized Signatory', 131, sigY + 9, { align: 'center' });

  y = sigY + 20;
  doc.line(14, y + 18, 84, y + 18);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(100, 116, 139);
  doc.setFontSize(9);
  doc.text('CO-MAKER / WITNESS', 49, y + 22, { align: 'center' });

  y += 32;
  doc.setFillColor(248, 250, 252);
  doc.setDrawColor(226, 232, 240);
  doc.roundedRect(14, y, 182, 28, 2, 2, 'FD');
  doc.setFontSize(9);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(15, 23, 42);
  doc.text('NOTARIAL ACKNOWLEDGMENT', 16, y + 6);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(100, 116, 139);
  doc.text(`REPUBLIC OF THE PHILIPPINES  ·  CITY OF MANDALUYONG  ·  S.S.`, 16, y + 12);
  doc.text(`BEFORE ME, a Notary Public for and in the City of Mandaluyong, Philippines, this ___ day of _________, 20___,`, 16, y + 18);
  doc.text(`personally appeared the above-named party/ies with their respective identification documents.`, 16, y + 23);
  doc.text(`Doc. No. ____; Page No. ____; Book No. ____; Series of 20___.`, 16, y + 28);

  addFooter(doc, 1);
  doc.save(`PromissoryNote_${loan.loanNumber}.pdf`);
}

// ─── Official Receipt ─────────────────────────────────────────────────────────

export function generateOfficialReceipt(payment: LoanPayment, borrower: Borrower, loan: Loan) {
  const doc = new jsPDF({ unit: 'mm', format: [148, 210], orientation: 'portrait' }); // A5
  addLetterhead(doc);

  let y = 36;

  doc.setFontSize(13);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(15, 23, 42);
  doc.text('OFFICIAL RECEIPT', 74, y, { align: 'center' });
  y += 5;
  doc.setFontSize(8);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(100, 116, 139);
  doc.text(`OR No.: ${payment.orNumber}`, 74, y, { align: 'center' });
  y += 8;

  doc.setDrawColor(226, 232, 240);
  doc.line(10, y, 138, y);
  y += 6;

  const fields: [string, string][] = [
    ['Date', format(new Date(payment.paymentDate), 'MMMM d, yyyy h:mm aa')],
    ['Borrower', `${borrower.firstName} ${borrower.lastName}`],
    ['Loan No.', loan.loanNumber],
    ['Payment Method', payment.method.replace('_', ' ').toUpperCase()],
    ...(payment.gcashReference ? [['GCash Ref.', payment.gcashReference] as [string, string]] : []),
    ...(payment.mayaReference ? [['Maya Ref.', payment.mayaReference] as [string, string]] : []),
    ...(payment.bankTransactionReference ? [['Bank Ref.', payment.bankTransactionReference] as [string, string]] : []),
    ...(payment.cashCollectorName ? [['Received By', payment.cashCollectorName] as [string, string]] : []),
  ];

  doc.setFontSize(9);
  fields.forEach(([label, value]) => {
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(100, 116, 139);
    doc.text(label, 10, y);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(15, 23, 42);
    doc.text(value, 50, y);
    y += 6;
  });

  y += 2;
  doc.line(10, y, 138, y);
  y += 6;

  // Payment breakdown
  doc.setFontSize(10);
  doc.setFont('helvetica', 'bold');
  doc.text('PAYMENT BREAKDOWN', 10, y);
  y += 6;

  autoTable(doc, {
    startY: y,
    head: [['Description', 'Amount']],
    body: [
      ['Principal Applied', formatCurrency(payment.principalApplied)],
      ['Interest Applied', formatCurrency(payment.interestApplied)],
      ['Penalty Applied', formatCurrency(payment.penaltyApplied)],
      ...(payment.overpayment > 0 ? [['Overpayment', formatCurrency(payment.overpayment)]] : []),
    ],
    foot: [['TOTAL PAYMENT', formatCurrency(payment.amount)]],
    styles: { fontSize: 9, cellPadding: 2.5 },
    headStyles: { fillColor: [15, 23, 42], textColor: 255, fontStyle: 'bold' },
    footStyles: { fillColor: [37, 99, 235], textColor: 255, fontStyle: 'bold', fontSize: 10 },
    columnStyles: { 1: { halign: 'right', font: 'courier' } },
    margin: { left: 10, right: 10 },
  });

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  y = (doc as any).lastAutoTable.finalY + 10;

  doc.setFontSize(8);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(100, 116, 139);
  doc.text('This is your official receipt. Please keep for your records.', 74, y, { align: 'center' });
  y += 5;
  doc.text('For questions, call (02) 8800-1234 or 0917-123-4567', 74, y, { align: 'center' });

  // Signature line
  y += 12;
  doc.line(30, y, 118, y);
  doc.setFontSize(8);
  doc.text('Authorized Signature / Teller', 74, y + 5, { align: 'center' });

  doc.save(`OfficialReceipt_${payment.orNumber}.pdf`);
}

// ─── Loan Agreement ───────────────────────────────────────────────────────────

export function generateLoanAgreement(loan: Loan, borrower: Borrower) {
  const doc = new jsPDF({ unit: 'mm', format: 'a4' });
  addLetterhead(doc);

  let y = 36;

  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(15, 23, 42);
  doc.text('LOAN AGREEMENT AND DISCLOSURE STATEMENT', 105, y, { align: 'center' });
  y += 6;
  doc.setFontSize(8);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(100, 116, 139);
  doc.text(`(Pursuant to Republic Act No. 3765 – Truth in Lending Act)`, 105, y, { align: 'center' });
  y += 4;
  doc.text(`Loan No.: ${loan.loanNumber}  ·  Date: ${format(new Date(loan.createdAt), 'MMMM d, yyyy')}`, 105, y, { align: 'center' });
  y += 10;

  doc.setDrawColor(37, 99, 235);
  doc.line(14, y, 196, y);
  y += 8;

  const borrowerFullName = `${borrower.firstName} ${borrower.middleName ? borrower.middleName + ' ' : ''}${borrower.lastName}`;
  const borrowerAddress = `${borrower.currentAddress.houseStreet}, ${borrower.currentAddress.barangay}, ${borrower.currentAddress.municipality}, ${borrower.currentAddress.province}`;

  doc.setFontSize(9);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(15, 23, 42);

  const sections = [
    { title: '1. PARTIES', content: `This Loan Agreement is entered into by and between LOANFLOW PH LENDING INVESTOR CORP. (hereinafter "LENDER"), a lending investor corporation duly organized and existing under the laws of the Republic of the Philippines, with principal office at ${COMPANY.address}, ${COMPANY.city}; and ${borrowerFullName.toUpperCase()}, of legal age, Filipino, ${borrower.civilStatus}, residing at ${borrowerAddress} (hereinafter "BORROWER").` },
    { title: '2. LOAN AMOUNT', content: `The LENDER agrees to lend the BORROWER the principal amount of ${formatCurrency(loan.principalAmount)} (${numberToWords(loan.principalAmount)}), subject to the terms and conditions herein.` },
    { title: '3. INTEREST RATE', content: `The loan shall bear interest at the rate of ${(loan.interestRate * 100).toFixed(2)}% per month, computed on a ${loan.interestType === 'flat' ? 'FLAT RATE' : 'DIMINISHING BALANCE'} basis. The Annual Percentage Rate (APR) disclosed in accordance with RA 3765 is ${(loan.interestRate * (loan.interestType === 'flat' ? 2 : 1) * 12 * 100).toFixed(2)}% per annum.` },
    { title: '4. REPAYMENT SCHEDULE', content: `The loan shall be repaid in ${loan.termMonths} months with a ${loan.paymentFrequency} payment of ${formatCurrency(loan.paymentAmount)}. The first payment is due on ${format(new Date(loan.firstPaymentDate), 'MMMM d, yyyy')}, and the maturity date is ${format(new Date(loan.maturityDate), 'MMMM d, yyyy')}. Total amount repayable: ${formatCurrency(loan.totalRepayment)}.` },
    { title: '5. FEES AND CHARGES', content: `Processing Fee: ${formatCurrency(loan.processingFee)}; Service Charge: ${formatCurrency(loan.serviceCharge)}; Notarial Fee: ${formatCurrency(loan.notarialFee)}; Documentary Stamp Tax: ${formatCurrency(loan.documentaryStampTax)}. Net proceeds to be received by BORROWER: ${formatCurrency(loan.netProceeds)}.` },
    { title: '6. LATE PAYMENT PENALTY', content: `In the event of default or delayed payment, a penalty of ${(loan.latePenaltyRate * 100).toFixed(2)}% per day shall be charged on the unpaid overdue amount until fully paid.` },
    { title: '7. PREPAYMENT', content: `The BORROWER may prepay the outstanding balance at any time prior to maturity. For flat rate loans, a rebate of unearned interest (Rule of 78) shall be applied. The BORROWER must notify the LENDER at least 5 business days prior to the intended prepayment date.` },
    { title: '8. GOVERNING LAW', content: `This Agreement shall be governed by the laws of the Republic of the Philippines. Any dispute arising from this Agreement shall be settled by the appropriate courts of Mandaluyong City, Philippines.` },
  ];

  sections.forEach(section => {
    if (y > 250) {
      doc.addPage();
      addLetterhead(doc);
      y = 38;
    }
    doc.setFont('helvetica', 'bold');
    doc.text(section.title, 14, y);
    y += 5;
    doc.setFont('helvetica', 'normal');
    const lines = doc.splitTextToSize(section.content, 182);
    doc.text(lines, 14, y);
    y += lines.length * 4.5 + 5;
  });

  if (y + 50 > doc.internal.pageSize.getHeight() - 20) {
    doc.addPage();
    addLetterhead(doc);
    y = 38;
  }

  y += 4;
  doc.setFont('helvetica', 'bold');
  doc.text('IN WITNESS WHEREOF, the parties have signed this Loan Agreement.', 14, y);
  y += 14;

  const sigY = y + 18;
  doc.line(14, sigY, 84, sigY);
  doc.line(96, sigY, 166, sigY);
  doc.setFontSize(9);
  doc.setFont('helvetica', 'bold');
  doc.text(borrowerFullName.toUpperCase(), 49, sigY + 5, { align: 'center' });
  doc.text('LOANFLOW PH', 131, sigY + 5, { align: 'center' });
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(100, 116, 139);
  doc.text('BORROWER / DATE: __________', 49, sigY + 9, { align: 'center' });
  doc.text('Authorized Signatory / DATE: __________', 131, sigY + 9, { align: 'center' });

  addFooter(doc, 1);
  doc.save(`LoanAgreement_${loan.loanNumber}.pdf`);
}
