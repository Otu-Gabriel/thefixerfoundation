import { DeleteButton } from "@/components/admin/delete-button";
import { Editor } from "@/components/admin/editor";
import { AdminHeader, Check, SelectField, TextField } from "@/components/admin/ui";
import { requireUser } from "@/lib/auth";
import { formatMoney, formatWhen } from "@/lib/format";
import { prisma } from "@/lib/prisma";
import { recordDonation, voidDonation } from "@/server/actions/finance";

export default async function DonationsAdmin() {
  await requireUser(["ADMIN", "FINANCE"]);
  const [items, campaigns] = await Promise.all([
    prisma.donation.findMany({ orderBy: { createdAt: "desc" }, take: 200, include: { campaign: { select: { title: true } } } }),
    prisma.campaign.findMany({ orderBy: { title: "asc" }, select: { id: true, title: true } }),
  ]);
  return (
    <div>
      <AdminHeader title="Donations" text="Paystack gifts appear here after payment. Record cash or transfer gifts manually so the totals stay honest." />
      <Editor action={recordDonation} submit="Record gift">
        <div className="grid gap-4 sm:grid-cols-2">
          <TextField label="Name" name="name" required />
          <TextField label="Email" name="email" type="email" required />
          <TextField label="Phone" name="phone" />
          <TextField label="Amount (GHS)" name="amountCedis" required />
          <SelectField label="Channel" name="channel" defaultValue="manual" options={[{ value: "manual", label: "Cash / manual" }, { value: "bank", label: "Bank transfer" }, { value: "momo", label: "Mobile money" }]} />
          <SelectField label="Campaign" name="campaignId" defaultValue="" options={[{ value: "", label: "General" }, ...campaigns.map((item) => ({ value: item.id, label: item.title }))]} />
        </div>
        <TextField label="Note" name="message" />
        <Check label="Anonymous on the public page" name="anonymous" />
        <Check label="Also post a published Donations line on the ledger" name="postLedger" defaultChecked />
      </Editor>
      <div className="table-wrap mt-6">
        <table className="min-w-full text-sm">
          <tbody>
            {items.map((item) => (
              <tr key={item.id} className="border-t border-line">
                <td className="px-4 py-3">{formatWhen(item.paidAt ?? item.createdAt)}</td>
                <td className="px-4 py-3 font-medium text-navy">{item.anonymous ? "Anonymous" : item.name}</td>
                <td className="px-4 py-3">{formatMoney(item.amount)}</td>
                <td className="px-4 py-3 text-muted">{item.status} · {item.channel || "—"}</td>
                <td className="px-4 py-3 text-muted">{item.reference}</td>
                <td className="px-4 py-3 text-right">
                  {item.status === "SUCCESS" && (
                    <DeleteButton
                      action={voidDonation.bind(null, item.id)}
                      label="Void"
                      confirmText="Void this gift? It stays on file as failed and leaves the public totals. This does not reverse a ledger line."
                    />
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
