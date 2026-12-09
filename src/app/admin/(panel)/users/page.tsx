import { DeleteButton } from "@/components/admin/delete-button";
import { Editor } from "@/components/admin/editor";
import { AdminHeader, SelectField, TextField } from "@/components/admin/ui";
import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { createUser, deleteUser } from "@/server/actions/finance";

export default async function UsersAdmin() {
  const actor = await requireUser(["ADMIN"]);
  const items = await prisma.user.findMany({ orderBy: { createdAt: "asc" } });
  return (
    <div>
      <AdminHeader title="Users" text="Admins can change everything. Editors handle content and the inbox. Finance handles gifts, the ledger, reports, and the audit log." />
      <Editor action={createUser} submit="Create user">
        <div className="grid gap-4 sm:grid-cols-2">
          <TextField label="Name" name="name" required />
          <TextField label="Email" name="email" type="email" required />
          <TextField label="Password" name="password" type="password" required />
          <SelectField label="Role" name="role" defaultValue="EDITOR" options={[{ value: "ADMIN", label: "Admin" }, { value: "EDITOR", label: "Editor" }, { value: "FINANCE", label: "Finance" }]} />
        </div>
      </Editor>
      <ul className="mt-6 space-y-3">
        {items.map((item) => (
          <li key={item.id} className="admin-card flex items-center justify-between gap-4">
            <div>
              <p className="font-medium text-navy">{item.name}</p>
              <p className="text-sm text-muted">{item.email} · {item.role}</p>
            </div>
            {item.id !== actor.id && <DeleteButton action={deleteUser.bind(null, item.id)} />}
          </li>
        ))}
      </ul>
    </div>
  );
}
