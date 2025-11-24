"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { Wallet } from "lucide-react";

export function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_top,_#1e293b,_#020617)] px-4">
      <div className="mx-auto grid w-full max-w-5xl grid-cols-1 overflow-hidden rounded-3xl border border-slate-800/70 bg-slate-900/50 shadow-glass backdrop-blur-glass md:grid-cols-[1.1fr_0.9fr]">
        <div className="flex flex-col justify-between border-b border-slate-800/70 p-8 md:border-b-0 md:border-r">
          <div>
            <div className="flex items-center gap-2">
              <div className="h-9 w-9 rounded-2xl bg-gradient-to-br from-indigo-500 to-sky-500 flex items-center justify-center">
                <Wallet className="h-5 w-5 text-white" />
              </div>
              <div>
                <p className="font-semibold tracking-tight">Binaried Spend</p>
                <p className="text-xs text-slate-400">Personal Expense Manager</p>
              </div>
            </div>
            <h1 className="mt-10 text-3xl font-semibold tracking-tight text-slate-50">
              Track every rupee with a{" "}
              <span className="bg-gradient-to-r from-sky-400 to-indigo-400 bg-clip-text text-transparent">
                minimalist glass dashboard
              </span>
            </h1>
            <p className="mt-4 text-sm text-slate-400">
              Stay on top of your monthly spending, categories, and cashflow with clear charts and
              simple controls.
            </p>
          </div>
          <div className="mt-10 hidden text-xs text-slate-500 md:block">
            <p>
              Tip: use strong passwords and keep your JWT secret safe on the backend. Consider
              HTTPS for production deployments.
            </p>
          </div>
        </div>
        <div className="bg-slate-950/60 p-6 sm:p-8">
          {children}
          <p className="mt-8 text-center text-xs text-slate-500">
            Built with Next.js, TailwindCSS, Zustand, and MongoDB.{" "}
            <Link href="/" className="text-sky-400 hover:text-sky-300">
              Learn more
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}


