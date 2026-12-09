import Link from "next/link";
import { DeleteButton } from "@/components/admin/delete-button";
import { AdminHeader } from "@/components/admin/ui";
import { formatMoney } from "@/lib/format";
import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { deleteCampaign } from "@/server/actions/content";

export default async function CampaignsAdmin() {
  await requireUser(["ADMIN", "EDITOR"]);
  const items = await prisma.campaign.findMany({ orderBy: { createdAt: "desc" } });
  return (
    <div>
      <AdminHeader title="Campaigns" href="/admin/campaigns/new" action="New campaign" />
      <div className="table-wrap">
        <table className="min-w-full text-sm">
          <tbody>
            {items.map((item) => (
              <tr key={item.id} className="border-t border-line">
                <td className="px-4 py-3 font-medium text-navy">{item.title}</td>
                <td className="px-4 py-3 text-muted">{formatMoney(item.goalAmount)}</td>
                <td className="px-4 py-3 text-right">
                  <Link href={`/admin/campaigns/${item.id}`} className="mr-4 font-semibold text-navy">Edit</Link>
                  <DeleteButton action={deleteCampaign.bind(null, item.id)} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
