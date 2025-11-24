"use client";

import { PageHeader } from "../../components/layout/PageHeader";
import { Card } from "../../components/ui/Card";
import { Button } from "../../components/ui/Button";

const demoCategories = [
  { id: 1, name: "Food", icon: "🍽️" },
  { id: 2, name: "Transport", icon: "🚕" },
  { id: 3, name: "Bills", icon: "📩" },
  { id: 4, name: "Entertainment", icon: "🎬" }
];

export function CategoriesPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Categories"
        subtitle="Manage how your expenses are grouped. This view uses demo data for now."
        actions={<Button size="sm">Add category (demo)</Button>}
      />
      <Card>
        <div className="grid gap-3 md:grid-cols-2">
          {demoCategories.map((cat) => (
            <div
              key={cat.id}
              className="flex items-center justify-between rounded-xl border border-slate-800/80 bg-slate-950/50 px-4 py-3 text-sm"
            >
              <div className="flex items-center gap-3">
                <span className="text-lg">{cat.icon}</span>
                <span className="font-medium text-slate-50">{cat.name}</span>
              </div>
              <button className="text-xs text-slate-400 hover:text-red-400" type="button">
                Remove (demo)
              </button>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}


