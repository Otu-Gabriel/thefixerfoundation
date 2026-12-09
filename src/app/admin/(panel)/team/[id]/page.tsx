import { notFound } from "next/navigation";
import { TeamEditor } from "@/components/admin/editors";
import { AdminHeader } from "@/components/admin/ui";
import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export default async function EditPerson({ params }: { params: Promise<{ id: string }> }) {
  await requireUser(["ADMIN", "EDITOR"]);
  const item = await prisma.teamMember.findUnique({ where: { id: (await params).id } });
  if (!item) notFound();
  return (
    <div>
      <AdminHeader title="Edit person" />
      <TeamEditor item={item} />
    </div>
  );
}
