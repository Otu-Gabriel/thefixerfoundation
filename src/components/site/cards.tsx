import Link from "next/link";
import { SafeImage } from "@/components/site/safe-image";
import { formatDate, formatMoney } from "@/lib/format";

export function ProgramCard({
  program,
}: {
  program: { slug: string; title: string; summary: string; image: string; category: string; location: string };
}) {
  return (
    <Link href={`/programs/${program.slug}`} className="group overflow-hidden rounded-2xl border border-line bg-white shadow-card">
      <div className="relative aspect-[16/10]">
        <SafeImage src={program.image} alt="" className="object-cover transition duration-500 group-hover:scale-105" />
      </div>
      <div className="p-4">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-orange">{program.category}</p>
        <h3 className="mt-1.5 font-display text-lg text-navy">{program.title}</h3>
        <p className="mt-1.5 line-clamp-3 text-sm leading-6 text-muted">{program.summary}</p>
        <p className="mt-3 text-sm font-medium text-navy">{program.location}</p>
      </div>
    </Link>
  );
}

export function StoryCard({
  story,
}: {
  story: { slug: string; title: string; excerpt: string; image: string; category: string; publishedAt: Date };
}) {
  return (
    <Link href={`/stories/${story.slug}`} className="group grid overflow-hidden rounded-2xl border border-line bg-white shadow-sm sm:grid-cols-[140px_1fr]">
      <div className="relative min-h-28">
        <SafeImage src={story.image} alt="" />
      </div>
      <div className="p-4">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-orange">{story.category}</p>
        <h3 className="mt-1.5 font-display text-lg text-navy group-hover:text-orange-deep">{story.title}</h3>
        <p className="mt-2 line-clamp-2 text-sm leading-6 text-muted">{story.excerpt}</p>
        <p className="mt-3 text-xs text-muted">{formatDate(story.publishedAt)}</p>
      </div>
    </Link>
  );
}

export function CampaignCard({
  campaign,
  raised,
}: {
  campaign: { slug: string; title: string; summary: string; image: string; goalAmount: number; endsAt: Date | null };
  raised: number;
}) {
  const pct = campaign.goalAmount > 0 ? Math.min(100, Math.round((raised / campaign.goalAmount) * 100)) : 0;
  return (
    <article className="overflow-hidden rounded-2xl border border-line bg-white shadow-card">
      <div className="relative aspect-[16/9]">
        <SafeImage src={campaign.image} alt="" />
      </div>
      <div className="p-4">
        <h3 className="font-display text-lg text-navy">{campaign.title}</h3>
        <p className="mt-2 text-sm leading-6 text-muted">{campaign.summary}</p>
        <div className="mt-4 h-2 overflow-hidden rounded-full bg-sand">
          <div className="h-full rounded-full bg-orange" style={{ width: `${pct}%` }} />
        </div>
        <p className="mt-2 text-sm text-navy">
          {formatMoney(raised)} of {formatMoney(campaign.goalAmount)} · {pct}%
        </p>
        {campaign.endsAt && <p className="mt-1 text-xs text-muted">Closes {formatDate(campaign.endsAt)}</p>}
        <Link href={`/campaigns/${campaign.slug}`} className="btn-navy mt-4 px-4 py-2">
          View appeal
        </Link>
      </div>
    </article>
  );
}
