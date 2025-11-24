"use client";

import type { ReactNode } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useEffect } from "react";
import { useAuthStore } from "../../store/authStore";

export function ProtectedClient({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const token = useAuthStore((s) => s.token);
  const loading = useAuthStore((s) => s.loading);

  useEffect(() => {
    if (!loading && !token) {
      router.replace(`/auth/login?next=${encodeURIComponent(pathname)}`);
    }
  }, [loading, token, router, pathname]);

  if (!token) {
    return null;
  }

  return <>{children}</>;
}


