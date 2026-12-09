import { CampaignEditor } from "@/components/admin/editors";
import { AdminHeader } from "@/components/admin/ui";
import { requireUser } from "@/lib/auth";

export default async function NewCampaign() {
  await requireUser(["ADMIN", "EDITOR"]);
  return (
    <div>
      <AdminHeader title="New campaign" />
      <CampaignEditor />
    </div>
  );
}
