import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BrandRule } from "@/components/logo";
import { CampaignCard, ProgramCard } from "@/components/site/cards";
import { SafeImage } from "@/components/site/safe-image";
import { getHome, getSettings } from "@/lib/queries";
import { excerptAtSentence, formatDate, initials } from "@/lib/format";

export default async function HomePage() {
  const [settings, home] = await Promise.all([getSettings(), getHome()]);
  if (!settings) return null;
  const story = home.story;

  return (
    <>
      <section className="bg-sand">
        <div className="container-page grid items-center gap-10 py-14 lg:grid-cols-[1.05fr_0.95fr] lg:py-20">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-orange">{settings.heroEyebrow}</p>
            <h1 className="mt-3 font-display text-4xl leading-tight text-navy sm:text-5xl">{settings.heroTitle}</h1>
            <BrandRule className="mt-6 w-40" />
            <p className="mt-6 max-w-xl text-lg leading-8 text-muted">{settings.heroSubtitle}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/donate" className="btn-primary">
                Donate
              </Link>
              <Link href="/programs" className="btn-navy">
                See the work
              </Link>
              <Link href="/volunteer" className="btn-line">
                Volunteer
              </Link>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -left-4 -top-4 h-full w-full rounded-[2rem] bg-orange/80" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] sm:aspect-[5/4]">
              <SafeImage src={settings.heroImage} alt="Young people learning together" priority />
            </div>
          </div>
        </div>
      </section>

      <section className="container-page py-16">
        <div className="grid gap-6 md:grid-cols-3">
          <ExcerptCard title="Mission" text={settings.mission} href="/about#mission" more="Learn more" />
          <ExcerptCard title="Vision" text={settings.vision} href="/about#vision" more="Learn more" />
          <ExcerptCard
            title="Core values"
            text={settings.values
              .filter((value) => value.title || value.text)
              .map((value) => (value.text ? `${value.title}. ${value.text}` : value.title))
              .join(" ")}
            href="/about#core-values"
            more="View more"
          />
        </div>
      </section>

      {home.programs.length > 0 && (
        <section className="bg-sand py-16">
          <div className="container-page">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-orange">Programs</p>
                <h2 className="mt-2 font-display text-3xl text-navy">Where the work happens</h2>
              </div>
              <Link href="/programs" className="inline-flex items-center gap-2 text-sm font-semibold text-navy">
                All programs <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {home.programs.map((program) => (
                <ProgramCard key={program.id} program={program} />
              ))}
            </div>
          </div>
        </section>
      )}

      {home.stats.length > 0 && (
        <section className="bg-navy py-14 text-white">
          <div className="container-page grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {home.stats.map((stat) => (
              <div key={stat.id}>
                <p className="font-display text-3xl text-orange">
                  {stat.value}
                  {stat.suffix}
                </p>
                <p className="mt-2 text-sm text-white/75">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {story && (
        <section className="container-page grid items-center gap-10 py-16 lg:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem]">
            <SafeImage src={story.image} alt="" />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-orange">Story</p>
            <h2 className="mt-2 font-display text-3xl text-navy">{story.title}</h2>
            <p className="mt-4 leading-8 text-muted">{story.excerpt}</p>
            <Link href={`/stories/${story.slug}`} className="btn-navy mt-6">
              Read the story
            </Link>
          </div>
        </section>
      )}

      {home.campaigns.length > 0 && (
        <section className="bg-sand py-16">
          <div className="container-page">
            <div className="flex items-end justify-between gap-4">
              <h2 className="font-display text-3xl text-navy">Open appeals</h2>
              <Link href="/campaigns" className="text-sm font-semibold text-navy">
                All campaigns
              </Link>
            </div>
            <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {home.campaigns.map((campaign) => (
                <CampaignCard key={campaign.id} campaign={campaign} raised={home.raised[campaign.id] ?? 0} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="container-page grid gap-4 py-16 md:grid-cols-3">
        {[
          ["Give", "Fund a class, a health day, or a skills cohort.", "/donate"],
          ["Volunteer", "Bring a Saturday, a skill, or a steady hour.", "/volunteer"],
          ["Partner", "Bring your organisation alongside the work.", "/partners"],
        ].map(([title, text, href]) => (
          <Link key={title} href={href} className="rounded-2xl border border-line p-4 transition hover:-translate-y-0.5 hover:shadow-card">
            <h2 className="font-display text-2xl text-navy">{title}</h2>
            <p className="mt-3 text-sm leading-7 text-muted">{text}</p>
            <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-orange-deep">
              Start <ArrowRight className="h-4 w-4" />
            </span>
          </Link>
        ))}
      </section>

      {home.events.length > 0 && (
        <section className="bg-navy py-16 text-white">
          <div className="container-page">
            <h2 className="font-display text-3xl">Coming up</h2>
            <div className="mt-8 grid gap-4">
              {home.events.map((event) => (
                <Link key={event.id} href={`/events/${event.slug}`} className="grid gap-2 rounded-3xl border border-white/10 px-5 py-4 sm:grid-cols-[180px_1fr] hover:bg-white/5">
                  <p className="text-orange">{formatDate(event.startsAt)}</p>
                  <div>
                    <h3 className="text-lg font-semibold">{event.title}</h3>
                    <p className="text-sm text-white/70">{event.location}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {home.testimonials.length > 0 && (
        <section className="container-page py-16">
          <h2 className="font-display text-3xl text-navy">What people say</h2>
          <div className="mt-8 grid gap-4 lg:grid-cols-3">
            {home.testimonials.map((item) => (
              <figure key={item.id} className="rounded-2xl bg-sand p-4">
                <blockquote className="font-display text-lg leading-7 text-navy">“{item.quote}”</blockquote>
                <figcaption className="mt-5 flex items-center gap-3 text-sm">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-navy text-xs font-semibold text-white">{initials(item.name)}</span>
                  <span>
                    <span className="block font-semibold text-navy">{item.name}</span>
                    <span className="text-muted">{item.role}</span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      {home.partners.length > 0 && (
        <section className="border-t border-line py-12">
          <div className="container-page">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">Alongside us</p>
            <div className="mt-5 flex flex-wrap gap-3">
              {home.partners.map((partner) => (
                <span key={partner.id} className="rounded-full border border-line px-4 py-2 text-sm font-medium text-navy">
                  {partner.name}
                </span>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}

function ExcerptCard({ title, text, href, more }: { title: string; text: string; href: string; more: string }) {
  const clean = text.trim();
  if (!clean) return null;
  const excerpt = excerptAtSentence(clean, 150);
  return (
    <article className="rounded-2xl border border-line p-4">
      <h2 className="font-display text-xl text-navy">{title}</h2>
      <p className="mt-3 text-sm leading-7 text-muted">
        {excerpt.text}{" "}
        <Link href={href} className="font-semibold text-orange-deep">
          {excerpt.truncated ? `… ${more}` : more}
        </Link>
      </p>
    </article>
  );
}
