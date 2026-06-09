# LoanFlow PH — Lending Management System

A production-ready, full-featured lending business web application built for the Philippine market.

## 🚀 Tech Stack

- **React 18** + **TypeScript** + **Vite**
- **Tailwind CSS** with custom LoanFlow design tokens
- **React Router v6** with protected routes and role guards
- **TanStack React Query v5** for server state
- **Zustand** for client state (auth, UI, dark mode)
- **React Hook Form** + **Zod** for form validation
- **Recharts** for dashboards and charts
- **jsPDF** + **jspdf-autotable** for PDF generation
- **Lucide Icons**

## 📁 Project Structure

```
src/
├── types/          # All TypeScript interfaces and enums
├── data/           # Mock data (Filipino names, PH addresses, PHP amounts)
├── stores/         # Zustand stores (authStore, uiStore)
├── hooks/          # React Query hooks for all domains
├── utils/          # Loan calculations, PDF generator, helpers
├── routes/         # AppRoutes with role-based guards
├── components/
│   ├── ui/         # Reusable: Badge, KpiCard, Modal, Tabs, etc.
│   ├── layout/     # Navbar, Sidebar
│   ├── forms/      # LoanCalculator, PaymentModal
│   └── charts/     # AmortizationTable
└── pages/
    ├── public/     # Home, Loans, Calculator, About, Contact, Login, Register
    ├── borrower/   # Dashboard, Apply, MyLoans, Payments, Profile, Notifications
    └── admin/      # Overview, Borrowers, Loans, Payments, Collections,
                    # Reports, SMS, Settings, Users, Branches
```

## 🇵🇭 Philippine-Specific Features

- **Address fields**: Barangay, Municipality, Province, Region, ZIP Code
- **Government IDs**: SSS, GSIS, PhilHealth, Pag-IBIG, TIN, PhilSys, UMID, Passport, Driver's License, Voter's ID
- **Employment types**: Employed (private/govt), Self-employed, OFW, Freelancer, Pensioner, Informal
- **Payment methods**: GCash (with QR/reference), Maya, Bank Transfer (BDO, BPI, Metrobank, etc.), Cash OTC
- **SMS integration**: Semaphore/Infobip/Globe Labs/Twilio with Tagalog/English templates
- **Currency**: Philippine Peso (₱ / PHP) throughout
- **Compliance**: Truth-in-Lending Act (RA 3765), Data Privacy Act (RA 10173), E-Commerce Act (RA 8792)

## 👥 User Roles

| Role            | Access |
|----------------|--------|
| **Borrower**        | Apply for loans, view accounts, make payments, notifications |
| **Loan Officer**    | Create/manage loans, record payments |
| **Collector**       | Collections module, add collection notes |
| **Branch Manager**  | Full branch access, reports, SMS blast |
| **Administrator**   | All access including settings and user management |
| **Superadmin**      | Everything + system configuration |

## 🏦 Loan Features

- **Interest types**: Flat Rate, Diminishing Balance (Reducing Balance)
- **Payment frequencies**: Daily, Weekly, Semi-monthly, Monthly
- **Amortization schedule** with full breakdown per period
- **Credit rating system**: A (Excellent) → E (Poor/Blacklisted)
- **Delinquency aging**: Current → 1–30 → 31–60 → 61–90 → 90+ days
- **Early settlement** with Rule of 78 rebate calculation
- **Loan restructuring** support
- **Printable legal documents**: Promissory Note, Loan Agreement, Official Receipt

## 📄 PDF Documents (via jsPDF)

1. **Promissory Note** — with amortization schedule, TILA disclosure, notarial block
2. **Loan Agreement** — RA 3765 compliant disclosure statement
3. **Official Receipt** — with payment breakdown, OR number

## 🔐 Authentication

Demo credentials for testing:

| Role | Credential | Password |
|------|-----------|---------|
| Borrower | maria.santos@email.com | password123 |
| Admin | admin | admin123 |

Or use the **Quick Demo Login** buttons on the login page.

## ⚙️ Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

Open [http://localhost:5173](http://localhost:5173)

## 🌐 Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel --prod
```

### Netlify
```bash
npm run build
# Upload dist/ folder to Netlify, or:
netlify deploy --prod --dir=dist
```

### Docker
```dockerfile
FROM node:20-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
```

**nginx.conf** (for SPA routing):
```nginx
server {
  listen 80;
  root /usr/share/nginx/html;
  index index.html;
  location / {
    try_files $uri $uri/ /index.html;
  }
}
```

## 🔧 Customization

### Changing Colors
Edit `tailwind.config.js` — update the color tokens under `theme.extend.colors`.

### Adding a Loan Product
Add to `src/data/mockData.ts` in `mockLoanProducts` array with full `LoanProduct` type.

### Connecting a Real Backend
1. Replace mock functions in `src/hooks/useQueries.ts` with real API calls
2. Set up Axios in `src/services/api.ts` with JWT interceptors
3. Update `src/stores/authStore.ts` login function to hit your auth endpoint

### SMS Provider Setup
Configure in Settings → SMS Provider. Supported: Semaphore, Infobip, Globe Labs, Twilio.

## 📊 Key Calculations

**Flat Rate:**
```
Total Interest = Principal × Rate × Term
Monthly Payment = (Principal + Total Interest) / Periods
```

**Diminishing Balance:**
```
Payment = P × [r(1+r)^n] / [(1+r)^n - 1]
where r = periodic rate, n = number of periods
```

## 📜 License

MIT License — Free to use and modify for commercial lending businesses.

---

Built with ❤️ for Filipino lending businesses.
