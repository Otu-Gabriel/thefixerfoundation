"use server";

import { PublishStatus } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { logAudit } from "@/lib/audit";
import { requireUser } from "@/lib/auth";
import { cedisToPesewas, fromAccraInput } from "@/lib/format";
import { ActionState, flag, intOr, str } from "@/lib/form";
import { prisma } from "@/lib/prisma";
import { asValues } from "@/lib/settings";
import { uniqueSlug } from "@/lib/slug";

function photosOf(value: string) {
  try {
    const raw = JSON.parse(value || "[]") as unknown;
    if (!Array.isArray(raw)) return [];
    return raw
      .map((item) => {
        const photo = item as { url?: unknown; caption?: unknown };
        return {
          image: typeof photo.url === "string" ? photo.url.trim() : "",
          caption: typeof photo.caption === "string" ? photo.caption.trim().slice(0, 180) : "",
        };
      })
      .filter((photo) => photo.image.startsWith("https://"))
      .slice(0, 24);
  } catch {
    return [];
  }
}

function statusOf(value: string): PublishStatus {
  return value === "DRAFT" ? "DRAFT" : "PUBLISHED";
}

function touch() {
  revalidatePath("/", "layout");
}

export async function saveSettings(_state: ActionState, fd: FormData): Promise<ActionState> {
  const user = await requireUser(["ADMIN", "EDITOR"]);
  const phones = [str(fd, "phone1"), str(fd, "phone2"), str(fd, "phone3")].filter(Boolean);
  const values = [1, 2, 3, 4]
    .map((index) => ({ title: str(fd, `valueTitle${index}`), text: str(fd, `valueText${index}`) }))
    .filter((item) => item.title || item.text);
  if (!str(fd, "name") || !str(fd, "email")) return { error: "Name and email are required." };
  await prisma.siteSetting.upsert({
    where: { id: 1 },
    update: settingsData(fd, phones, values),
    create: { id: 1, ...settingsData(fd, phones, values) },
  });
  await logAudit(user, "update", "Settings", "1", "Updated site settings");
  touch();
  return { ok: true };
}

function settingsData(fd: FormData, phones: string[], values: ReturnType<typeof asValues>) {
  return {
    name: str(fd, "name"),
    tagline: str(fd, "tagline"),
    email: str(fd, "email"),
    phones,
    address: str(fd, "address"),
    website: str(fd, "website"),
    registrationNumber: str(fd, "registrationNumber"),
    heroEyebrow: str(fd, "heroEyebrow"),
    heroTitle: str(fd, "heroTitle"),
    heroSubtitle: str(fd, "heroSubtitle"),
    heroImage: str(fd, "heroImage"),
    aboutImage: str(fd, "aboutImage"),
    about: str(fd, "about"),
    history: str(fd, "history"),
    mission: str(fd, "mission"),
    vision: str(fd, "vision"),
    values,
    impactIntro: str(fd, "impactIntro"),
    givingNote: str(fd, "givingNote"),
    privacy: str(fd, "privacy"),
    terms: str(fd, "terms"),
    facebook: str(fd, "facebook"),
    instagram: str(fd, "instagram"),
    twitter: str(fd, "twitter"),
    linkedin: str(fd, "linkedin"),
    youtube: str(fd, "youtube"),
  };
}

export async function saveProgram(_state: ActionState, fd: FormData): Promise<ActionState> {
  const user = await requireUser(["ADMIN", "EDITOR"]);
  const id = str(fd, "id");
  const title = str(fd, "title");
  const summary = str(fd, "summary");
  const body = str(fd, "body");
  const image = str(fd, "image");
  const photos = photosOf(str(fd, "photos"));
  if (!title || !summary || !body || !image) return { error: "Title, summary, body, and image are required." };
  const slug = await uniqueSlug("program", str(fd, "slug") || title, id || undefined);
  const data = {
    title,
    slug,
    summary,
    body,
    image,
    location: str(fd, "location"),
    category: str(fd, "category") || "General",
    status: statusOf(str(fd, "status")),
    featured: flag(fd, "featured"),
    sortOrder: intOr(fd, "sortOrder"),
  };
  const saved = await prisma.$transaction(async (tx) => {
    const row = id ? await tx.program.update({ where: { id }, data }) : await tx.program.create({ data });
    await tx.programImage.deleteMany({ where: { programId: row.id } });
    if (photos.length) {
      await tx.programImage.createMany({
        data: photos.map((photo, index) => ({ programId: row.id, image: photo.image, caption: photo.caption, sortOrder: index })),
      });
    }
    return row;
  });
  await logAudit(user, id ? "update" : "create", "Program", saved.id, title);
  touch();
  redirect("/admin/programs");
}

export async function deleteProgram(id: string) {
  const user = await requireUser(["ADMIN", "EDITOR"]);
  const row = await prisma.program.delete({ where: { id } });
  await logAudit(user, "delete", "Program", id, row.title);
  touch();
}

export async function saveStory(_state: ActionState, fd: FormData): Promise<ActionState> {
  const user = await requireUser(["ADMIN", "EDITOR"]);
  const id = str(fd, "id");
  const title = str(fd, "title");
  const excerpt = str(fd, "excerpt");
  const body = str(fd, "body");
  const image = str(fd, "image");
  if (!title || !excerpt || !body || !image) return { error: "Title, excerpt, body, and image are required." };
  const slug = await uniqueSlug("story", str(fd, "slug") || title, id || undefined);
  const publishedAt = fromAccraInput(str(fd, "publishedAt")) ?? new Date();
  const data = {
    title,
    slug,
    excerpt,
    body,
    image,
    author: str(fd, "author") || "The Fixer Foundation",
    category: str(fd, "category") || "News",
    status: statusOf(str(fd, "status")),
    featured: flag(fd, "featured"),
    publishedAt,
  };
  const saved = id ? await prisma.story.update({ where: { id }, data }) : await prisma.story.create({ data });
  await logAudit(user, id ? "update" : "create", "Story", saved.id, title);
  touch();
  redirect("/admin/stories");
}

export async function deleteStory(id: string) {
  const user = await requireUser(["ADMIN", "EDITOR"]);
  const row = await prisma.story.delete({ where: { id } });
  await logAudit(user, "delete", "Story", id, row.title);
  touch();
}

export async function saveEvent(_state: ActionState, fd: FormData): Promise<ActionState> {
  const user = await requireUser(["ADMIN", "EDITOR"]);
  const id = str(fd, "id");
  const title = str(fd, "title");
  const startsAt = fromAccraInput(str(fd, "startsAt"));
  if (!title || !str(fd, "summary") || !str(fd, "image") || !startsAt) return { error: "Title, summary, image, and start time are required." };
  const slug = await uniqueSlug("event", str(fd, "slug") || title, id || undefined);
  const data = {
    title,
    slug,
    summary: str(fd, "summary"),
    body: str(fd, "body"),
    image: str(fd, "image"),
    location: str(fd, "location"),
    startsAt,
    endsAt: str(fd, "endsAt") ? fromAccraInput(str(fd, "endsAt")) : null,
    status: statusOf(str(fd, "status")),
  };
  const saved = id ? await prisma.event.update({ where: { id }, data }) : await prisma.event.create({ data });
  await logAudit(user, id ? "update" : "create", "Event", saved.id, title);
  touch();
  redirect("/admin/events");
}

export async function deleteEvent(id: string) {
  const user = await requireUser(["ADMIN", "EDITOR"]);
  const row = await prisma.event.delete({ where: { id } });
  await logAudit(user, "delete", "Event", id, row.title);
  touch();
}

export async function saveCampaign(_state: ActionState, fd: FormData): Promise<ActionState> {
  const user = await requireUser(["ADMIN", "EDITOR"]);
  const id = str(fd, "id");
  const title = str(fd, "title");
  const goalAmount = cedisToPesewas(Number(str(fd, "goalCedis")));
  const photos = photosOf(str(fd, "photos"));
  if (!title || !str(fd, "summary") || !str(fd, "image") || goalAmount < 100) return { error: "Title, summary, image, and a goal of at least GHS 1 are required." };
  const slug = await uniqueSlug("campaign", str(fd, "slug") || title, id || undefined);
  const data = {
    title,
    slug,
    summary: str(fd, "summary"),
    body: str(fd, "body"),
    image: str(fd, "image"),
    goalAmount,
    status: statusOf(str(fd, "status")),
    endsAt: str(fd, "endsAt") ? fromAccraInput(str(fd, "endsAt")) : null,
  };
  const saved = await prisma.$transaction(async (tx) => {
    const row = id ? await tx.campaign.update({ where: { id }, data }) : await tx.campaign.create({ data });
    await tx.campaignImage.deleteMany({ where: { campaignId: row.id } });
    if (photos.length) {
      await tx.campaignImage.createMany({
        data: photos.map((photo, index) => ({ campaignId: row.id, image: photo.image, caption: photo.caption, sortOrder: index })),
      });
    }
    return row;
  });
  await logAudit(user, id ? "update" : "create", "Campaign", saved.id, title);
  touch();
  redirect("/admin/campaigns");
}

export async function deleteCampaign(id: string) {
  const user = await requireUser(["ADMIN", "EDITOR"]);
  const row = await prisma.campaign.delete({ where: { id } });
  await logAudit(user, "delete", "Campaign", id, row.title);
  touch();
}

export async function saveTeam(_state: ActionState, fd: FormData): Promise<ActionState> {
  const user = await requireUser(["ADMIN", "EDITOR"]);
  const id = str(fd, "id");
  const name = str(fd, "name");
  if (!name || !str(fd, "role")) return { error: "Name and role are required." };
  const data = {
    name,
    role: str(fd, "role"),
    bio: str(fd, "bio"),
    image: str(fd, "image"),
    email: str(fd, "email"),
    sortOrder: intOr(fd, "sortOrder"),
    board: flag(fd, "board"),
  };
  const saved = id ? await prisma.teamMember.update({ where: { id }, data }) : await prisma.teamMember.create({ data });
  await logAudit(user, id ? "update" : "create", "Team", saved.id, name);
  touch();
  redirect("/admin/team");
}

export async function deleteTeam(id: string) {
  const user = await requireUser(["ADMIN", "EDITOR"]);
  const row = await prisma.teamMember.delete({ where: { id } });
  await logAudit(user, "delete", "Team", id, row.name);
  touch();
}

export async function savePartner(_state: ActionState, fd: FormData): Promise<ActionState> {
  const user = await requireUser(["ADMIN", "EDITOR"]);
  const name = str(fd, "name");
  if (!name) return { error: "Name is required." };
  const id = str(fd, "id");
  const data = {
    name,
    website: str(fd, "website"),
    logo: str(fd, "logo"),
    summary: str(fd, "summary"),
    tier: str(fd, "tier") || "Partner",
    sortOrder: intOr(fd, "sortOrder"),
  };
  const saved = id ? await prisma.partner.update({ where: { id }, data }) : await prisma.partner.create({ data });
  await logAudit(user, id ? "update" : "create", "Partner", saved.id, name);
  touch();
  return { ok: true };
}

export async function deletePartner(id: string) {
  const user = await requireUser(["ADMIN", "EDITOR"]);
  const row = await prisma.partner.delete({ where: { id } });
  await logAudit(user, "delete", "Partner", id, row.name);
  touch();
}

export async function saveFaq(_state: ActionState, fd: FormData): Promise<ActionState> {
  const user = await requireUser(["ADMIN", "EDITOR"]);
  const question = str(fd, "question");
  const answer = str(fd, "answer");
  if (!question || !answer) return { error: "Question and answer are required." };
  const id = str(fd, "id");
  const data = { question, answer, sortOrder: intOr(fd, "sortOrder") };
  const saved = id ? await prisma.faq.update({ where: { id }, data }) : await prisma.faq.create({ data });
  await logAudit(user, id ? "update" : "create", "FAQ", saved.id, question);
  touch();
  return { ok: true };
}

export async function deleteFaq(id: string) {
  const user = await requireUser(["ADMIN", "EDITOR"]);
  const row = await prisma.faq.delete({ where: { id } });
  await logAudit(user, "delete", "FAQ", id, row.question);
  touch();
}

export async function saveGallery(_state: ActionState, fd: FormData): Promise<ActionState> {
  const user = await requireUser(["ADMIN", "EDITOR"]);
  const title = str(fd, "title");
  const image = str(fd, "image");
  if (!title || !image) return { error: "Title and image are required." };
  const id = str(fd, "id");
  const data = { title, image, caption: str(fd, "caption"), album: str(fd, "album") || "General", sortOrder: intOr(fd, "sortOrder") };
  const saved = id ? await prisma.galleryImage.update({ where: { id }, data }) : await prisma.galleryImage.create({ data });
  await logAudit(user, id ? "update" : "create", "Gallery", saved.id, title);
  touch();
  return { ok: true };
}

export async function deleteGallery(id: string) {
  const user = await requireUser(["ADMIN", "EDITOR"]);
  const row = await prisma.galleryImage.delete({ where: { id } });
  await logAudit(user, "delete", "Gallery", id, row.title);
  touch();
}

export async function saveTestimonial(_state: ActionState, fd: FormData): Promise<ActionState> {
  const user = await requireUser(["ADMIN", "EDITOR"]);
  const name = str(fd, "name");
  const quote = str(fd, "quote");
  if (!name || !quote) return { error: "Name and quote are required." };
  const id = str(fd, "id");
  const data = { name, quote, role: str(fd, "role"), image: str(fd, "image"), sortOrder: intOr(fd, "sortOrder") };
  const saved = id ? await prisma.testimonial.update({ where: { id }, data }) : await prisma.testimonial.create({ data });
  await logAudit(user, id ? "update" : "create", "Testimonial", saved.id, name);
  touch();
  return { ok: true };
}

export async function deleteTestimonial(id: string) {
  const user = await requireUser(["ADMIN", "EDITOR"]);
  const row = await prisma.testimonial.delete({ where: { id } });
  await logAudit(user, "delete", "Testimonial", id, row.name);
  touch();
}

export async function saveImpact(_state: ActionState, fd: FormData): Promise<ActionState> {
  const user = await requireUser(["ADMIN", "EDITOR"]);
  const label = str(fd, "label");
  const value = str(fd, "value");
  if (!label || !value) return { error: "Label and value are required." };
  const id = str(fd, "id");
  const data = { label, value, suffix: str(fd, "suffix"), sortOrder: intOr(fd, "sortOrder") };
  const saved = id ? await prisma.impactStat.update({ where: { id }, data }) : await prisma.impactStat.create({ data });
  await logAudit(user, id ? "update" : "create", "Impact", saved.id, label);
  touch();
  return { ok: true };
}

export async function deleteImpact(id: string) {
  const user = await requireUser(["ADMIN", "EDITOR"]);
  const row = await prisma.impactStat.delete({ where: { id } });
  await logAudit(user, "delete", "Impact", id, row.label);
  touch();
}

export async function saveReport(_state: ActionState, fd: FormData): Promise<ActionState> {
  const user = await requireUser(["ADMIN", "FINANCE"]);
  const title = str(fd, "title");
  const year = intOr(fd, "year");
  if (!title || year < 2000) return { error: "Year and title are required." };
  const id = str(fd, "id");
  const data = {
    year,
    title,
    summary: str(fd, "summary"),
    fileUrl: str(fd, "fileUrl"),
    published: flag(fd, "published"),
  };
  const saved = id ? await prisma.annualReport.update({ where: { id }, data }) : await prisma.annualReport.create({ data });
  await logAudit(user, id ? "update" : "create", "Report", saved.id, title);
  revalidatePath("/accountability");
  return { ok: true };
}

export async function deleteReport(id: string) {
  const user = await requireUser(["ADMIN", "FINANCE"]);
  const row = await prisma.annualReport.delete({ where: { id } });
  await logAudit(user, "delete", "Report", id, row.title);
  revalidatePath("/accountability");
}
