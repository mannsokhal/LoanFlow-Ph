import React, { Suspense } from 'react';
import { Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { useAuthStore } from '../stores/authStore';
import type { UserRole } from '../types';
import { Spinner } from '../components/ui';
import Navbar from '../components/layout/Navbar';
import Sidebar from '../components/layout/Sidebar';

// Lazy pages
const HomePage         = React.lazy(() => import('../pages/public/HomePage'));
const LoanProductsPage = React.lazy(() => import('../pages/public/LoanProductsPage'));
const CalculatorPage   = React.lazy(() => import('../pages/public/CalculatorPage'));
const AboutPage        = React.lazy(() => import('../pages/public/AboutPage'));
const ContactPage      = React.lazy(() => import('../pages/public/ContactPage'));
const LoginPage        = React.lazy(() => import('../pages/public/LoginPage'));
const RegisterPage     = React.lazy(() => import('../pages/public/RegisterPage'));

// Borrower portal
const BorrowerDashboard   = React.lazy(() => import('../pages/borrower/BorrowerDashboard'));
const LoanApplicationPage = React.lazy(() => import('../pages/borrower/LoanApplicationPage'));
const MyLoansPage         = React.lazy(() => import('../pages/borrower/MyLoansPage'));
const PaymentsPage        = React.lazy(() => import('../pages/borrower/PaymentsPage'));
const ProfilePage         = React.lazy(() => import('../pages/borrower/ProfilePage'));
const NotificationsPage   = React.lazy(() => import('../pages/borrower/NotificationsPage'));

// Admin
const AdminOverview    = React.lazy(() => import('../pages/admin/AdminOverview'));
const BorrowersPage    = React.lazy(() => import('../pages/admin/BorrowersPage'));
const LoansAdminPage   = React.lazy(() => import('../pages/admin/LoansAdminPage'));
const PaymentsAdminPage= React.lazy(() => import('../pages/admin/PaymentsAdminPage'));
const CollectionsPage  = React.lazy(() => import('../pages/admin/CollectionsPage'));
const ReportsPage      = React.lazy(() => import('../pages/admin/ReportsPage'));
const SmsLogsPage      = React.lazy(() => import('../pages/admin/SmsLogsPage'));
const SettingsPage     = React.lazy(() => import('../pages/admin/SettingsPage'));
const UsersPage        = React.lazy(() => import('../pages/admin/UsersPage'));
const BranchesPage     = React.lazy(() => import('../pages/admin/BranchesPage'));

function LoadingFallback() {
  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="flex flex-col items-center gap-3">
        <Spinner size="lg" />
        <span className="text-sm text-primary-400">Loading…</span>
      </div>
    </div>
  );
}

// ─── Public layout ────────────────────────────────────────────────────────────
function PublicLayout() {
  return (
    <div className="min-h-screen bg-primary-50 dark:bg-primary-900">
      <Navbar />
      <div className="pt-16">
        <Suspense fallback={<LoadingFallback />}>
          <Outlet />
        </Suspense>
      </div>
    </div>
  );
}

// ─── Portal layout (borrower + admin) ────────────────────────────────────────
function PortalLayout() {
  return (
    <div className="min-h-screen bg-primary-50 dark:bg-primary-900">
      <Navbar />
      <div className="pt-16 flex">
        <Sidebar />
        <main className="flex-1 min-w-0 overflow-auto">
          <Suspense fallback={<LoadingFallback />}>
            <Outlet />
          </Suspense>
        </main>
      </div>
    </div>
  );
}

// ─── Route guards ─────────────────────────────────────────────────────────────
function RequireAuth({ allowedRoles }: { allowedRoles?: UserRole[] }) {
  const { isAuthenticated, user } = useAuthStore();
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (allowedRoles && user && !allowedRoles.includes(user.role)) {
    return <Navigate to={user.role === 'borrower' ? '/portal/dashboard' : '/admin/overview'} replace />;
  }
  return <Outlet />;
}

function RedirectIfAuth() {
  const { isAuthenticated, user } = useAuthStore();
  if (!isAuthenticated) return <Outlet />;
  return <Navigate to={user?.role === 'borrower' ? '/portal/dashboard' : '/admin/overview'} replace />;
}

const ADMIN_ROLES: UserRole[] = ['admin', 'superadmin', 'branch_manager', 'loan_officer', 'collector'];

export default function AppRoutes() {
  return (
    <Routes>
      {/* Public */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/loans" element={<LoanProductsPage />} />
        <Route path="/calculator" element={<CalculatorPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route element={<RedirectIfAuth />}>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
        </Route>
      </Route>

      {/* Borrower portal */}
      <Route element={<RequireAuth allowedRoles={['borrower']} />}>
        <Route element={<PortalLayout />}>
          <Route path="/portal/dashboard"     element={<BorrowerDashboard />} />
          <Route path="/portal/apply"         element={<LoanApplicationPage />} />
          <Route path="/portal/loans"         element={<MyLoansPage />} />
          <Route path="/portal/payments"      element={<PaymentsPage />} />
          <Route path="/portal/profile"       element={<ProfilePage />} />
          <Route path="/portal/notifications" element={<NotificationsPage />} />
          <Route path="/portal" element={<Navigate to="/portal/dashboard" replace />} />
        </Route>
      </Route>

      {/* Admin / back-office */}
      <Route element={<RequireAuth allowedRoles={ADMIN_ROLES} />}>
        <Route element={<PortalLayout />}>
          <Route path="/admin/overview"    element={<AdminOverview />} />
          <Route path="/admin/borrowers"   element={<BorrowersPage />} />
          <Route path="/admin/loans"       element={<LoansAdminPage />} />
          <Route path="/admin/payments"    element={<PaymentsAdminPage />} />
          <Route path="/admin/collections" element={<CollectionsPage />} />
          <Route path="/admin/reports"     element={<ReportsPage />} />
          <Route path="/admin/sms"         element={<SmsLogsPage />} />
          <Route path="/admin/settings"    element={<SettingsPage />} />
          <Route path="/admin/users"       element={<UsersPage />} />
          <Route path="/admin/branches"    element={<BranchesPage />} />
          <Route path="/admin" element={<Navigate to="/admin/overview" replace />} />
        </Route>
      </Route>

      {/* Catch-all */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
