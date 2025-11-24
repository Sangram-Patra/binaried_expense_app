"use client";

import { AppShell } from "../../../src/layouts/AppShell";
import { ProtectedClient } from "../../../src/components/routing/ProtectedClient";
import { AddExpensePage } from "../../../src/features/expenses/AddExpensePage";

export default function NewExpense() {
  return (
    <ProtectedClient>
      <AppShell>
        <AddExpensePage />
      </AppShell>
    </ProtectedClient>
  );
}


