import type { Metadata } from "next";
import { PageHero } from "@/components/site/page-hero";
import { prisma } from "@/lib/prisma";
import Link from "next/link";

export const metadata: Metadata = { title: "Partners" };

export default async function PartnersPage() {
  const partners = await prisma.partner.findMany({ orderBy: { sortOrder: "asc" } });
  return (
    <>
      <PageHero eyebrow="Partners" title="Work with us" description="Companies, schools, and churches already sit beside this work. There is room for more." />
      <section className="container-page grid gap-4 py-14 md:grid-cols-2">
        {partners.map((partner) => (
          <article key={partner.id} className="rounded-2xl border border-line p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-orange">{partner.tier}</p>
            <h2 className="mt-1.5 font-display text-lg text-navy">{partner.name}</h2>
            <p className="mt-3 text-sm leading-7 text-muted">{partner.summary}</p>
            {partner.website && (
              <a href={partner.website} className="mt-4 inline-block text-sm font-semibold text-navy" target="_blank" rel="noreferrer">
                Visit site
              </a>
            )}
          </article>
        ))}
      </section>
      <section className="container-page pb-4">
        <Link href="/contact" className="btn-navy">
          Talk about a partnership
        </Link>
      </section>
    </>
  );
}
