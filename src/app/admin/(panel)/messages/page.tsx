import { DeleteButton } from "@/components/admin/delete-button";
import { AdminHeader } from "@/components/admin/ui";
import { requireUser } from "@/lib/auth";
import { formatWhen } from "@/lib/format";
import { prisma } from "@/lib/prisma";
import { deleteMessage, toggleMessage } from "@/server/actions/inbox";

export default async function MessagesAdmin() {
  await requireUser(["ADMIN", "EDITOR"]);
  const items = await prisma.contactMessage.findMany({ orderBy: { createdAt: "desc" } });
  return (
    <div>
      <AdminHeader title="Messages" />
      <div className="space-y-4">
        {items.map((item) => (
          <article key={item.id} className="admin-card">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="font-semibold text-navy">{item.subject}</h2>
                <p className="text-sm text-muted">{item.name} · {item.email} {item.phone && `· ${item.phone}`}</p>
                <p className="mt-3 whitespace-pre-line text-sm leading-6">{item.message}</p>
                <p className="mt-2 text-xs text-muted">{formatWhen(item.createdAt)} · {item.read ? "Read" : "Unread"}</p>
              </div>
            </div>
            <div className="mt-3 flex gap-4">
              <form action={toggleMessage.bind(null, item.id, !item.read)}>
                <button className="text-sm font-semibold text-navy">{item.read ? "Mark unread" : "Mark read"}</button>
              </form>
              <DeleteButton action={deleteMessage.bind(null, item.id)} />
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
