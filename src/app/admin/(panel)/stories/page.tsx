import Link from "next/link";
import { DeleteButton } from "@/components/admin/delete-button";
import { AdminHeader } from "@/components/admin/ui";
import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { deleteStory } from "@/server/actions/content";

export default async function StoriesAdmin() {
  await requireUser(["ADMIN", "EDITOR"]);
  const items = await prisma.story.findMany({ orderBy: { publishedAt: "desc" } });
  return (
    <div>
      <AdminHeader title="Stories" href="/admin/stories/new" action="New story" />
      <div className="table-wrap">
        <table className="min-w-full text-sm">
          <tbody>
            {items.map((item) => (
              <tr key={item.id} className="border-t border-line">
                <td className="px-4 py-3 font-medium text-navy">{item.title}</td>
                <td className="px-4 py-3 text-muted">{item.status}</td>
                <td className="px-4 py-3 text-right">
                  <Link href={`/admin/stories/${item.id}`} className="mr-4 font-semibold text-navy">Edit</Link>
                  <DeleteButton action={deleteStory.bind(null, item.id)} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
