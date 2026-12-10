export function formatMoney(pesewas: number) {
  return new Intl.NumberFormat("en-GH", {
    style: "currency",
    currency: "GHS",
    minimumFractionDigits: 2,
  }).format(pesewas / 100);
}

export function cedisToPesewas(cedis: number) {
  return Math.round(cedis * 100 + 1e-8);
}

export function pesewasToCedisInput(pesewas: number) {
  return (pesewas / 100).toFixed(2);
}

export function formatDate(date: Date) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Africa/Accra",
  }).format(date);
}

export function formatWhen(date: Date) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Africa/Accra",
  }).format(date);
}

export function toAccraInput(date: Date) {
  return date.toISOString().slice(0, 16);
}

export function fromAccraInput(value: string) {
  if (!value) return null;
  const normalized = value.length === 16 ? `${value}:00.000Z` : value;
  const date = new Date(normalized);
  return Number.isNaN(date.getTime()) ? null : date;
}

export function fromDateInput(value: string) {
  if (!value) return null;
  const date = new Date(`${value}T00:00:00.000Z`);
  return Number.isNaN(date.getTime()) ? null : date;
}

export function toDateInput(date: Date) {
  return date.toISOString().slice(0, 10);
}

export function slugify(input: string) {
  return input
    .toLowerCase()
    .trim()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function telHref(phone: string) {
  const digits = phone.replace(/\D/g, "");
  if (digits.startsWith("0")) return `tel:+233${digits.slice(1)}`;
  return `tel:+${digits}`;
}

export function initials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export function excerptAtSentence(text: string, maxChars: number) {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= maxChars) return { text: clean, truncated: false };
  const sample = clean.slice(0, maxChars + 1);
  const sentenceEnd = Math.max(sample.lastIndexOf(". "), sample.lastIndexOf("! "), sample.lastIndexOf("? "));
  if (sentenceEnd >= Math.floor(maxChars * 0.4)) {
    return { text: clean.slice(0, sentenceEnd + 1), truncated: true };
  }
  const wordEnd = sample.lastIndexOf(" ");
  const cut = wordEnd > 40 ? wordEnd : maxChars;
  return { text: clean.slice(0, cut).trimEnd().replace(/[.,;:]+$/, ""), truncated: true };
}

export function paragraphs(text: string) {
  return text
    .split(/\n{2,}/)
    .map((part) => part.trim())
    .filter(Boolean);
}
