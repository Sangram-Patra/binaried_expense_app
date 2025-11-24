"use client";

import type { ReactNode } from "react";
import { useEffect } from "react";
import { useAuthStore } from "./authStore";

export function AuthProvider({ children }: { children: ReactNode }) {
  const token = useAuthStore((s) => s.token);
  const setLoading = useAuthStore((s) => s.setLoading);

  useEffect(() => {
    // initial hydration done
    setLoading(false);
  }, [setLoading, token]);

  return <>{children}</>;
}


