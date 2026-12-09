import { prisma } from "@/lib/prisma";
import { slugify } from "@/lib/format";

type Kind = "program" | "story" | "event" | "campaign";

async function taken(kind: Kind, slug: string, currentId?: string) {
  if (kind === "program") {
    const found = await prisma.program.findUnique({ where: { slug } });
    return Boolean(found && found.id !== currentId);
  }
  if (kind === "story") {
    const found = await prisma.story.findUnique({ where: { slug } });
    return Boolean(found && found.id !== currentId);
  }
  if (kind === "event") {
    const found = await prisma.event.findUnique({ where: { slug } });
    return Boolean(found && found.id !== currentId);
  }
  const found = await prisma.campaign.findUnique({ where: { slug } });
  return Boolean(found && found.id !== currentId);
}

export async function uniqueSlug(kind: Kind, desired: string, currentId?: string) {
  const base = slugify(desired) || "item";
  let slug = base;
  let index = 2;
  while (await taken(kind, slug, currentId)) {
    slug = `${base}-${index++}`;
  }
  return slug;
}
