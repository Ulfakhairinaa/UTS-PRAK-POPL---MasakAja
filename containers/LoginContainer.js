"use client";

import { useActionState } from "react";
import { loginAction } from "@/app/actions/auth";
import AuthForm from "@/components/AuthForm";

export default function LoginContainer() {
  const [state, action, pending] = useActionState(loginAction, {});

  return (
    <AuthForm
      title="Masuk"
      action={action}
      pending={pending}
      error={state?.error}
      submitLabel="Masuk"
      altText="Belum punya akun?"
      altHref="/register"
      altLabel="Daftar"
    />
  );
}