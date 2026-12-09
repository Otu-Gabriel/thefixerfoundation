import { DeleteButton } from "@/components/admin/delete-button";
import { AdminHeader } from "@/components/admin/ui";
import { requireUser } from "@/lib/auth";
import { formatWhen } from "@/lib/format";
import { prisma } from "@/lib/prisma";
import { deleteVolunteer, updateVolunteer } from "@/server/actions/inbox";

const statuses = ["NEW", "REVIEWING", "ACCEPTED", "DECLINED"];

export default async function VolunteersAdmin() {
  await requireUser(["ADMIN", "EDITOR"]);
  const items = await prisma.volunteerApplication.findMany({ orderBy: { createdAt: "desc" } });
  return (
    <div>
      <AdminHeader title="Volunteers" />
      <div className="space-y-4">
        {items.map((item) => (
          <article key={item.id} className="admin-card">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="font-semibold text-navy">{item.name}</h2>
                <p className="text-sm text-muted">{item.email} · {item.phone}</p>
                <p className="mt-2 text-sm">{item.area} · {item.availability}</p>
                <p className="mt-2 whitespace-pre-line text-sm leading-6 text-muted">{item.message}</p>
                <p className="mt-2 text-xs text-muted">{formatWhen(item.createdAt)}</p>
              </div>
              <form action={updateVolunteer} className="flex items-center gap-2">
                <input type="hidden" name="id" value={item.id} />
                <select name="status" defaultValue={item.status} className="field w-36">
                  {statuses.map((status) => (
                    <option key={status}>{status}</option>
                  ))}
                </select>
                <button className="btn-navy px-4 py-2">Update</button>
              </form>
            </div>
            <div className="mt-3">
              <DeleteButton action={deleteVolunteer.bind(null, item.id)} />
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
