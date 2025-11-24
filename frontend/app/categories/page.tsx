"use client";

import { AppShell } from "../../src/layouts/AppShell";
import { ProtectedClient } from "../../src/components/routing/ProtectedClient";
import { CategoriesPage } from "../../src/features/categories/CategoriesPage";

export default function Categories() {
  return (
    <ProtectedClient>
      <AppShell>
        <CategoriesPage />
      </AppShell>
    </ProtectedClient>
  );
}


