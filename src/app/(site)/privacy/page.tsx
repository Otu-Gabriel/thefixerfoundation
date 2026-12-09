import type { Metadata } from "next";
import { PageHero, Prose } from "@/components/site/page-hero";
import { getSettings } from "@/lib/queries";

export const metadata: Metadata = { title: "Privacy" };

export default async function PrivacyPage() {
  const settings = await getSettings();
  if (!settings) return null;
  return (
    <>
      <PageHero eyebrow="Privacy" title="How we handle information" />
      <section className="container-page max-w-3xl py-14">
        <Prose text={settings.privacy} />
      </section>
    </>
  );
}
