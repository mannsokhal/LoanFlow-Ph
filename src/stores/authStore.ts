import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User, UserRole } from '../types';
import { mockUsers } from '../data/mockData';

interface AuthStore {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  login: (credential: string, password: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  hasRole: (roles: UserRole[]) => boolean;
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      isAuthenticated: false,

      login: async (credential: string, _password: string) => {
        // Mock authentication
        await new Promise(r => setTimeout(r, 600));

        // Find user by email or mobile
        const user = mockUsers.find(
          u => u.email === credential || u.mobile === credential ||
               credential === 'admin' || credential === 'borrower'
        );

        if (credential === 'admin') {
          const adminUser = mockUsers.find(u => u.role === 'branch_manager');
          if (adminUser) {
            set({ user: adminUser, token: 'mock-jwt-admin-token', isAuthenticated: true });
            return { success: true };
          }
        }

        if (credential === 'borrower' || credential === 'maria.santos@email.com') {
          const borrowerUser = mockUsers.find(u => u.role === 'borrower');
          if (borrowerUser) {
            set({ user: borrowerUser, token: 'mock-jwt-borrower-token', isAuthenticated: true });
            return { success: true };
          }
        }

        if (user) {
          set({ user, token: `mock-jwt-${user.id}`, isAuthenticated: true });
          return { success: true };
        }

        return { success: false, error: 'Invalid credentials. Please try again.' };
      },

      logout: () => {
        set({ user: null, token: null, isAuthenticated: false });
      },

      hasRole: (roles: UserRole[]) => {
        const { user } = get();
        if (!user) return false;
        return roles.includes(user.role);
      },
    }),
    {
      name: 'loanflow-auth',
      partialize: (state) => ({ user: state.user, token: state.token, isAuthenticated: state.isAuthenticated }),
    }
  )
);
