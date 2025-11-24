"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { AuthUser } from "../types/auth";

interface AuthState {
  user: AuthUser | null;
  token: string | null;
  loading: boolean;
  setAuth: (payload: { user: AuthUser; token: string }) => void;
  setUser: (user: AuthUser) => void;
  clearAuth: () => void;
  setLoading: (loading: boolean) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      loading: false,
      setAuth: ({ user, token }) => set({ user, token }),
      setUser: (user) => set({ user }),
      clearAuth: () => set({ user: null, token: null }),
      setLoading: (loading) => set({ loading }),
      logout: () => {
        set({ user: null, token: null });
        if (typeof window !== "undefined") {
          window.location.href = "/auth/login";
        }
      }
    }),
    {
      name: "expense-auth",
      partialize: (state) => ({ user: state.user, token: state.token })
    }
  )
);


