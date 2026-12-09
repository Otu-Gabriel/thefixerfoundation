import type { Metadata } from "next";
import { FaqList } from "@/components/site/faq-list";
import { PageHero } from "@/components/site/page-hero";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = { title: "FAQ" };

export default async function FaqPage() {
  const faqs = await prisma.faq.findMany({ orderBy: { sortOrder: "asc" } });
  return (
    <>
      <PageHero eyebrow="FAQ" title="Questions we hear often" />
      <section className="container-page max-w-3xl py-14">
        <FaqList items={faqs} />
      </section>
    </>
  );
}
