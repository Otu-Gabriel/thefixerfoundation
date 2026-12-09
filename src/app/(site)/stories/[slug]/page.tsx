import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero, Prose } from "@/components/site/page-hero";
import { SafeImage } from "@/components/site/safe-image";
import { formatDate } from "@/lib/format";
import { prisma } from "@/lib/prisma";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const story = await prisma.story.findUnique({ where: { slug } });
  return { title: story?.title ?? "Story" };
}

export default async function StoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const story = await prisma.story.findUnique({ where: { slug } });
  if (!story || story.status !== "PUBLISHED") notFound();

  return (
    <>
      <PageHero eyebrow={story.category} title={story.title} description={story.excerpt} />
      <article className="container-page max-w-3xl py-14">
        <div className="relative mb-8 aspect-[16/9] overflow-hidden rounded-3xl">
          <SafeImage src={story.image} alt="" priority />
        </div>
        <p className="text-sm text-muted">
          {story.author} · {formatDate(story.publishedAt)}
        </p>
        <div className="mt-6">
          <Prose text={story.body} />
        </div>
      </article>
    </>
  );
}
