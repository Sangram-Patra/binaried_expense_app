"use client";

import { PageHeader } from "../../components/layout/PageHeader";
import { Card } from "../../components/ui/Card";
import { Input } from "../../components/ui/Input";
import { Button } from "../../components/ui/Button";

export function AddExpensePage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Add expense"
        subtitle="Record a new transaction. In this demo, data is not yet saved anywhere."
      />
      <Card>
        <form
          className="grid gap-4 md:grid-cols-2"
          onSubmit={(e) => {
            e.preventDefault();
            alert("Demo only – backend not wired yet.");
          }}
        >
          <div className="md:col-span-2">
            <Input label="Title" placeholder="Groceries, Uber, Rent..." required />
          </div>
          <Input label="Amount" type="number" min={0} step="0.01" required />
          <Input label="Category" placeholder="Food, Travel, Bills..." required />
          <Input
            label="Date"
            type="date"
            required
          />
          <div className="md:col-span-2">
            <Input label="Note (optional)" placeholder="Optional description..." />
          </div>
          <div className="md:col-span-2 flex justify-end">
            <Button type="submit">Save expense (demo)</Button>
          </div>
        </form>
      </Card>
    </div>
  );
}


