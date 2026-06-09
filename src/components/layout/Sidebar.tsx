import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, FilePlus, CreditCard, Wallet, User, Bell,
  Users, FileText, DollarSign, AlertTriangle, BarChart3, MessageSquare,
  Settings, Shield, Building2, LogOut, ChevronLeft, ChevronRight
} from 'lucide-react';
import { useAuthStore } from '../../stores/authStore';
import { useUIStore } from '../../stores/uiStore';
import { CreditRatingBadge } from '../ui';
import { mockBorrowers } from '../../data/mockData';

interface NavItem {
  to: string;
  label: string;
  icon: React.ElementType;
  badge?: number | string;
  section?: string;
}

const borrowerNav: NavItem[] = [
  { to: '/portal/dashboard',      label: 'Dashboard',        icon: LayoutDashboard, section: 'Main' },
  { to: '/portal/apply',          label: 'Apply for Loan',   icon: FilePlus },
  { to: '/portal/loans',          label: 'My Loans',         icon: CreditCard },
  { to: '/portal/payments',       label: 'Payments',         icon: Wallet },
  { to: '/portal/profile',        label: 'My Profile',       icon: User, section: 'Account' },
  { to: '/portal/notifications',  label: 'Notifications',    icon: Bell, badge: 2 },
];

const adminNav: NavItem[] = [
  { to: '/admin/overview',        label: 'Dashboard',        icon: LayoutDashboard, section: 'Overview' },
  { to: '/admin/borrowers',       label: 'Borrowers',        icon: Users, section: 'Lending' },
  { to: '/admin/loans',           label: 'Loan Management',  icon: CreditCard },
  { to: '/admin/payments',        label: 'Payments',         icon: DollarSign },
  { to: '/admin/collections',     label: 'Collections',      icon: AlertTriangle, badge: '47' },
  { to: '/admin/reports',         label: 'Reports',          icon: BarChart3, section: 'Reports' },
  { to: '/admin/sms',             label: 'SMS Logs',         icon: MessageSquare },
  { to: '/admin/settings',        label: 'Settings',         icon: Settings, section: 'Config' },
  { to: '/admin/users',           label: 'User Management',  icon: Shield },
  { to: '/admin/branches',        label: 'Branches',         icon: Building2 },
];

export default function Sidebar() {
  const { user, logout } = useAuthStore();
  const { sidebarOpen, toggleSidebar } = useUIStore();
  const navigate = useNavigate();

  const isBorrower = user?.role === 'borrower';
  const navItems = isBorrower ? borrowerNav : adminNav;

  // Find borrower profile for credit rating
  const borrowerProfile = isBorrower
    ? mockBorrowers.find(b => b.userId === user.id) || mockBorrowers[0]
    : null;

  const handleLogout = () => { logout(); navigate('/'); };

  return (
    <>
      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/30 z-30 lg:hidden" onClick={toggleSidebar} />
      )}

      <aside className={`
        fixed top-16 left-0 bottom-0 z-30 flex flex-col
        bg-white dark:bg-primary-900
        border-r border-primary-100 dark:border-primary-800
        transition-all duration-200
        ${sidebarOpen ? 'w-56' : 'w-14'}
        lg:relative lg:top-0
      `}>
        {/* Toggle button */}
        <button
          onClick={toggleSidebar}
          className="absolute -right-3 top-6 w-6 h-6 flex items-center justify-center rounded-full bg-white dark:bg-primary-800 border border-primary-200 dark:border-primary-600 text-primary-400 hover:text-primary-600 shadow-sm z-10"
        >
          {sidebarOpen ? <ChevronLeft className="w-3 h-3" /> : <ChevronRight className="w-3 h-3" />}
        </button>

        {/* User info */}
        <div className={`px-3 py-4 border-b border-primary-100 dark:border-primary-800 ${!sidebarOpen && 'items-center'}`}>
          {sidebarOpen ? (
            <div>
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 rounded-full bg-secondary-600 flex items-center justify-center text-white text-xs font-bold shrink-0">
                  {user?.firstName?.[0]}{user?.lastName?.[0]}
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-primary-900 dark:text-primary-100 truncate">
                    {user?.firstName} {user?.lastName}
                  </div>
                  <div className="text-xs text-primary-400 capitalize">
                    {user?.role?.replace(/_/g, ' ')}
                  </div>
                </div>
              </div>
              {borrowerProfile && (
                <div className="flex items-center gap-2">
                  <CreditRatingBadge rating={borrowerProfile.creditRating} showLabel size="sm" />
                </div>
              )}
            </div>
          ) : (
            <div className="flex justify-center">
              <div className="w-8 h-8 rounded-full bg-secondary-600 flex items-center justify-center text-white text-xs font-bold">
                {user?.firstName?.[0]}{user?.lastName?.[0]}
              </div>
            </div>
          )}
        </div>

        {/* Nav items */}
        <nav className="flex-1 overflow-y-auto py-3 px-2">
          {navItems.map((item, idx) => {
            const Icon = item.icon;
            const showSection = item.section && (idx === 0 || navItems[idx - 1].section !== item.section);

            return (
              <React.Fragment key={item.to}>
                {showSection && sidebarOpen && (
                  <div className="px-2 py-1 mt-3 mb-1 text-xs font-semibold text-primary-400 dark:text-primary-500 uppercase tracking-wider">
                    {item.section}
                  </div>
                )}
                <NavLink
                  to={item.to}
                  className={({ isActive }) =>
                    `sidebar-link mb-0.5 ${isActive ? 'active' : ''} ${!sidebarOpen ? 'justify-center px-2' : ''}`
                  }
                  title={!sidebarOpen ? item.label : undefined}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  {sidebarOpen && (
                    <>
                      <span className="flex-1 truncate">{item.label}</span>
                      {item.badge !== undefined && (
                        <span className="badge badge-danger text-xs py-0 px-1.5">{item.badge}</span>
                      )}
                    </>
                  )}
                </NavLink>
              </React.Fragment>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="px-2 py-3 border-t border-primary-100 dark:border-primary-800">
          <button
            onClick={handleLogout}
            className={`sidebar-link w-full text-danger-600 dark:text-danger-400 hover:bg-danger-50 dark:hover:bg-danger-900/20 hover:text-danger-700 ${!sidebarOpen ? 'justify-center px-2' : ''}`}
            title={!sidebarOpen ? 'Sign Out' : undefined}
          >
            <LogOut className="w-4 h-4 shrink-0" />
            {sidebarOpen && <span>Sign Out</span>}
          </button>
        </div>
      </aside>
    </>
  );
}
