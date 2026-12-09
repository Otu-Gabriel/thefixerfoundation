import Link from "next/link";
import { formatMoney } from "@/lib/format";
import { cloudinaryConfigured } from "@/lib/cloudinary";
import { paystackConfigured } from "@/lib/paystack";
import { prisma } from "@/lib/prisma";

export default async function DashboardPage({ searchParams }: { searchParams: Promise<{ denied?: string }> }) {
  const denied = (await searchParams).denied;
  const now = new Date();
  const monthStart = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1));
  const yearStart = new Date(Date.UTC(now.getUTCFullYear(), 0, 1));
  const [raised, month, pending, volunteers, unread, ledger, donations, logs] = await Promise.all([
    prisma.donation.aggregate({ where: { status: "SUCCESS" }, _sum: { amount: true } }),
    prisma.donation.aggregate({ where: { status: "SUCCESS", paidAt: { gte: monthStart } }, _sum: { amount: true } }),
    prisma.donation.count({ where: { status: "PENDING" } }),
    prisma.volunteerApplication.count({ where: { status: "NEW" } }),
    prisma.contactMessage.count({ where: { read: false } }),
    prisma.financeEntry.findMany({ where: { entryDate: { gte: yearStart } } }),
    prisma.donation.findMany({ where: { status: "SUCCESS", paidAt: { gte: yearStart } } }),
    prisma.auditLog.findMany({ orderBy: { createdAt: "desc" }, take: 6, include: { user: { select: { name: true } } } }),
  ]);
  const income = ledger.filter((entry) => entry.type === "INCOME").reduce((sum, entry) => sum + entry.amount, 0);
  const expense = ledger.filter((entry) => entry.type === "EXPENSE").reduce((sum, entry) => sum + entry.amount, 0);
  const donationTotal = donations.reduce((sum, donation) => sum + donation.amount, 0);
  const ledgerDonations = ledger.filter((entry) => entry.type === "INCOME" && entry.category === "Donations").reduce((sum, entry) => sum + entry.amount, 0);

  const cards = [
    ["Received, all time", formatMoney(raised._sum.amount ?? 0), "/admin/donations"],
    ["Received this month", formatMoney(month._sum.amount ?? 0), "/admin/donations"],
    ["Payments in progress", String(pending), "/admin/donations"],
    ["New volunteers", String(volunteers), "/admin/volunteers"],
    ["Unread messages", String(unread), "/admin/messages"],
    ["Ledger balance, this year", formatMoney(income - expense), "/admin/finance"],
  ];

  return (
    <div>
      <h1 className="font-display text-4xl text-navy">Overview</h1>
      <p className="mt-2 max-w-2xl text-sm text-muted">Sample stories, names, and figures are placeholders. Replace them before you share the site publicly.</p>
      {denied && <p className="mt-4 rounded-2xl bg-orange/15 px-4 py-3 text-sm text-navy">That section is outside your role.</p>}
      <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {cards.map(([label, value, href]) => (
          <Link key={label} href={href} className="admin-card block">
            <p className="text-sm text-muted">{label}</p>
            <p className="mt-2 font-display text-3xl text-navy">{value}</p>
          </Link>
        ))}
      </div>
      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <article className="admin-card">
          <h2 className="font-display text-2xl text-navy">Reconciliation, {now.getUTCFullYear()}</h2>
          <p className="mt-3 text-sm leading-6 text-muted">
            Gifts marked received: {formatMoney(donationTotal)}. Ledger lines categorised as Donations: {formatMoney(ledgerDonations)}. Difference: {formatMoney(donationTotal - ledgerDonations)}.
          </p>
          <p className="mt-2 text-sm leading-6 text-muted">Post a Donations income line when money hits the bank, or tick “post to the ledger” on a manual gift.</p>
        </article>
        <article className="admin-card">
          <h2 className="font-display text-2xl text-navy">Connections</h2>
          <ul className="mt-3 space-y-2 text-sm">
            <li>Paystack: {paystackConfigured() ? "ready" : "add PAYSTACK_SECRET_KEY"}</li>
            <li>Cloudinary: {cloudinaryConfigured() ? "ready" : "add Cloudinary keys"}</li>
            <li>Database: connected</li>
          </ul>
        </article>
      </div>
      <article className="admin-card mt-6">
        <h2 className="font-display text-2xl text-navy">Recent audit</h2>
        <ul className="mt-4 space-y-3 text-sm">
          {logs.map((log) => (
            <li key={log.id} className="flex flex-wrap justify-between gap-2 border-b border-line pb-3">
              <span>
                <span className="font-semibold text-navy">{log.user?.name ?? "System"}</span> {log.action} {log.entity}: {log.summary}
              </span>
              <span className="text-muted">{log.createdAt.toISOString().slice(0, 16).replace("T", " ")}</span>
            </li>
          ))}
        </ul>
      </article>
    </div>
  );
}
