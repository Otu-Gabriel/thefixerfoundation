import { notFound } from "next/navigation";
import { EventEditor } from "@/components/admin/editors";
import { AdminHeader } from "@/components/admin/ui";
import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export default async function EditEvent({ params }: { params: Promise<{ id: string }> }) {
  await requireUser(["ADMIN", "EDITOR"]);
  const item = await prisma.event.findUnique({ where: { id: (await params).id } });
  if (!item) notFound();
  return (
    <div>
      <AdminHeader title="Edit event" />
      <EventEditor item={item} />
    </div>
  );
}
