"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "../../components/ui/Button";
import { Input } from "../../components/ui/Input";
import { useAuthStore } from "../../store/authStore";
import type { AuthUser } from "../../types/auth";

export function LoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const setAuth = useAuthStore((s) => s.setAuth);

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      if (username === "admin" && password === "admin") {
        const user: AuthUser = {
          _id: "admin-id",
          name: "Admin",
          email: "admin@example.com",
          createdAt: new Date().toISOString()
        };
        setAuth({ user, token: "demo-admin-token" });
        const next = searchParams.get("next");
        router.push(next || "/");
        return;
      }
      setError("Invalid credentials. Use username 'admin' and password 'admin'.");
      return;
    } catch (err: any) {
      setError("Failed to login.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="mb-6 text-center">
        <h2 className="text-lg font-semibold text-slate-50">Welcome back</h2>
        <p className="mt-1 text-xs text-slate-400">Log in to view your expense dashboard.</p>
      </div>
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Username"
          type="text"
          autoComplete="username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="admin"
          required
        />
        <Input
          label="Password"
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        {error && <p className="text-xs text-red-400">{error}</p>}
        <Button type="submit" fullWidth disabled={loading}>
          {loading ? "Signing in..." : "Sign in"}
        </Button>
      </form>
      <p className="mt-4 text-center text-xs text-slate-400">
        New here?{" "}
        <Link href="/auth/register" className="text-sky-400 hover:text-sky-300">
          Create an account
        </Link>
      </p>
    </div>
  );
}


