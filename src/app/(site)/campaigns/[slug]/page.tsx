import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero, Prose } from "@/components/site/page-hero";
import { ProgramGallery } from "@/components/site/program-gallery";
import { formatMoney } from "@/lib/format";
import { prisma } from "@/lib/prisma";
import { campaignTotals } from "@/lib/queries";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const campaign = await prisma.campaign.findUnique({ where: { slug } });
  return { title: campaign?.title ?? "Campaign" };
}

export default async function CampaignPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const campaign = await prisma.campaign.findUnique({ where: { slug }, include: { images: { orderBy: { sortOrder: "asc" } } } });
  if (!campaign || campaign.status !== "PUBLISHED") notFound();
  const raisedMap = await campaignTotals([campaign.id]);
  const raised = raisedMap[campaign.id] ?? 0;
  const pct = campaign.goalAmount > 0 ? Math.min(100, Math.round((raised / campaign.goalAmount) * 100)) : 0;
  const photos = [{ src: campaign.image, caption: "" }, ...campaign.images.map((photo) => ({ src: photo.image, caption: photo.caption }))];

  return (
    <>
      <PageHero eyebrow="Campaign" title={campaign.title} description={campaign.summary} />
      <article className="container-page grid gap-10 py-14 lg:grid-cols-[1.1fr_0.8fr]">
        <div>
          <ProgramGallery photos={photos} />
          <div className="mt-6">
            <Prose text={campaign.body} />
          </div>
        </div>
        <aside className="h-fit rounded-2xl border border-line p-4">
          <p className="font-display text-3xl text-navy">{pct}%</p>
          <p className="mt-2 text-sm text-muted">
            {formatMoney(raised)} raised of {formatMoney(campaign.goalAmount)}
          </p>
          <div className="mt-4 h-2 overflow-hidden rounded-full bg-sand">
            <div className="h-full bg-orange" style={{ width: `${pct}%` }} />
          </div>
          <Link href={`/donate?campaign=${campaign.slug}`} className="btn-primary mt-6 w-full">
            Donate to this appeal
          </Link>
        </aside>
      </article>
    </>
  );
}
