"use client";

import { useActionState } from "react";
import { login } from "@/server/actions/auth";

export function LoginForm() {
  const [state, action, pending] = useActionState(login, {});
  return (
    <form action={action} className="grid gap-4">
      {state.error && <p className="rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-700">{state.error}</p>}
      <label>
        <span className="label">Email</span>
        <input name="email" type="email" required className="field" autoComplete="username" />
      </label>
      <label>
        <span className="label">Password</span>
        <input name="password" type="password" required className="field" autoComplete="current-password" />
      </label>
      <button className="btn-primary" disabled={pending}>
        {pending ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}
