import type { Metadata } from "next";
import { PageHero, Prose } from "@/components/site/page-hero";
import { SafeImage } from "@/components/site/safe-image";
import { prisma } from "@/lib/prisma";
import { getSettings } from "@/lib/queries";
import { initials } from "@/lib/format";
import Link from "next/link";

export const metadata: Metadata = { title: "About" };

export default async function AboutPage() {
  const [settings, team] = await Promise.all([
    getSettings(),
    prisma.teamMember.findMany({ orderBy: [{ board: "asc" }, { sortOrder: "asc" }], take: 4 }),
  ]);
  if (!settings) return null;

  return (
    <>
      <PageHero eyebrow="About" title={settings.name} description={settings.tagline} />
      <section className="container-page grid items-center gap-10 py-16 lg:grid-cols-2">
        <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem]">
          <SafeImage src={settings.aboutImage} alt="" />
        </div>
        <div>
          <h2 className="font-display text-3xl text-navy">Who we are</h2>
          <div className="mt-4">
            <Prose text={settings.about} />
          </div>
        </div>
      </section>
      <section className="bg-sand py-16">
        <div className="container-page grid gap-8 lg:grid-cols-2">
          <article>
            <h2 className="font-display text-3xl text-navy">Our story</h2>
            <div className="mt-4">
              <Prose text={settings.history} />
            </div>
          </article>
          <div className="grid gap-4">
            <article id="mission" className="scroll-mt-28 rounded-3xl bg-white p-6">
              <h2 className="font-display text-2xl text-navy">Mission</h2>
              <p className="mt-3 whitespace-pre-line leading-7 text-muted">{settings.mission}</p>
            </article>
            <article id="vision" className="scroll-mt-28 rounded-3xl bg-navy p-6 text-white">
              <h2 className="font-display text-2xl">Vision</h2>
              <p className="mt-3 whitespace-pre-line leading-7 text-white/75">{settings.vision}</p>
            </article>
          </div>
        </div>
        {settings.values.length > 0 && (
          <div id="core-values" className="container-page mt-14 scroll-mt-28">
            <h2 className="font-display text-3xl text-navy">Core values</h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {settings.values.map((value) => (
                <article key={value.title} className="rounded-3xl bg-white p-6">
                  <h3 className="font-display text-2xl text-navy">{value.title}</h3>
                  <p className="mt-2 whitespace-pre-line text-sm leading-7 text-muted">{value.text}</p>
                </article>
              ))}
            </div>
          </div>
        )}
      </section>
      {team.length > 0 && (
        <section className="bg-sand py-16">
          <div className="container-page">
            <div className="flex items-end justify-between">
              <h2 className="font-display text-3xl text-navy">People</h2>
              <Link href="/team" className="text-sm font-semibold text-navy">
                Full team
              </Link>
            </div>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {team.map((person) => (
                <article key={person.id} className="rounded-3xl bg-white p-4">
                  <div className="grid aspect-square place-items-center overflow-hidden rounded-2xl bg-navy text-3xl text-white">
                    {person.image ? <div className="relative h-full w-full"><SafeImage src={person.image} alt="" /></div> : initials(person.name)}
                  </div>
                  <h3 className="mt-3 font-semibold text-navy">{person.name}</h3>
                  <p className="text-sm text-muted">{person.role}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
