import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/site/page-hero";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = { title: "Search" };

export default async function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const q = (await searchParams).q?.trim() ?? "";
  const contains = { contains: q, mode: "insensitive" as const };
  const [programs, stories, events, campaigns, faqs] = q
    ? await Promise.all([
        prisma.program.findMany({ where: { status: "PUBLISHED", OR: [{ title: contains }, { summary: contains }] }, take: 8 }),
        prisma.story.findMany({ where: { status: "PUBLISHED", OR: [{ title: contains }, { excerpt: contains }] }, take: 8 }),
        prisma.event.findMany({ where: { status: "PUBLISHED", OR: [{ title: contains }, { summary: contains }] }, take: 8 }),
        prisma.campaign.findMany({ where: { status: "PUBLISHED", OR: [{ title: contains }, { summary: contains }] }, take: 8 }),
        prisma.faq.findMany({ where: { OR: [{ question: contains }, { answer: contains }] }, take: 8 }),
      ])
    : [[], [], [], [], []];

  const groups = [
    ["Programs", programs.map((item) => ({ href: `/programs/${item.slug}`, title: item.title }))],
    ["Stories", stories.map((item) => ({ href: `/stories/${item.slug}`, title: item.title }))],
    ["Events", events.map((item) => ({ href: `/events/${item.slug}`, title: item.title }))],
    ["Campaigns", campaigns.map((item) => ({ href: `/campaigns/${item.slug}`, title: item.title }))],
    ["FAQ", faqs.map((item) => ({ href: "/faq", title: item.question }))],
  ] as const;

  return (
    <>
      <PageHero eyebrow="Search" title={q ? `Results for “${q}”` : "Search the site"} />
      <section className="container-page py-14">
        <form action="/search" className="flex gap-3">
          <input name="q" defaultValue={q} className="field" placeholder="Programs, stories, events" />
          <button className="btn-navy">Search</button>
        </form>
        <div className="mt-8 space-y-8">
          {q && groups.every((group) => group[1].length === 0) && <p className="text-muted">Nothing matched.</p>}
          {groups.map(([label, items]) =>
            items.length ? (
              <div key={label}>
                <h2 className="font-display text-2xl text-navy">{label}</h2>
                <ul className="mt-3 space-y-2">
                  {items.map((item) => (
                    <li key={item.href + item.title}>
                      <Link href={item.href} className="text-navy underline-offset-4 hover:underline">
                        {item.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null,
          )}
        </div>
      </section>
    </>
  );
}
