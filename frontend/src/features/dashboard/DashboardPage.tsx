"use client";

import { Card } from "../../components/ui/Card";
import { PageHeader } from "../../components/layout/PageHeader";
import { Button } from "../../components/ui/Button";
import { ArrowUpRight, PlusCircle } from "lucide-react";
import Link from "next/link";

export function DashboardPage() {
  // Placeholder static data for now – will be wired to backend stats later
  const totalThisMonth = 24580;
  const avgPerDay = 820;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Dashboard"
        subtitle="Overview of your monthly spending and latest activity."
        actions={
          <Link href="/expenses/new">
            <Button size="sm" leftIcon={<PlusCircle className="h-4 w-4" />}>
              Add expense
            </Button>
          </Link>
        }
      />

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <p className="text-xs text-slate-400">Total spent this month</p>
          <p className="mt-2 text-2xl font-semibold text-slate-50">
            ₹{totalThisMonth.toLocaleString("en-IN")}
          </p>
        </Card>
        <Card>
          <p className="text-xs text-slate-400">Average per day</p>
          <p className="mt-2 text-2xl font-semibold text-slate-50">
            ₹{avgPerDay.toLocaleString("en-IN")}
          </p>
        </Card>
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-slate-400">Quick add</p>
              <p className="mt-2 text-sm text-slate-200">
                Capture a new transaction in just a few taps.
              </p>
            </div>
            <Link href="/expenses/new">
              <Button variant="outline" size="sm" leftIcon={<ArrowUpRight className="h-3 w-3" />}>
                Open form
              </Button>
            </Link>
          </div>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-[2fr_1.2fr]">
        <Card className="min-h-[260px]">
          <p className="text-xs text-slate-400">Monthly spend chart</p>
          <p className="mt-3 text-xs text-slate-500">
            Recharts-based bar/line chart will appear here once backend stats are wired.
          </p>
        </Card>

        <Card className="min-h-[260px]">
          <p className="text-xs text-slate-400">Recent transactions</p>
          <p className="mt-3 text-xs text-slate-500">
            Last 5 expenses table/ list will render here after we connect the expenses API.
          </p>
        </Card>
      </div>
    </div>
  );
}


