"use client";

import type { ReactNode } from "react";
import "../src/styles/globals.css";
import { Inter } from "next/font/google";
import { AuthProvider } from "../src/store/AuthProvider";

const inter = Inter({ subsets: ["latin"] });

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.className} min-h-screen bg-[radial-gradient(circle_at_top,_#1e293b,_#020617)] text-slate-50`}
      >
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}


