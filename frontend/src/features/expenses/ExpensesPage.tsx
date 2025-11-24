"use client";

import { PageHeader } from "../../components/layout/PageHeader";
import { Card } from "../../components/ui/Card";
import { Button } from "../../components/ui/Button";
import Link from "next/link";

const demoExpenses = [
  { id: 1, title: "Groceries", category: "Food", amount: 1200, date: "2025-11-01" },
  { id: 2, title: "Cab", category: "Transport", amount: 320, date: "2025-11-02" },
  { id: 3, title: "Netflix", category: "Subscriptions", amount: 499, date: "2025-11-03" }
];

export function ExpensesPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Expenses"
        subtitle="Browse your recent transactions. This list is demo data only for now."
        actions={
          <Link href="/expenses/new">
            <Button size="sm">Add expense</Button>
          </Link>
        }
      />
      <Card>
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <input
              className="w-full max-w-xs rounded-xl border border-slate-800 bg-slate-900/60 px-3 py-2 text-xs text-slate-50 placeholder:text-slate-500"
              placeholder="Search by title or category (demo only)"
            />
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-xs text-slate-300">
              <thead className="border-b border-slate-800 text-slate-400">
                <tr>
                  <th className="px-3 py-2 font-medium">Title</th>
                  <th className="px-3 py-2 font-medium">Category</th>
                  <th className="px-3 py-2 font-medium">Date</th>
                  <th className="px-3 py-2 font-medium text-right">Amount</th>
                </tr>
              </thead>
              <tbody>
                {demoExpenses.map((exp) => (
                  <tr key={exp.id} className="border-b border-slate-900/60">
                    <td className="px-3 py-2">{exp.title}</td>
                    <td className="px-3 py-2 text-slate-400">{exp.category}</td>
                    <td className="px-3 py-2 text-slate-400">{exp.date}</td>
                    <td className="px-3 py-2 text-right font-medium">
                      ₹{exp.amount.toLocaleString("en-IN")}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </Card>
    </div>
  );
}


