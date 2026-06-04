import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

interface User {
  id: string;
  name: string;
  email: string;
  role: 'user' | 'admin';
}

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isAdmin: boolean;
  login: (email: string, name?: string) => Promise<boolean>;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      isAdmin: false,
      login: async (email, name = 'Valued Customer') => {
        // Simple mock authentication logic
        // If email contains 'admin', log in as admin
        const isAdminUser = email.toLowerCase() === 'admin@kingstore.com' || email.toLowerCase().includes('admin');
        const loggedUser: User = {
          id: isAdminUser ? 'admin-1' : 'user_' + Math.random().toString(36).substr(2, 9),
          name: isAdminUser ? 'Administrator' : name,
          email,
          role: isAdminUser ? 'admin' : 'user'
        };

        set({
          user: loggedUser,
          isAuthenticated: true,
          isAdmin: isAdminUser
        });
        return true;
      },
      logout: () => {
        set({
          user: null,
          isAuthenticated: false,
          isAdmin: false
        });
      }
    }),
    {
      name: 'king-store-auth',
      storage: createJSONStorage(() => localStorage)
    }
  )
);
