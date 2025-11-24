"use client";

import { AppShell } from "../../src/layouts/AppShell";
import { ProtectedClient } from "../../src/components/routing/ProtectedClient";
import { SettingsPage } from "../../src/features/settings/SettingsPage";

export default function Settings() {
  return (
    <ProtectedClient>
      <AppShell>
        <SettingsPage />
      </AppShell>
    </ProtectedClient>
  );
}


