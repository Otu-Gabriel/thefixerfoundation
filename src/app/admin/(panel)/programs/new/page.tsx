import { ProgramEditor } from "@/components/admin/editors";
import { AdminHeader } from "@/components/admin/ui";
import { requireUser } from "@/lib/auth";

export default async function NewProgram() {
  await requireUser(["ADMIN", "EDITOR"]);
  return (
    <div>
      <AdminHeader title="New program" />
      <ProgramEditor />
    </div>
  );
}
