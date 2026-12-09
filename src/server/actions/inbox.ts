"use server";

import { revalidatePath } from "next/cache";
import { logAudit } from "@/lib/audit";
import { requireUser } from "@/lib/auth";
import { str } from "@/lib/form";
import { prisma } from "@/lib/prisma";

const statuses = ["NEW", "REVIEWING", "ACCEPTED", "DECLINED"];

export async function updateVolunteer(fd: FormData) {
  const user = await requireUser(["ADMIN", "EDITOR"]);
  const id = str(fd, "id");
  const status = str(fd, "status");
  if (!statuses.includes(status)) return;
  await prisma.volunteerApplication.update({ where: { id }, data: { status } });
  await logAudit(user, "update", "Volunteer", id, `Status ${status}`);
  revalidatePath("/admin/volunteers");
}

export async function deleteVolunteer(id: string) {
  const user = await requireUser(["ADMIN", "EDITOR"]);
  const row = await prisma.volunteerApplication.delete({ where: { id } });
  await logAudit(user, "delete", "Volunteer", id, row.name);
  revalidatePath("/admin/volunteers");
}

export async function toggleMessage(id: string, read: boolean) {
  const user = await requireUser(["ADMIN", "EDITOR"]);
  const row = await prisma.contactMessage.update({ where: { id }, data: { read } });
  await logAudit(user, "update", "Message", id, `${read ? "Read" : "Unread"}: ${row.subject}`);
  revalidatePath("/admin/messages");
}

export async function deleteMessage(id: string) {
  const user = await requireUser(["ADMIN", "EDITOR"]);
  const row = await prisma.contactMessage.delete({ where: { id } });
  await logAudit(user, "delete", "Message", id, row.subject);
  revalidatePath("/admin/messages");
}

export async function deleteSubscriber(id: string) {
  const user = await requireUser(["ADMIN", "EDITOR"]);
  const row = await prisma.newsletterSubscriber.delete({ where: { id } });
  await logAudit(user, "delete", "Subscriber", id, row.email);
  revalidatePath("/admin/subscribers");
}
