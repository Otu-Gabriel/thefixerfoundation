"use client";

import { useActionState } from "react";
import { ActionState } from "@/lib/form";

export function Editor({
  action,
  children,
  submit = "Save",
}: {
  action: (state: ActionState, fd: FormData) => Promise<ActionState>;
  children: React.ReactNode;
  submit?: string;
}) {
  const [state, formAction, pending] = useActionState(action, {});
  return (
    <form action={formAction} className="admin-card grid gap-4">
      {state.error && <p className="rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-700">{state.error}</p>}
      {state.ok && <p className="rounded-2xl bg-emerald-50 px-4 py-3 text-sm text-emerald-800">Saved.</p>}
      {children}
      <button className="btn-primary w-fit" disabled={pending}>
        {pending ? "Saving…" : submit}
      </button>
    </form>
  );
}
