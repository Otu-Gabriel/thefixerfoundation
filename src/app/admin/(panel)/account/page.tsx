import { Editor } from "@/components/admin/editor";
import { AdminHeader, TextField } from "@/components/admin/ui";
import { requireUser } from "@/lib/auth";
import { changePassword } from "@/server/actions/auth";

export default async function AccountPage() {
  const user = await requireUser();
  return (
    <div>
      <AdminHeader title="Password" text={`Signed in as ${user.email}.`} />
      <Editor action={changePassword} submit="Update password">
        <TextField label="Current password" name="current" type="password" required />
        <TextField label="New password" name="next" type="password" required />
      </Editor>
    </div>
  );
}
