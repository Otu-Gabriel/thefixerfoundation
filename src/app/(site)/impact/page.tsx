import type { Metadata } from "next";
import { PageHero, Prose } from "@/components/site/page-hero";
import { StoryCard } from "@/components/site/cards";
import { prisma } from "@/lib/prisma";
import { getSettings } from "@/lib/queries";
import Link from "next/link";

export const metadata: Metadata = { title: "Impact" };

export default async function ImpactPage() {
  const [settings, stats, stories] = await Promise.all([
    getSettings(),
    prisma.impactStat.findMany({ orderBy: { sortOrder: "asc" } }),
    prisma.story.findMany({ where: { status: "PUBLISHED" }, orderBy: { publishedAt: "desc" }, take: 3 }),
  ]);
  if (!settings) return null;

  return (
    <>
      <PageHero eyebrow="Impact" title="What the work adds up to" description={settings.impactIntro} />
      <section className="container-page py-14">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <article key={stat.id} className="rounded-2xl bg-navy p-4 text-white">
              <p className="font-display text-3xl text-orange">
                {stat.value}
                {stat.suffix}
              </p>
              <p className="mt-2 text-sm text-white/75">{stat.label}</p>
            </article>
          ))}
        </div>
        <div className="mt-10 max-w-3xl">
          <Prose text={settings.impactIntro} />
        </div>
        <Link href="/accountability" className="btn-navy mt-8">
          See the accounts
        </Link>
      </section>
      <section className="bg-sand py-14">
        <div className="container-page grid gap-5">
          {stories.map((story) => (
            <StoryCard key={story.id} story={story} />
          ))}
        </div>
      </section>
    </>
  );
}
