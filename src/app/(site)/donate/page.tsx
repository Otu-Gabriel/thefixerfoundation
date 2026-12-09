import type { Metadata } from "next";
import { DonateForm } from "@/components/site/forms";
import { PageHero } from "@/components/site/page-hero";
import { prisma } from "@/lib/prisma";
import { getSettings } from "@/lib/queries";

export const metadata: Metadata = { title: "Donate" };

export default async function DonatePage({ searchParams }: { searchParams: Promise<{ campaign?: string }> }) {
  const { campaign } = await searchParams;
  const [settings, campaigns] = await Promise.all([
    getSettings(),
    prisma.campaign.findMany({ where: { status: "PUBLISHED" }, orderBy: { title: "asc" }, select: { id: true, title: true, slug: true } }),
  ]);
  if (!settings) return null;
  const preset = campaigns.find((item) => item.slug === campaign)?.id;

  return (
    <>
      <PageHero eyebrow="Donate" title="Be the fix" description="Gifts are taken in Ghana cedis through Paystack. Card, bank, and mobile money are available on the payment page." />
      <section className="container-page grid gap-10 py-14 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="space-y-4 text-sm leading-7 text-muted">
          <p>Every completed gift is stored with a reference you can keep. The public accountability page shows totals and, unless you choose anonymity, your name.</p>
          <p>The finance ledger is separate. Officers post income and expenses there, then publish the lines they are ready to stand behind.</p>
          <p>Questions about a gift: {settings.email}.</p>
        </div>
        <DonateForm campaigns={campaigns} presetCampaign={preset} note={settings.givingNote} />
      </section>
    </>
  );
}
