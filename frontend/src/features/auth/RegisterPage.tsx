"use client";

import { useRouter } from "next/navigation";
import { Button } from "../../components/ui/Button";
import { useAuthStore } from "../../store/authStore";
import type { AuthUser } from "../../types/auth";

export function RegisterPage() {
  const router = useRouter();
  const setAuth = useAuthStore((s) => s.setAuth);

  const handleLoginAsAdmin = () => {
    const user: AuthUser = {
      _id: "admin-id",
      name: "Admin",
      email: "admin@example.com",
      createdAt: new Date().toISOString()
    };
    setAuth({ user, token: "demo-admin-token" });
    router.push("/");
  };

  return (
    <div>
      <div className="mb-6 text-center">
        <h2 className="text-lg font-semibold text-slate-50">Demo access only</h2>
        <p className="mt-1 text-xs text-slate-400">
          Registration is disabled for now. Use the built-in demo admin account to explore the UI.
        </p>
      </div>
      <div className="space-y-4">
        <div className="rounded-xl border border-slate-800/80 bg-slate-900/60 px-4 py-3 text-xs text-slate-300">
          <p className="font-medium text-slate-100">Demo credentials</p>
          <p className="mt-1">
            <span className="text-slate-400">Username:</span> <span className="font-mono">admin</span>
          </p>
          <p>
            <span className="text-slate-400">Password:</span> <span className="font-mono">admin</span>
          </p>
        </div>
        <Button fullWidth onClick={handleLoginAsAdmin}>
          Log in as admin
        </Button>
      </div>
      <p className="mt-4 text-center text-xs text-slate-400">
        Or go back to{" "}
        <span className="font-medium text-sky-400">Login</span> and use{" "}
        <span className="font-mono">admin / admin</span>.
      </p>
    </div>
  );
}


