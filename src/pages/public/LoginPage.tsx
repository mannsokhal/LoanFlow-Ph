import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { Eye, EyeOff, Lock, User } from 'lucide-react';
import { useAuthStore } from '../../stores/authStore';
import { Alert } from '../../components/ui';

interface FormData { credential: string; password: string; rememberMe: boolean; }

export default function LoginPage() {
  const { login } = useAuthStore();
  const navigate = useNavigate();
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { register, handleSubmit, setValue } = useForm<FormData>({
    defaultValues: { credential: '', password: '', rememberMe: false },
  });

  const onSubmit = async (data: FormData) => {
    setLoading(true); setError('');
    const result = await login(data.credential, data.password);
    setLoading(false);
    if (result.success) {
      const { user } = useAuthStore.getState();
      navigate(user?.role === 'borrower' ? '/portal/dashboard' : '/admin/overview');
    } else {
      setError(result.error || 'Invalid credentials');
    }
  };

  const quickLogin = (role: 'borrower' | 'admin') => {
    if (role === 'borrower') {
      setValue('credential', 'maria.santos@email.com');
      setValue('password', 'password123');
    } else {
      setValue('credential', 'admin');
      setValue('password', 'admin123');
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-sm">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="font-display text-3xl font-bold text-secondary-600 mb-1">LoanFlow PH</div>
          <p className="text-sm text-primary-400">Sign in to your account</p>
        </div>

        {/* Demo quick logins */}
        <div className="mb-6 p-4 bg-secondary-50 dark:bg-secondary-900/20 rounded-xl border border-secondary-200 dark:border-secondary-800">
          <p className="text-xs font-semibold text-secondary-600 dark:text-secondary-400 mb-3">🚀 Quick Demo Login</p>
          <div className="flex gap-2">
            <button onClick={() => quickLogin('borrower')} className="btn btn-outline btn-sm flex-1 text-xs">Borrower Demo</button>
            <button onClick={() => quickLogin('admin')} className="btn btn-primary btn-sm flex-1 text-xs">Admin Demo</button>
          </div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="card p-6 space-y-4">
          {error && <Alert type="danger" message={error} />}

          <div>
            <label className="form-label">Email or Mobile Number</label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-primary-400" />
              <input
                {...register('credential')}
                placeholder="email@example.com or 09xxxxxxxxx"
                className="form-input pl-9"
                autoComplete="username"
              />
            </div>
          </div>

          <div>
            <label className="form-label">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-primary-400" />
              <input
                {...register('password')}
                type={showPw ? 'text' : 'password'}
                placeholder="••••••••"
                className="form-input pl-9 pr-9"
                autoComplete="current-password"
              />
              <button type="button" onClick={() => setShowPw(v => !v)} className="absolute right-3 top-1/2 -translate-y-1/2 text-primary-400 hover:text-primary-600">
                {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" {...register('rememberMe')} className="w-4 h-4 rounded border-primary-300" />
              <span className="text-sm text-primary-500">Remember me</span>
            </label>
            <Link to="/forgot-password" className="text-sm text-secondary-600 hover:underline">Forgot password?</Link>
          </div>

          <button type="submit" disabled={loading} className="btn btn-primary btn-md w-full">
            {loading ? 'Signing in…' : 'Sign In'}
          </button>
        </form>

        <p className="text-center mt-5 text-sm text-primary-500">
          Don't have an account?{' '}
          <Link to="/register" className="text-secondary-600 font-semibold hover:underline">Apply Now</Link>
        </p>
      </div>
    </div>
  );
}
