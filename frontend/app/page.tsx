"use client";

import { DashboardPage } from "../src/features/dashboard/DashboardPage";
import { AppShell } from "../src/layouts/AppShell";
import { ProtectedClient } from "../src/components/routing/ProtectedClient";

export default function Home() {
  return (
    <ProtectedClient>
      <AppShell>
        <DashboardPage />
      </AppShell>
    </ProtectedClient>
  );
}


