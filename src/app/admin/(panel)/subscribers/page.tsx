import { DeleteButton } from "@/components/admin/delete-button";
import { AdminHeader } from "@/components/admin/ui";
import { requireUser } from "@/lib/auth";
import { formatDate } from "@/lib/format";
import { prisma } from "@/lib/prisma";
import { deleteSubscriber } from "@/server/actions/inbox";

export default async function SubscribersAdmin() {
  await requireUser(["ADMIN", "EDITOR"]);
  const items = await prisma.newsletterSubscriber.findMany({ orderBy: { createdAt: "desc" } });
  return (
    <div>
      <AdminHeader title="Subscribers" text={`${items.length} people asked for updates.`} />
      <div className="table-wrap">
        <table className="min-w-full text-sm">
          <tbody>
            {items.map((item) => (
              <tr key={item.id} className="border-t border-line">
                <td className="px-4 py-3">{item.email}</td>
                <td className="px-4 py-3 text-muted">{formatDate(item.createdAt)}</td>
                <td className="px-4 py-3 text-right">
                  <DeleteButton action={deleteSubscriber.bind(null, item.id)} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
