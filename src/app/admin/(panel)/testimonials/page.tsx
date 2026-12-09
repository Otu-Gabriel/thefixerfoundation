import { DeleteButton } from "@/components/admin/delete-button";
import { Editor } from "@/components/admin/editor";
import { AdminHeader, AreaField, TextField } from "@/components/admin/ui";
import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { deleteTestimonial, saveTestimonial } from "@/server/actions/content";

export default async function TestimonialsAdmin({ searchParams }: { searchParams: Promise<{ id?: string }> }) {
  await requireUser(["ADMIN", "EDITOR"]);
  const id = (await searchParams).id;
  const [items, current] = await Promise.all([
    prisma.testimonial.findMany({ orderBy: { sortOrder: "asc" } }),
    id ? prisma.testimonial.findUnique({ where: { id } }) : Promise.resolve(null),
  ]);
  return (
    <div>
      <AdminHeader title="Quotes" text="Use words you have permission to publish." />
      <Editor key={current?.id ?? "new"} action={saveTestimonial}>
        <input type="hidden" name="id" value={current?.id ?? ""} />
        <AreaField label="Quote" name="quote" defaultValue={current?.quote} rows={3} />
        <TextField label="Name" name="name" defaultValue={current?.name} required />
        <TextField label="Role" name="role" defaultValue={current?.role} />
        <TextField label="Sort order" name="sortOrder" type="number" defaultValue={current?.sortOrder ?? 0} />
      </Editor>
      <ul className="mt-6 space-y-3">
        {items.map((item) => (
          <li key={item.id} className="admin-card flex items-center justify-between gap-4">
            <a href={`/admin/testimonials?id=${item.id}`} className="font-medium text-navy">{item.name}</a>
            <DeleteButton action={deleteTestimonial.bind(null, item.id)} />
          </li>
        ))}
      </ul>
    </div>
  );
}
