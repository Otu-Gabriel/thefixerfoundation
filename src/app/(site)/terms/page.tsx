import type { Metadata } from "next";
import { PageHero, Prose } from "@/components/site/page-hero";
import { getSettings } from "@/lib/queries";

export const metadata: Metadata = { title: "Terms" };

export default async function TermsPage() {
  const settings = await getSettings();
  if (!settings) return null;
  return (
    <>
      <PageHero eyebrow="Terms" title="Giving and using this site" />
      <section className="container-page max-w-3xl py-14">
        <Prose text={settings.terms} />
      </section>
    </>
  );
}
