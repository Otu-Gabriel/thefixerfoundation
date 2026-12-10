import type { Metadata } from "next";
import { CampaignCard } from "@/components/site/cards";
import { PageHero } from "@/components/site/page-hero";
import { prisma } from "@/lib/prisma";
import { campaignTotals } from "@/lib/queries";

export const metadata: Metadata = { title: "Campaigns" };

export default async function CampaignsPage() {
  const campaigns = await prisma.campaign.findMany({ where: { status: "PUBLISHED" }, orderBy: { createdAt: "desc" } });
  const raised = await campaignTotals(campaigns.map((item) => item.id));
  return (
    <>
      <PageHero eyebrow="Campaigns" title="Appeals you can fund directly" description="Each bar is filled only by gifts Paystack or the finance team have marked as received." />
      <section className="container-page grid gap-4 py-14 md:grid-cols-2 lg:grid-cols-3">
        {campaigns.map((campaign) => (
          <CampaignCard key={campaign.id} campaign={campaign} raised={raised[campaign.id] ?? 0} />
        ))}
      </section>
    </>
  );
}
