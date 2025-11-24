"use client";

import { PageHeader } from "../../components/layout/PageHeader";
import { Card } from "../../components/ui/Card";
import { Input } from "../../components/ui/Input";
import { Button } from "../../components/ui/Button";
import { useAuthStore } from "../../store/authStore";

export function SettingsPage() {
  const user = useAuthStore((s) => s.user);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Settings"
        subtitle="Update your profile and security settings. This is a demo-only view for now."
      />
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <p className="text-xs font-medium text-slate-300">Profile</p>
          <form
            className="mt-4 space-y-3"
            onSubmit={(e) => {
              e.preventDefault();
              alert("Profile updates will be wired to the backend later.");
            }}
          >
            <Input label="Name" defaultValue={user?.name ?? "Admin"} />
            <Input label="Email" defaultValue={user?.email ?? "admin@example.com"} disabled />
            <Button type="submit" size="sm">
              Save changes (demo)
            </Button>
          </form>
        </Card>
        <Card>
          <p className="text-xs font-medium text-slate-300">Change password</p>
          <form
            className="mt-4 space-y-3"
            onSubmit={(e) => {
              e.preventDefault();
              alert("Password change will be wired to the backend later.");
            }}
          >
            <Input label="Current password" type="password" />
            <Input label="New password" type="password" />
            <Input label="Confirm new password" type="password" />
            <Button type="submit" size="sm">
              Update password (demo)
            </Button>
          </form>
        </Card>
      </div>
    </div>
  );
}


