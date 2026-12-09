import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero, Prose } from "@/components/site/page-hero";
import { SafeImage } from "@/components/site/safe-image";
import { prisma } from "@/lib/prisma";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const program = await prisma.program.findUnique({ where: { slug } });
  return { title: program?.title ?? "Program" };
}

export default async function ProgramPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const program = await prisma.program.findUnique({ where: { slug } });
  if (!program || program.status !== "PUBLISHED") notFound();

  return (
    <>
      <PageHero eyebrow={program.category} title={program.title} description={program.summary} />
      <article className="container-page grid gap-10 py-14 lg:grid-cols-[1.1fr_0.8fr]">
        <Prose text={program.body} />
        <aside>
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl">
            <SafeImage src={program.image} alt="" />
          </div>
          <p className="mt-4 text-sm text-muted">{program.location}</p>
          <Link href="/donate" className="btn-primary mt-6">
            Support this work
          </Link>
        </aside>
      </article>
    </>
  );
}
