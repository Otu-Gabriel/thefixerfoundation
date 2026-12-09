import { DeleteButton } from "@/components/admin/delete-button";
import { Editor } from "@/components/admin/editor";
import { ImageField } from "@/components/admin/image-field";
import { AdminHeader, TextField } from "@/components/admin/ui";
import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { deleteGallery, saveGallery } from "@/server/actions/content";

export default async function GalleryAdmin({ searchParams }: { searchParams: Promise<{ id?: string }> }) {
  await requireUser(["ADMIN", "EDITOR"]);
  const id = (await searchParams).id;
  const [items, current] = await Promise.all([
    prisma.galleryImage.findMany({ orderBy: { sortOrder: "asc" } }),
    id ? prisma.galleryImage.findUnique({ where: { id } }) : Promise.resolve(null),
  ]);
  return (
    <div>
      <AdminHeader title="Gallery" text="Uploads go to the fixer-foundation folder in Cloudinary." />
      <Editor key={current?.id ?? "new"} action={saveGallery}>
        <input type="hidden" name="id" value={current?.id ?? ""} />
        <TextField label="Title" name="title" defaultValue={current?.title} required />
        <TextField label="Album" name="album" defaultValue={current?.album ?? "General"} />
        <TextField label="Caption" name="caption" defaultValue={current?.caption} />
        <ImageField name="image" defaultValue={current?.image ?? ""} />
        <TextField label="Sort order" name="sortOrder" type="number" defaultValue={current?.sortOrder ?? 0} />
      </Editor>
      <ul className="mt-6 space-y-3">
        {items.map((item) => (
          <li key={item.id} className="admin-card flex items-center justify-between gap-4">
            <a href={`/admin/gallery?id=${item.id}`} className="font-medium text-navy">{item.title} · {item.album}</a>
            <DeleteButton action={deleteGallery.bind(null, item.id)} />
          </li>
        ))}
      </ul>
    </div>
  );
}
