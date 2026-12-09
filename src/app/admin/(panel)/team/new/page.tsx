import { TeamEditor } from "@/components/admin/editors";
import { AdminHeader } from "@/components/admin/ui";
import { requireUser } from "@/lib/auth";

export default async function NewPerson() {
  await requireUser(["ADMIN", "EDITOR"]);
  return (
    <div>
      <AdminHeader title="New person" />
      <TeamEditor />
    </div>
  );
}
