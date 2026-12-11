import { notFound } from "next/navigation";
import { CampaignEditor } from "@/components/admin/editors";
import { AdminHeader } from "@/components/admin/ui";
import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export default async function EditCampaign({ params }: { params: Promise<{ id: string }> }) {
  await requireUser(["ADMIN", "EDITOR"]);
  const item = await prisma.campaign.findUnique({
    where: { id: (await params).id },
    include: { images: { orderBy: { sortOrder: "asc" } } },
  });
  if (!item) notFound();
  return (
    <div>
      <AdminHeader title="Edit campaign" />
      <CampaignEditor item={item} />
    </div>
  );
}
