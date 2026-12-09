import type { Metadata } from "next";
import Link from "next/link";
import { GalleryGrid } from "@/components/site/gallery-grid";
import { PageHero } from "@/components/site/page-hero";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = { title: "Gallery" };

export default async function GalleryPage({ searchParams }: { searchParams: Promise<{ album?: string }> }) {
  const { album } = await searchParams;
  const [images, albums] = await Promise.all([
    prisma.galleryImage.findMany({ where: album ? { album } : undefined, orderBy: { sortOrder: "asc" } }),
    prisma.galleryImage.findMany({ distinct: ["album"], select: { album: true }, orderBy: { album: "asc" } }),
  ]);

  return (
    <>
      <PageHero eyebrow="Gallery" title="The work, in pictures" description="Photographs are illustrative until you replace them with your own, uploaded through Cloudinary." />
      <section className="container-page py-14">
        <div className="mb-6 flex flex-wrap gap-2">
          <Link href="/gallery" className={`rounded-full px-4 py-2 text-sm ${!album ? "bg-navy text-white" : "bg-sand text-navy"}`}>
            All
          </Link>
          {albums.map((item) => (
            <Link key={item.album} href={`/gallery?album=${encodeURIComponent(item.album)}`} className={`rounded-full px-4 py-2 text-sm ${album === item.album ? "bg-navy text-white" : "bg-sand text-navy"}`}>
              {item.album}
            </Link>
          ))}
        </div>
        <GalleryGrid images={images} />
      </section>
    </>
  );
}
