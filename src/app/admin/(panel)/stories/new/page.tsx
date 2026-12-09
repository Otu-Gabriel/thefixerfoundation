import { StoryEditor } from "@/components/admin/editors";
import { AdminHeader } from "@/components/admin/ui";
import { requireUser } from "@/lib/auth";

export default async function NewStory() {
  await requireUser(["ADMIN", "EDITOR"]);
  return (
    <div>
      <AdminHeader title="New story" />
      <StoryEditor />
    </div>
  );
}
