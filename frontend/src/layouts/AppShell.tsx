"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LogOut, PieChart, Settings, Wallet, List, PlusCircle, LayoutDashboard } from "lucide-react";
import { useAuthStore } from "../store/authStore";

const navItems = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/expenses", label: "Expenses", icon: List },
  { href: "/expenses/new", label: "Add Expense", icon: PlusCircle },
  { href: "/categories", label: "Categories", icon: PieChart },
  { href: "/settings", label: "Settings", icon: Settings }
];

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const logout = useAuthStore((s) => s.logout);

  return (
    <div className="flex min-h-screen">
      <aside className="hidden md:flex w-64 flex-col border-r border-slate-800 bg-slate-950/80 backdrop-blur-glass">
        <div className="flex items-center gap-2 px-6 py-5 border-b border-slate-800">
          <div className="h-9 w-9 rounded-2xl bg-gradient-to-br from-indigo-500 to-sky-500 flex items-center justify-center">
            <Wallet className="h-5 w-5 text-white" />
          </div>
          <div>
            <p className="font-semibold tracking-tight">Binaried Spend</p>
            <p className="text-xs text-slate-400">Personal Expense Manager</p>
          </div>
        </div>
        <nav className="flex-1 px-3 py-4 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors ${
                  active
                    ? "bg-slate-800 text-white"
                    : "text-slate-300 hover:bg-slate-900 hover:text-white"
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
        <button
          onClick={logout}
          className="m-3 mb-4 flex items-center gap-2 rounded-xl border border-slate-800 px-3 py-2 text-xs text-slate-300 hover:bg-slate-900"
        >
          <LogOut className="h-4 w-4" />
          <span>Logout</span>
        </button>
      </aside>
      <main className="flex-1 min-h-screen bg-slate-950/60">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-6 md:px-8 md:py-8">
          {children}
        </div>
      </main>
    </div>
  );
}


