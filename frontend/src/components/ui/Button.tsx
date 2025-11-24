"use client";

import type { ButtonHTMLAttributes, ReactNode } from "react";
import { clsx } from "clsx";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "outline" | "ghost";
  size?: "sm" | "md";
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  fullWidth?: boolean;
}

export function Button({
  variant = "primary",
  size = "md",
  leftIcon,
  rightIcon,
  fullWidth,
  className,
  children,
  ...rest
}: ButtonProps) {
  return (
    <button
      className={clsx(
        "inline-flex items-center justify-center gap-2 rounded-xl text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 disabled:cursor-not-allowed disabled:opacity-60",
        variant === "primary" &&
          "bg-gradient-to-r from-sky-500 to-indigo-500 text-white shadow-lg shadow-sky-900/40 hover:from-sky-400 hover:to-indigo-400",
        variant === "outline" &&
          "border border-slate-700 bg-slate-900/60 text-slate-100 hover:bg-slate-800/80",
        variant === "ghost" &&
          "text-slate-300 hover:bg-slate-800/70 hover:text-slate-50 border border-transparent",
        size === "md" && "px-4 py-2.5",
        size === "sm" && "px-3 py-1.5 text-xs",
        fullWidth && "w-full",
        className
      )}
      {...rest}
    >
      {leftIcon && <span className="inline-flex h-4 w-4 items-center justify-center">{leftIcon}</span>}
      <span>{children}</span>
      {rightIcon && (
        <span className="inline-flex h-4 w-4 items-center justify-center">{rightIcon}</span>
      )}
    </button>
  );
}


