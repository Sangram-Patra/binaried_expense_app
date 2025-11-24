"use client";

import type { ReactNode } from "react";
import { clsx } from "clsx";

interface CardProps {
  children: ReactNode;
  className?: string;
}

export function Card({ children, className }: CardProps) {
  return (
    <div
      className={clsx(
        "glass-card border border-slate-800/80 bg-slate-900/60 shadow-glass",
        "rounded-2xl p-4 sm:p-5",
        className
      )}
    >
      {children}
    </div>
  );
}


