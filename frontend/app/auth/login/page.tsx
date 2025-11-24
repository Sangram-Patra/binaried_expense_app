"use client";

import { AuthLayout } from "../../../src/layouts/AuthLayout";
import { LoginPage } from "../../../src/features/auth/LoginPage";

export default function Login() {
  return (
    <AuthLayout>
      <LoginPage />
    </AuthLayout>
  );
}


