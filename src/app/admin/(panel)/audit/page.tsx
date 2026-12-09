import { AdminHeader } from "@/components/admin/ui";
import { requireUser } from "@/lib/auth";
import { formatWhen } from "@/lib/format";
import { prisma } from "@/lib/prisma";

export default async function AuditPage() {
  await requireUser(["ADMIN", "FINANCE"]);
  const items = await prisma.auditLog.findMany({
    orderBy: { createdAt: "desc" },
    take: 200,
    include: { user: { select: { name: true, email: true } } },
  });
  return (
    <div>
      <AdminHeader title="Audit log" text="Sign-ins and changes to content, gifts, and the ledger." />
      <div className="table-wrap">
        <table className="min-w-full text-sm">
          <tbody>
            {items.map((item) => (
              <tr key={item.id} className="border-t border-line">
                <td className="px-4 py-3 whitespace-nowrap text-muted">{formatWhen(item.createdAt)}</td>
                <td className="px-4 py-3">{item.user?.name ?? "Removed user"}</td>
                <td className="px-4 py-3">{item.action}</td>
                <td className="px-4 py-3">{item.entity}</td>
                <td className="px-4 py-3">{item.summary}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
