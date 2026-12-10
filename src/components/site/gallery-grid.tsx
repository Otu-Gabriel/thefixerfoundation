"use client";

import { useEffect, useState } from "react";
import { SafeImage } from "@/components/site/safe-image";

type Photo = { id: string; title: string; image: string; caption: string };

export function GalleryGrid({ images }: { images: Photo[] }) {
  const [active, setActive] = useState<number | null>(null);
  const photo = active === null ? null : images[active];

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setActive(null);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {images.map((image, index) => (
          <button key={image.id} type="button" onClick={() => setActive(index)} className="overflow-hidden rounded-2xl text-left">
            <div className="relative aspect-[16/10]">
              <SafeImage src={image.image} alt={image.title} />
            </div>
            <p className="mt-2 text-sm font-medium text-navy">{image.title}</p>
            {image.caption && <p className="text-sm text-muted">{image.caption}</p>}
          </button>
        ))}
      </div>
      {photo && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-navy-deep/80 p-4" onClick={() => setActive(null)}>
          <figure className="max-h-[90vh] w-full max-w-4xl" onClick={(event) => event.stopPropagation()}>
            <div className="relative aspect-[16/10] overflow-hidden rounded-3xl bg-navy">
              <SafeImage src={photo.image} alt={photo.title} sizes="90vw" />
            </div>
            <figcaption className="mt-3 text-white">
              <p className="font-medium">{photo.title}</p>
              {photo.caption && <p className="text-sm text-white/70">{photo.caption}</p>}
            </figcaption>
          </figure>
        </div>
      )}
    </>
  );
}
