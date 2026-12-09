"use server";

import bcrypt from "bcryptjs";
import { FinanceType, Role } from "@prisma/client";
import { randomBytes } from "crypto";
import { revalidatePath } from "next/cache";
import { logAudit } from "@/lib/audit";
import { requireUser } from "@/lib/auth";
import { cedisToPesewas, fromDateInput } from "@/lib/format";
import { ActionState, flag, str } from "@/lib/form";
import { prisma } from "@/lib/prisma";

export async function saveFinance(_state: ActionState, fd: FormData): Promise<ActionState> {
  const user = await requireUser(["ADMIN", "FINANCE"]);
  const amount = cedisToPesewas(Number(str(fd, "amountCedis")));
  const entryDate = fromDateInput(str(fd, "entryDate"));
  const description = str(fd, "description");
  const category = str(fd, "category");
  if (!description || !category || !entryDate || amount <= 0) return { error: "Date, category, description, and a positive amount are required." };
  const id = str(fd, "id");
  const data = {
    type: (str(fd, "type") === "EXPENSE" ? "EXPENSE" : "INCOME") as FinanceType,
    category,
    amount,
    description,
    entryDate,
    published: flag(fd, "published"),
    reference: str(fd, "reference"),
    createdById: user.id,
  };
  const saved = id ? await prisma.financeEntry.update({ where: { id }, data }) : await prisma.financeEntry.create({ data });
  await logAudit(user, id ? "update" : "create", "Finance", saved.id, `${data.type} ${description}`);
  revalidatePath("/accountability");
  revalidatePath("/admin/finance");
  return { ok: true };
}

export async function deleteFinance(id: string) {
  const user = await requireUser(["ADMIN", "FINANCE"]);
  const row = await prisma.financeEntry.delete({ where: { id } });
  await logAudit(user, "delete", "Finance", id, row.description);
  revalidatePath("/accountability");
  revalidatePath("/admin/finance");
}

export async function recordDonation(_state: ActionState, fd: FormData): Promise<ActionState> {
  const user = await requireUser(["ADMIN", "FINANCE"]);
  const amount = cedisToPesewas(Number(str(fd, "amountCedis")));
  const name = str(fd, "name");
  const email = str(fd, "email");
  if (!name || !email || amount < 100) return { error: "Name, email, and at least GHS 1 are required." };
  const reference = `MANUAL${Date.now().toString(36)}${randomBytes(2).toString("hex")}`.toUpperCase();
  const anonymous = flag(fd, "anonymous");
  const donation = await prisma.donation.create({
    data: {
      reference,
      amount,
      name,
      email,
      phone: str(fd, "phone"),
      anonymous,
      message: str(fd, "message"),
      campaignId: str(fd, "campaignId") || null,
      status: "SUCCESS",
      channel: str(fd, "channel") || "manual",
      paidAt: new Date(),
    },
  });
  if (flag(fd, "postLedger")) {
    await prisma.financeEntry.create({
      data: {
        type: "INCOME",
        category: "Donations",
        amount,
        description: `Donation ${reference} from ${anonymous ? "Anonymous" : name}`,
        entryDate: new Date(),
        published: true,
        reference,
        createdById: user.id,
      },
    });
  }
  await logAudit(user, "create", "Donation", donation.id, reference);
  revalidatePath("/admin/donations");
  revalidatePath("/accountability");
  return { ok: true };
}

export async function voidDonation(id: string) {
  const user = await requireUser(["ADMIN", "FINANCE"]);
  const row = await prisma.donation.update({ where: { id }, data: { status: "FAILED" } });
  await logAudit(user, "void", "Donation", id, row.reference);
  revalidatePath("/admin/donations");
  revalidatePath("/accountability");
}

export async function createUser(_state: ActionState, fd: FormData): Promise<ActionState> {
  const actor = await requireUser(["ADMIN"]);
  const name = str(fd, "name");
  const email = str(fd, "email").toLowerCase();
  const password = str(fd, "password");
  const role = str(fd, "role");
  if (!name || !email || password.length < 8) return { error: "Name, email, and a password of 8 or more characters are required." };
  if (!["ADMIN", "FINANCE", "EDITOR"].includes(role)) return { error: "Choose a role." };
  const exists = await prisma.user.findUnique({ where: { email } });
  if (exists) return { error: "That email already has an account." };
  const user = await prisma.user.create({
    data: { name, email, passwordHash: await bcrypt.hash(password, 10), role: role as Role },
  });
  await logAudit(actor, "create", "User", user.id, `${email} as ${role}`);
  revalidatePath("/admin/users");
  return { ok: true };
}

export async function deleteUser(id: string) {
  const actor = await requireUser(["ADMIN"]);
  if (actor.id === id) return;
  const target = await prisma.user.findUnique({ where: { id } });
  if (!target) return;
  if (target.role === "ADMIN") {
    const admins = await prisma.user.count({ where: { role: "ADMIN" } });
    if (admins <= 1) return;
  }
  await prisma.user.delete({ where: { id } });
  await logAudit(actor, "delete", "User", id, target.email);
  revalidatePath("/admin/users");
}
