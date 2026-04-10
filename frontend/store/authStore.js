import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useAuthStore = create(
  persist(
    (set, get) => ({
      token: null,
      user: null,
      setAuth: ({ token, user }) => {
        if (typeof window !== 'undefined' && token) {
          localStorage.setItem('dc_token', token);
        }
        set({ token, user });
      },
      logout: () => {
        if (typeof window !== 'undefined') localStorage.removeItem('dc_token');
        set({ token: null, user: null });
      },
      isAuthenticated: () => !!get().token,
    }),
    { name: 'dc-auth' }
  )
);
