"use client";

import { AppShell } from "../../src/layouts/AppShell";
import { ProtectedClient } from "../../src/components/routing/ProtectedClient";
import { ExpensesPage } from "../../src/features/expenses/ExpensesPage";

export default function Expenses() {
  return (
    <ProtectedClient>
      <AppShell>
        <ExpensesPage />
      </AppShell>
    </ProtectedClient>
  );
}


