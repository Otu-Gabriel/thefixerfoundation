import type { Metadata } from "next";
import { PageHero } from "@/components/site/page-hero";
import { SafeImage } from "@/components/site/safe-image";
import { initials } from "@/lib/format";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = { title: "Team" };

function PersonCard({ person }: { person: { id: string; name: string; role: string; bio: string; image: string; email: string } }) {
  return (
    <article className="rounded-2xl border border-line p-4">
      <div className="grid aspect-[5/4] place-items-center overflow-hidden rounded-xl bg-navy font-display text-3xl text-white">
        {person.image ? <div className="relative h-full w-full"><SafeImage src={person.image} alt="" /></div> : initials(person.name)}
      </div>
      <h2 className="mt-3 font-display text-lg text-navy">{person.name}</h2>
      <p className="text-sm font-medium text-orange-deep">{person.role}</p>
      <p className="mt-3 text-sm leading-7 text-muted">{person.bio}</p>
      {person.email && (
        <a href={`mailto:${person.email}`} className="mt-3 inline-block text-sm font-semibold text-navy">
          {person.email}
        </a>
      )}
    </article>
  );
}

export default async function TeamPage() {
  const people = await prisma.teamMember.findMany({ orderBy: { sortOrder: "asc" } });
  const staff = people.filter((person) => !person.board);
  const board = people.filter((person) => person.board);

  return (
    <>
      <PageHero eyebrow="Team" title="The people accountable for the work" description="Names below are sample leadership so the page has a shape. Replace them, and upload real photos, before launch." />
      <section className="container-page py-14">
        <h2 className="font-display text-2xl text-navy">Staff</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {staff.map((person) => (
            <PersonCard key={person.id} person={person} />
          ))}
        </div>
        <h2 className="mt-14 font-display text-2xl text-navy">Board</h2>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {board.map((person) => (
            <PersonCard key={person.id} person={person} />
          ))}
        </div>
      </section>
    </>
  );
}
