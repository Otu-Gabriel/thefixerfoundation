"use server";

import bcrypt from "bcryptjs";
import { redirect } from "next/navigation";
import { logAudit } from "@/lib/audit";
import { clearSession, requireUser, setSession } from "@/lib/auth";
import { ActionState, str } from "@/lib/form";
import { prisma } from "@/lib/prisma";

export async function login(_state: ActionState, fd: FormData): Promise<ActionState> {
  const email = str(fd, "email").toLowerCase();
  const password = str(fd, "password");
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
    return { error: "Those details do not match an account." };
  }
  await setSession(user);
  await logAudit(user, "login", "User", user.id, "Signed in");
  redirect("/admin");
}

export async function logout() {
  const user = await requireUser();
  await logAudit(user, "logout", "User", user.id, "Signed out");
  await clearSession();
  redirect("/admin/login");
}

export async function changePassword(_state: ActionState, fd: FormData): Promise<ActionState> {
  const user = await requireUser();
  const current = str(fd, "current");
  const next = str(fd, "next");
  if (next.length < 8) return { error: "Use at least 8 characters." };
  const row = await prisma.user.findUnique({ where: { id: user.id } });
  if (!row || !(await bcrypt.compare(current, row.passwordHash))) return { error: "Current password is incorrect." };
  await prisma.user.update({ where: { id: user.id }, data: { passwordHash: await bcrypt.hash(next, 10) } });
  await logAudit(user, "update", "User", user.id, "Changed password");
  return { ok: true };
}
