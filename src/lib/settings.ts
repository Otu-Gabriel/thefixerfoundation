import { SiteSetting } from "@prisma/client";

export type ValueItem = { title: string; text: string };

export type PublicSettings = {
  name: string;
  tagline: string;
  email: string;
  phones: string[];
  address: string;
  website: string;
  registrationNumber: string;
  heroEyebrow: string;
  heroTitle: string;
  heroSubtitle: string;
  heroImage: string;
  aboutImage: string;
  about: string;
  history: string;
  mission: string;
  vision: string;
  values: ValueItem[];
  impactIntro: string;
  givingNote: string;
  privacy: string;
  terms: string;
  facebook: string;
  instagram: string;
  twitter: string;
  linkedin: string;
  youtube: string;
};

export function asStrings(value: unknown): string[] {
  return Array.isArray(value) ? value.filter((item): item is string => typeof item === "string") : [];
}

export function asValues(value: unknown): ValueItem[] {
  if (!Array.isArray(value)) return [];
  return value.flatMap((item) => {
    if (!item || typeof item !== "object") return [];
    const record = item as { title?: unknown; text?: unknown };
    if (typeof record.title !== "string" || typeof record.text !== "string") return [];
    return [{ title: record.title, text: record.text }];
  });
}

export function toPublicSettings(row: SiteSetting): PublicSettings {
  return {
    name: row.name,
    tagline: row.tagline,
    email: row.email,
    phones: asStrings(row.phones),
    address: row.address,
    website: row.website,
    registrationNumber: row.registrationNumber,
    heroEyebrow: row.heroEyebrow,
    heroTitle: row.heroTitle,
    heroSubtitle: row.heroSubtitle,
    heroImage: row.heroImage,
    aboutImage: row.aboutImage,
    about: row.about,
    history: row.history,
    mission: row.mission,
    vision: row.vision,
    values: asValues(row.values),
    impactIntro: row.impactIntro,
    givingNote: row.givingNote,
    privacy: row.privacy,
    terms: row.terms,
    facebook: row.facebook,
    instagram: row.instagram,
    twitter: row.twitter,
    linkedin: row.linkedin,
    youtube: row.youtube,
  };
}
