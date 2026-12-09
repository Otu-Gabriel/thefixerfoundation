import { prisma } from "@/lib/prisma";
import { toPublicSettings } from "@/lib/settings";

export async function getSettings() {
  const row = await prisma.siteSetting.findUnique({ where: { id: 1 } });
  return row ? toPublicSettings(row) : null;
}

export async function campaignTotals(ids: string[]) {
  const map: Record<string, number> = {};
  if (!ids.length) return map;
  const rows = await prisma.donation.groupBy({
    by: ["campaignId"],
    where: { status: "SUCCESS", campaignId: { in: ids } },
    _sum: { amount: true },
  });
  for (const row of rows) {
    if (row.campaignId) map[row.campaignId] = row._sum.amount ?? 0;
  }
  return map;
}

export async function getHome() {
  const [programs, stats, story, events, testimonials, partners, campaigns] = await Promise.all([
    prisma.program.findMany({
      where: { status: "PUBLISHED" },
      orderBy: [{ featured: "desc" }, { sortOrder: "asc" }],
      take: 4,
    }),
    prisma.impactStat.findMany({ orderBy: { sortOrder: "asc" } }),
    prisma.story.findFirst({ where: { status: "PUBLISHED" }, orderBy: [{ featured: "desc" }, { publishedAt: "desc" }] }),
    prisma.event.findMany({
      where: { status: "PUBLISHED", startsAt: { gte: new Date() } },
      orderBy: { startsAt: "asc" },
      take: 3,
    }),
    prisma.testimonial.findMany({ orderBy: { sortOrder: "asc" }, take: 3 }),
    prisma.partner.findMany({ orderBy: { sortOrder: "asc" } }),
    prisma.campaign.findMany({ where: { status: "PUBLISHED" }, orderBy: { createdAt: "desc" }, take: 2 }),
  ]);
  const raised = await campaignTotals(campaigns.map((item) => item.id));
  return { programs, stats, story, events, testimonials, partners, campaigns, raised };
}
