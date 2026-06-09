import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Moon, Sun, Menu, X, Bell, LogOut, User, ChevronDown } from 'lucide-react';
import { useAuthStore } from '../../stores/authStore';
import { useUIStore } from '../../stores/uiStore';
import { useNotifications } from '../../hooks/useQueries';

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, isAuthenticated, logout } = useAuthStore();
  const { darkMode, toggleDarkMode } = useUIStore();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const { data: notifications = [] } = useNotifications(user?.id);
  const unreadCount = notifications.filter(n => !n.isRead).length;

  const publicLinks = [
    { to: '/', label: 'Home' },
    { to: '/loans', label: 'Loan Products' },
    { to: '/calculator', label: 'Calculator' },
    { to: '/about', label: 'About' },
    { to: '/contact', label: 'Contact' },
  ];

  const isPublicPage = !location.pathname.startsWith('/portal') && !location.pathname.startsWith('/admin');

  const handleLogout = () => {
    logout();
    navigate('/');
    setUserMenuOpen(false);
  };

  const getDashboardLink = () => {
    if (!user) return '/login';
    if (user.role === 'borrower') return '/portal/dashboard';
    return '/admin/overview';
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 h-16 bg-white dark:bg-primary-900 border-b border-primary-100 dark:border-primary-800">
      <div className="h-full max-w-screen-2xl mx-auto px-4 flex items-center gap-4">
        {/* Logo */}
        <Link to="/" className="font-display text-xl font-bold text-secondary-600 shrink-0 mr-2">
          Loan<span className="text-accent-500">Flow</span> PH
        </Link>

        {/* Public nav links */}
        {isPublicPage && (
          <div className="hidden md:flex items-center gap-1">
            {publicLinks.map(link => (
              <Link
                key={link.to}
                to={link.to}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                  location.pathname === link.to
                    ? 'bg-secondary-50 dark:bg-secondary-900/40 text-secondary-700 dark:text-secondary-400'
                    : 'text-primary-500 dark:text-primary-400 hover:bg-primary-50 dark:hover:bg-primary-800 hover:text-primary-900 dark:hover:text-primary-100'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>
        )}

        {!isPublicPage && (
          <div className="text-sm text-primary-400 dark:text-primary-500">
            {user?.role === 'borrower' ? 'Borrower Portal' : 'Back-Office System'}
          </div>
        )}

        {/* Spacer */}
        <div className="flex-1" />

        {/* Right actions */}
        <div className="flex items-center gap-2">
          {/* Dark mode toggle */}
          <button
            onClick={toggleDarkMode}
            className="w-9 h-9 flex items-center justify-center rounded-lg border border-primary-200 dark:border-primary-700 text-primary-500 dark:text-primary-400 hover:bg-primary-50 dark:hover:bg-primary-800 transition-colors"
            title={darkMode ? 'Light Mode' : 'Dark Mode'}
          >
            {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          {isAuthenticated ? (
            <>
              {/* Notifications */}
              <Link
                to={user?.role === 'borrower' ? '/portal/notifications' : '/admin/overview'}
                className="relative w-9 h-9 flex items-center justify-center rounded-lg border border-primary-200 dark:border-primary-700 text-primary-500 dark:text-primary-400 hover:bg-primary-50 dark:hover:bg-primary-800 transition-colors"
              >
                <Bell className="w-4 h-4" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 flex items-center justify-center bg-danger-500 text-white text-xs rounded-full font-bold">
                    {unreadCount > 9 ? '9+' : unreadCount}
                  </span>
                )}
              </Link>

              {/* User menu */}
              <div className="relative">
                <button
                  onClick={() => setUserMenuOpen(v => !v)}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-primary-200 dark:border-primary-700 hover:bg-primary-50 dark:hover:bg-primary-800 transition-colors"
                >
                  <div className="w-6 h-6 rounded-full bg-secondary-600 flex items-center justify-center text-white text-xs font-bold">
                    {user?.firstName?.[0]}{user?.lastName?.[0]}
                  </div>
                  <span className="text-sm font-medium text-primary-700 dark:text-primary-300 hidden sm:block">
                    {user?.firstName}
                  </span>
                  <ChevronDown className="w-3 h-3 text-primary-400" />
                </button>

                {userMenuOpen && (
                  <div className="absolute right-0 top-full mt-2 w-52 bg-white dark:bg-primary-800 rounded-xl border border-primary-200 dark:border-primary-700 shadow-modal py-1 z-50">
                    <div className="px-4 py-2 border-b border-primary-100 dark:border-primary-700">
                      <div className="text-sm font-semibold text-primary-900 dark:text-primary-100">{user?.firstName} {user?.lastName}</div>
                      <div className="text-xs text-primary-400 capitalize">{user?.role?.replace('_', ' ')}</div>
                    </div>
                    <Link
                      to={getDashboardLink()}
                      className="flex items-center gap-2 px-4 py-2 text-sm text-primary-700 dark:text-primary-300 hover:bg-primary-50 dark:hover:bg-primary-700"
                      onClick={() => setUserMenuOpen(false)}
                    >
                      <User className="w-4 h-4" /> Dashboard
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center gap-2 px-4 py-2 text-sm text-danger-600 dark:text-danger-400 hover:bg-danger-50 dark:hover:bg-danger-900/20"
                    >
                      <LogOut className="w-4 h-4" /> Sign Out
                    </button>
                  </div>
                )}
              </div>
            </>
          ) : (
            <div className="hidden sm:flex items-center gap-2">
              <Link to="/login" className="btn btn-outline btn-sm">Log In</Link>
              <Link to="/register" className="btn btn-primary btn-sm">Apply Now</Link>
            </div>
          )}

          {/* Mobile menu toggle */}
          <button
            className="md:hidden w-9 h-9 flex items-center justify-center rounded-lg border border-primary-200 dark:border-primary-700"
            onClick={() => setMobileOpen(v => !v)}
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden absolute top-16 left-0 right-0 bg-white dark:bg-primary-900 border-b border-primary-100 dark:border-primary-800 shadow-lg z-40">
          <div className="px-4 py-3 flex flex-col gap-1">
            {isPublicPage && publicLinks.map(link => (
              <Link
                key={link.to}
                to={link.to}
                className="px-3 py-2 rounded-lg text-sm font-medium text-primary-600 dark:text-primary-300 hover:bg-primary-50 dark:hover:bg-primary-800"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            {!isAuthenticated && (
              <div className="flex gap-2 mt-2 pt-2 border-t border-primary-100 dark:border-primary-700">
                <Link to="/login" className="btn btn-outline btn-sm flex-1" onClick={() => setMobileOpen(false)}>Log In</Link>
                <Link to="/register" className="btn btn-primary btn-sm flex-1" onClick={() => setMobileOpen(false)}>Apply Now</Link>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Backdrop for user menu */}
      {userMenuOpen && <div className="fixed inset-0 z-40" onClick={() => setUserMenuOpen(false)} />}
    </nav>
  );
}
