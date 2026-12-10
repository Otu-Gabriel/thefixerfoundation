import type { Metadata } from "next";
import { ProgramCard } from "@/components/site/cards";
import { PageHero } from "@/components/site/page-hero";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = { title: "Programs" };

export default async function ProgramsPage() {
  const programs = await prisma.program.findMany({ where: { status: "PUBLISHED" }, orderBy: { sortOrder: "asc" } });
  return (
    <>
      <PageHero eyebrow="Programs" title="Practical help, close to home" description="Skills, school support, health days, and livelihoods across Ghana and beyond." />
      <section className="container-page py-14">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {programs.map((program) => (
            <ProgramCard key={program.id} program={program} />
          ))}
        </div>
      </section>
    </>
  );
}
