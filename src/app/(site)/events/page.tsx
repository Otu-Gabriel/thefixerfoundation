import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/site/page-hero";
import { formatWhen } from "@/lib/format";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = { title: "Events" };

function monthKey(date: Date) {
  return `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, "0")}`;
}

export default async function EventsPage({ searchParams }: { searchParams: Promise<{ month?: string }> }) {
  const { month } = await searchParams;
  const now = new Date();
  const [year, monthNumber] = (month && /^\d{4}-\d{2}$/.test(month) ? month : monthKey(now)).split("-").map(Number);
  const start = new Date(Date.UTC(year, monthNumber - 1, 1));
  const end = new Date(Date.UTC(year, monthNumber, 1));
  const events = await prisma.event.findMany({
    where: { status: "PUBLISHED", startsAt: { gte: start, lt: end } },
    orderBy: { startsAt: "asc" },
  });
  const byDay = new Map<number, typeof events>();
  for (const event of events) {
    const day = event.startsAt.getUTCDate();
    byDay.set(day, [...(byDay.get(day) ?? []), event]);
  }
  const firstWeekday = start.getUTCDay();
  const days = new Date(Date.UTC(year, monthNumber, 0)).getUTCDate();
  const cells: Array<number | null> = [...Array(firstWeekday).fill(null), ...Array.from({ length: days }, (_, index) => index + 1)];
  while (cells.length % 7) cells.push(null);
  const prev = new Date(Date.UTC(year, monthNumber - 2, 1));
  const next = new Date(Date.UTC(year, monthNumber, 1));
  const label = start.toLocaleDateString("en-GB", { month: "long", year: "numeric", timeZone: "UTC" });

  return (
    <>
      <PageHero eyebrow="Events" title="Show up" description="Workshops, health days, and open hours. Times are in Ghana." />
      <section className="container-page py-14">
        <div className="flex items-center justify-between gap-4">
          <h2 className="font-display text-3xl text-navy">{label}</h2>
          <div className="flex gap-2">
            <Link className="btn-line px-4 py-2" href={`/events?month=${monthKey(prev)}`}>
              Previous
            </Link>
            <Link className="btn-line px-4 py-2" href={`/events?month=${monthKey(next)}`}>
              Next
            </Link>
          </div>
        </div>
        <div className="mt-6 grid grid-cols-7 gap-2 text-center text-xs font-semibold uppercase tracking-wide text-muted">
          {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
            <div key={day}>{day}</div>
          ))}
        </div>
        <div className="mt-2 grid grid-cols-7 gap-2">
          {cells.map((day, index) => (
            <div key={`${day}-${index}`} className="min-h-16 rounded-2xl border border-line p-2 text-sm sm:min-h-24">
              {day && (
                <>
                  <span className="font-medium text-navy">{day}</span>
                  {byDay.has(day) && <span className="mt-2 block h-2 w-2 rounded-full bg-orange" />}
                </>
              )}
            </div>
          ))}
        </div>
        <div className="mt-8 grid gap-4">
          {events.length === 0 && <p className="text-muted">Nothing is scheduled this month.</p>}
          {events.map((event) => (
            <Link key={event.id} href={`/events/${event.slug}`} className="rounded-3xl border border-line p-5 hover:border-orange">
              <p className="text-sm text-orange-deep">{formatWhen(event.startsAt)}</p>
              <h3 className="mt-1 font-display text-2xl text-navy">{event.title}</h3>
              <p className="mt-2 text-sm text-muted">{event.summary}</p>
              <p className="mt-2 text-sm font-medium text-navy">{event.location}</p>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
