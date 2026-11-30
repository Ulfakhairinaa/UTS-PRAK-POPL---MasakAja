"use client";

import { useActionState } from "react";
import { registerAction } from "@/app/actions/auth";
import AuthForm from "@/components/AuthForm";

export default function RegisterContainer() {
  const [state, action, pending] = useActionState(registerAction, {});

  return (
    <AuthForm
      title="Daftar"
      showName
      action={action}
      pending={pending}
      error={state?.error}
      submitLabel="Daftar"
      altText="Sudah punya akun?"
      altHref="/login"
      altLabel="Masuk"
    />
  );
}