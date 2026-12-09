import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/site/page-hero";
import { formatDate, formatMoney } from "@/lib/format";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = { title: "Accountability" };

export default async function AccountabilityPage({ searchParams }: { searchParams: Promise<{ year?: string }> }) {
  const yearParam = Number((await searchParams).year);
  const published = await prisma.financeEntry.findMany({ where: { published: true }, orderBy: { entryDate: "desc" } });
  const years = Array.from(new Set(published.map((entry) => entry.entryDate.getUTCFullYear()))).sort((a, b) => b - a);
  const year = years.includes(yearParam) ? yearParam : years[0] ?? new Date().getUTCFullYear();
  const entries = published.filter((entry) => entry.entryDate.getUTCFullYear() === year);
  const income = entries.filter((entry) => entry.type === "INCOME").reduce((sum, entry) => sum + entry.amount, 0);
  const expense = entries.filter((entry) => entry.type === "EXPENSE").reduce((sum, entry) => sum + entry.amount, 0);
  const start = new Date(Date.UTC(year, 0, 1));
  const end = new Date(Date.UTC(year + 1, 0, 1));
  const [donations, reports] = await Promise.all([
    prisma.donation.findMany({
      where: { status: "SUCCESS", paidAt: { gte: start, lt: end } },
      orderBy: { paidAt: "desc" },
      include: { campaign: { select: { title: true } } },
    }),
    prisma.annualReport.findMany({ where: { published: true }, orderBy: { year: "desc" } }),
  ]);
  const donationTotal = donations.reduce((sum, donation) => sum + donation.amount, 0);
  const ledgerDonations = entries.filter((entry) => entry.type === "INCOME" && entry.category === "Donations").reduce((sum, entry) => sum + entry.amount, 0);
  const categories = new Map<string, { income: number; expense: number }>();
  for (const entry of entries) {
    const row = categories.get(entry.category) ?? { income: 0, expense: 0 };
    if (entry.type === "INCOME") row.income += entry.amount;
    else row.expense += entry.amount;
    categories.set(entry.category, row);
  }
  const max = Math.max(...Array.from(categories.values()).flatMap((row) => [row.income, row.expense]), 1);

  return (
    <>
      <PageHero
        eyebrow="Accountability"
        title="Money, in the open"
        description="Published ledger lines are the official public record. Donation receipts are listed beside them so you can see what still needs to be posted."
      />
      <section className="container-page py-14">
        <div className="flex flex-wrap gap-2">
          {years.map((item) => (
            <Link key={item} href={`/accountability?year=${item}`} className={`rounded-full px-4 py-2 text-sm font-semibold ${item === year ? "bg-navy text-white" : "bg-sand text-navy"}`}>
              {item}
            </Link>
          ))}
          <a href={`/api/accountability.csv?year=${year}`} className="btn-line px-4 py-2">
            Download CSV
          </a>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {[
            ["Income", formatMoney(income)],
            ["Expense", formatMoney(expense)],
            ["Balance", formatMoney(income - expense)],
          ].map(([label, value]) => (
            <article key={label} className="rounded-3xl bg-navy p-6 text-white">
              <p className="text-sm text-white/70">{label}</p>
              <p className="mt-2 font-display text-3xl text-orange">{value}</p>
            </article>
          ))}
        </div>
        <p className="mt-6 max-w-3xl text-sm leading-7 text-muted">
          Gifts recorded in {year}: {formatMoney(donationTotal)}. Ledger income posted as Donations: {formatMoney(ledgerDonations)}. The difference is {formatMoney(donationTotal - ledgerDonations)}. A zero difference means every received gift has been written into the published books.
        </p>
        <div className="mt-8 space-y-4">
          {Array.from(categories.entries()).map(([category, row]) => (
            <div key={category}>
              <p className="text-sm font-semibold text-navy">{category}</p>
              <div className="mt-2 space-y-1">
                <div className="h-2 rounded-full bg-sand">
                  <div className="h-2 rounded-full bg-navy" style={{ width: `${(row.income / max) * 100}%` }} />
                </div>
                <div className="h-2 rounded-full bg-sand">
                  <div className="h-2 rounded-full bg-orange" style={{ width: `${(row.expense / max) * 100}%` }} />
                </div>
              </div>
              <p className="mt-1 text-xs text-muted">
                In {formatMoney(row.income)} · Out {formatMoney(row.expense)}
              </p>
            </div>
          ))}
        </div>
        <div className="table-wrap mt-10">
          <table className="min-w-full text-sm">
            <thead className="bg-sand text-left text-xs uppercase tracking-wide text-muted">
              <tr>
                <th className="px-4 py-3">Date</th>
                <th className="px-4 py-3">Type</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Description</th>
                <th className="px-4 py-3">Amount</th>
              </tr>
            </thead>
            <tbody>
              {entries.map((entry) => (
                <tr key={entry.id} className="border-t border-line">
                  <td className="px-4 py-3">{formatDate(entry.entryDate)}</td>
                  <td className="px-4 py-3">{entry.type === "INCOME" ? "Income" : "Expense"}</td>
                  <td className="px-4 py-3">{entry.category}</td>
                  <td className="px-4 py-3">{entry.description}</td>
                  <td className="px-4 py-3 font-medium">{formatMoney(entry.amount)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <h2 className="mt-14 font-display text-3xl text-navy">Gifts received</h2>
        <div className="table-wrap mt-4">
          <table className="min-w-full text-sm">
            <thead className="bg-sand text-left text-xs uppercase tracking-wide text-muted">
              <tr>
                <th className="px-4 py-3">Date</th>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Campaign</th>
                <th className="px-4 py-3">Amount</th>
              </tr>
            </thead>
            <tbody>
              {donations.map((donation) => (
                <tr key={donation.id} className="border-t border-line">
                  <td className="px-4 py-3">{donation.paidAt ? formatDate(donation.paidAt) : ""}</td>
                  <td className="px-4 py-3">{donation.anonymous ? "Anonymous" : donation.name}</td>
                  <td className="px-4 py-3">{donation.campaign?.title ?? "General"}</td>
                  <td className="px-4 py-3">{formatMoney(donation.amount)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {reports.length > 0 && (
          <div className="mt-14 grid gap-4 md:grid-cols-2">
            {reports.map((report) => (
              <article key={report.id} className="rounded-3xl border border-line p-6">
                <p className="text-sm text-orange-deep">{report.year}</p>
                <h2 className="mt-1 font-display text-2xl text-navy">{report.title}</h2>
                <p className="mt-3 text-sm leading-7 text-muted">{report.summary}</p>
                {report.fileUrl && (
                  <a href={report.fileUrl} className="mt-4 inline-block text-sm font-semibold text-navy" target="_blank" rel="noreferrer">
                    Open report file
                  </a>
                )}
              </article>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
