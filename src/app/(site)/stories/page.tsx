import type { Metadata } from "next";
import { StoryCard } from "@/components/site/cards";
import { PageHero } from "@/components/site/page-hero";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = { title: "Stories" };

export default async function StoriesPage() {
  const stories = await prisma.story.findMany({ where: { status: "PUBLISHED" }, orderBy: { publishedAt: "desc" } });
  return (
    <>
      <PageHero eyebrow="Stories" title="Notes from the work" description="Short accounts of classes, clinics, and cohorts. Replace these with consented stories before you publish widely." />
      <section className="container-page grid gap-5 py-14">
        {stories.map((story) => (
          <StoryCard key={story.id} story={story} />
        ))}
      </section>
    </>
  );
}
