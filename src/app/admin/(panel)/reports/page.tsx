import { DeleteButton } from "@/components/admin/delete-button";
import { Editor } from "@/components/admin/editor";
import { ImageField } from "@/components/admin/image-field";
import { AdminHeader, AreaField, Check, TextField } from "@/components/admin/ui";
import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { deleteReport, saveReport } from "@/server/actions/content";

export default async function ReportsAdmin({ searchParams }: { searchParams: Promise<{ id?: string }> }) {
  await requireUser(["ADMIN", "FINANCE"]);
  const id = (await searchParams).id;
  const [items, current] = await Promise.all([
    prisma.annualReport.findMany({ orderBy: { year: "desc" } }),
    id ? prisma.annualReport.findUnique({ where: { id } }) : Promise.resolve(null),
  ]);
  return (
    <div>
      <AdminHeader title="Annual reports" text="Upload a PDF to Cloudinary, or paste a file link." />
      <Editor key={current?.id ?? "new"} action={saveReport}>
        <input type="hidden" name="id" value={current?.id ?? ""} />
        <div className="grid gap-4 sm:grid-cols-2">
          <TextField label="Year" name="year" type="number" defaultValue={current?.year ?? new Date().getUTCFullYear()} required />
          <TextField label="Title" name="title" defaultValue={current?.title} required />
        </div>
        <AreaField label="Summary" name="summary" defaultValue={current?.summary} rows={4} />
        <ImageField name="fileUrl" label="Report file" accept="application/pdf,image/*" defaultValue={current?.fileUrl ?? ""} />
        <Check label="Published" name="published" defaultChecked={current?.published ?? true} />
      </Editor>
      <ul className="mt-6 space-y-3">
        {items.map((item) => (
          <li key={item.id} className="admin-card flex items-center justify-between gap-4">
            <a href={`/admin/reports?id=${item.id}`} className="font-medium text-navy">{item.year} · {item.title}</a>
            <DeleteButton action={deleteReport.bind(null, item.id)} />
          </li>
        ))}
      </ul>
    </div>
  );
}
