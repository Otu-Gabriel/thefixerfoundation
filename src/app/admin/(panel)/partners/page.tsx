import { DeleteButton } from "@/components/admin/delete-button";
import { Editor } from "@/components/admin/editor";
import { ImageField } from "@/components/admin/image-field";
import { AdminHeader, AreaField, TextField } from "@/components/admin/ui";
import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { deletePartner, savePartner } from "@/server/actions/content";

export default async function PartnersAdmin({ searchParams }: { searchParams: Promise<{ id?: string }> }) {
  await requireUser(["ADMIN", "EDITOR"]);
  const id = (await searchParams).id;
  const [items, current] = await Promise.all([
    prisma.partner.findMany({ orderBy: { sortOrder: "asc" } }),
    id ? prisma.partner.findUnique({ where: { id } }) : Promise.resolve(null),
  ]);
  return (
    <div>
      <AdminHeader title="Partners" text="A logo is optional. The name is enough on the public page." />
      <Editor key={current?.id ?? "new"} action={savePartner}>
        <input type="hidden" name="id" value={current?.id ?? ""} />
        <TextField label="Name" name="name" defaultValue={current?.name} required />
        <TextField label="Tier" name="tier" defaultValue={current?.tier ?? "Partner"} />
        <TextField label="Website" name="website" defaultValue={current?.website} />
        <AreaField label="Summary" name="summary" defaultValue={current?.summary} rows={3} />
        <ImageField name="logo" label="Logo" defaultValue={current?.logo ?? ""} />
        <TextField label="Sort order" name="sortOrder" type="number" defaultValue={current?.sortOrder ?? 0} />
      </Editor>
      <ul className="mt-6 space-y-3">
        {items.map((item) => (
          <li key={item.id} className="admin-card flex items-center justify-between gap-4">
            <a href={`/admin/partners?id=${item.id}`} className="font-medium text-navy">{item.name}</a>
            <DeleteButton action={deletePartner.bind(null, item.id)} />
          </li>
        ))}
      </ul>
    </div>
  );
}
