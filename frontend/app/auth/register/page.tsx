"use client";

import { AuthLayout } from "../../../src/layouts/AuthLayout";
import { RegisterPage } from "../../../src/features/auth/RegisterPage";

export default function Register() {
  return (
    <AuthLayout>
      <RegisterPage />
    </AuthLayout>
  );
}


