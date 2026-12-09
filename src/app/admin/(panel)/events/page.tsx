import Link from "next/link";
import { DeleteButton } from "@/components/admin/delete-button";
import { AdminHeader } from "@/components/admin/ui";
import { formatWhen } from "@/lib/format";
import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { deleteEvent } from "@/server/actions/content";

export default async function EventsAdmin() {
  await requireUser(["ADMIN", "EDITOR"]);
  const items = await prisma.event.findMany({ orderBy: { startsAt: "desc" } });
  return (
    <div>
      <AdminHeader title="Events" href="/admin/events/new" action="New event" />
      <div className="table-wrap">
        <table className="min-w-full text-sm">
          <tbody>
            {items.map((item) => (
              <tr key={item.id} className="border-t border-line">
                <td className="px-4 py-3 font-medium text-navy">{item.title}</td>
                <td className="px-4 py-3 text-muted">{formatWhen(item.startsAt)}</td>
                <td className="px-4 py-3 text-right">
                  <Link href={`/admin/events/${item.id}`} className="mr-4 font-semibold text-navy">Edit</Link>
                  <DeleteButton action={deleteEvent.bind(null, item.id)} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
