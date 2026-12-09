import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero, Prose } from "@/components/site/page-hero";
import { SafeImage } from "@/components/site/safe-image";
import { formatWhen } from "@/lib/format";
import { prisma } from "@/lib/prisma";
import Link from "next/link";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const event = await prisma.event.findUnique({ where: { slug } });
  return { title: event?.title ?? "Event" };
}

export default async function EventPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const event = await prisma.event.findUnique({ where: { slug } });
  if (!event || event.status !== "PUBLISHED") notFound();

  return (
    <>
      <PageHero eyebrow="Event" title={event.title} description={event.summary} />
      <article className="container-page grid gap-8 py-14 lg:grid-cols-[1.1fr_0.8fr]">
        <Prose text={event.body} />
        <aside className="space-y-4">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl">
            <SafeImage src={event.image} alt="" />
          </div>
          <p className="text-sm text-navy">{formatWhen(event.startsAt)}{event.endsAt ? ` – ${formatWhen(event.endsAt)}` : ""}</p>
          <p className="text-sm text-muted">{event.location}</p>
          <Link href="/volunteer" className="btn-primary">
            Offer to help
          </Link>
        </aside>
      </article>
    </>
  );
}
