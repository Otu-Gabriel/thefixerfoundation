import { DeleteButton } from "@/components/admin/delete-button";
import { Editor } from "@/components/admin/editor";
import { AdminHeader, AreaField, TextField } from "@/components/admin/ui";
import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { deleteFaq, saveFaq } from "@/server/actions/content";

export default async function FaqsAdmin({ searchParams }: { searchParams: Promise<{ id?: string }> }) {
  await requireUser(["ADMIN", "EDITOR"]);
  const id = (await searchParams).id;
  const [items, current] = await Promise.all([
    prisma.faq.findMany({ orderBy: { sortOrder: "asc" } }),
    id ? prisma.faq.findUnique({ where: { id } }) : Promise.resolve(null),
  ]);
  return (
    <div>
      <AdminHeader title="FAQ" />
      <Editor key={current?.id ?? "new"} action={saveFaq} submit={current ? "Update question" : "Add question"}>
        <input type="hidden" name="id" value={current?.id ?? ""} />
        <TextField label="Question" name="question" defaultValue={current?.question} required />
        <AreaField label="Answer" name="answer" defaultValue={current?.answer} />
        <TextField label="Sort order" name="sortOrder" type="number" defaultValue={current?.sortOrder ?? items.length} />
      </Editor>
      <ul className="mt-6 space-y-3">
        {items.map((item) => (
          <li key={item.id} className="admin-card flex items-start justify-between gap-4">
            <a href={`/admin/faqs?id=${item.id}`} className="font-medium text-navy">{item.question}</a>
            <DeleteButton action={deleteFaq.bind(null, item.id)} />
          </li>
        ))}
      </ul>
    </div>
  );
}
