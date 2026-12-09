import { DeleteButton } from "@/components/admin/delete-button";
import { Editor } from "@/components/admin/editor";
import { AdminHeader, TextField } from "@/components/admin/ui";
import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { deleteImpact, saveImpact } from "@/server/actions/content";

export default async function ImpactAdmin({ searchParams }: { searchParams: Promise<{ id?: string }> }) {
  await requireUser(["ADMIN", "EDITOR"]);
  const id = (await searchParams).id;
  const [items, current] = await Promise.all([
    prisma.impactStat.findMany({ orderBy: { sortOrder: "asc" } }),
    id ? prisma.impactStat.findUnique({ where: { id } }) : Promise.resolve(null),
  ]);
  return (
    <div>
      <AdminHeader title="Impact figures" text="These numbers appear on the home page and the impact page." />
      <Editor key={current?.id ?? "new"} action={saveImpact}>
        <input type="hidden" name="id" value={current?.id ?? ""} />
        <TextField label="Label" name="label" defaultValue={current?.label} required />
        <TextField label="Value" name="value" defaultValue={current?.value} required />
        <TextField label="Suffix" name="suffix" defaultValue={current?.suffix} placeholder="+" />
        <TextField label="Sort order" name="sortOrder" type="number" defaultValue={current?.sortOrder ?? 0} />
      </Editor>
      <ul className="mt-6 space-y-3">
        {items.map((item) => (
          <li key={item.id} className="admin-card flex items-center justify-between gap-4">
            <a href={`/admin/impact?id=${item.id}`} className="font-medium text-navy">{item.value}{item.suffix} · {item.label}</a>
            <DeleteButton action={deleteImpact.bind(null, item.id)} />
          </li>
        ))}
      </ul>
    </div>
  );
}
