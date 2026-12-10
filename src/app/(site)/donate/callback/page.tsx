import type { Metadata } from "next";
import Link from "next/link";
import { formatMoney, formatWhen } from "@/lib/format";
import { confirmDonation } from "@/lib/paystack";

export const metadata: Metadata = { title: "Donation receipt" };

export default async function CallbackPage({ searchParams }: { searchParams: Promise<{ reference?: string; trxref?: string }> }) {
  const query = await searchParams;
  const reference = query.reference || query.trxref || "";
  const result = reference ? await confirmDonation(reference) : { ok: false as const, message: "Paystack did not return a reference." };

  return (
    <section className="container-page py-20">
      <div className="mx-auto max-w-lg rounded-3xl border border-line bg-white p-8 shadow-card">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-orange">{result.ok ? "Gift received" : "Not completed"}</p>
        <h1 className="mt-3 font-display text-3xl text-navy">{result.ok ? "Thank you" : "Payment not finished"}</h1>
        {result.ok ? (
          <dl className="mt-6 space-y-3 text-sm">
            <div className="flex justify-between gap-4">
              <dt className="text-muted">Amount</dt>
              <dd className="font-semibold text-navy">{formatMoney(result.donation.amount)}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-muted">Reference</dt>
              <dd className="font-semibold text-navy">{result.donation.reference}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-muted">Name</dt>
              <dd>{result.donation.anonymous ? "Anonymous" : result.donation.name}</dd>
            </div>
            {result.donation.paidAt && (
              <div className="flex justify-between gap-4">
                <dt className="text-muted">Paid</dt>
                <dd>{formatWhen(result.donation.paidAt)}</dd>
              </div>
            )}
          </dl>
        ) : (
          <p className="mt-4 text-muted">{result.message}</p>
        )}
        <div className="mt-8 flex gap-3">
          <Link href="/donate" className="btn-line">
            Give again
          </Link>
          <Link href="/accountability" className="btn-navy">
            See accountability
          </Link>
        </div>
      </div>
    </section>
  );
}
