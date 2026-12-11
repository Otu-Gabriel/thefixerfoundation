"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { SafeImage } from "@/components/site/safe-image";

type Photo = { src: string; caption: string };

export function ProgramGallery({ photos }: { photos: Photo[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const current = open === null ? null : photos[open];

  useEffect(() => {
    if (open === null) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(null);
      if (event.key === "ArrowRight") setOpen((index) => (index === null ? index : (index + 1) % photos.length));
      if (event.key === "ArrowLeft") setOpen((index) => (index === null ? index : (index - 1 + photos.length) % photos.length));
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, photos.length]);

  if (photos.length === 0) return null;

  return (
    <div>
      <div className="grid grid-cols-3 gap-2">
        {photos.map((photo, index) => (
          <button
            key={`${photo.src}-${index}`}
            type="button"
            onClick={() => setOpen(index)}
            className={`relative overflow-hidden rounded-xl bg-sand ${index === 0 ? "col-span-3 aspect-[4/3]" : "aspect-square"}`}
          >
            <SafeImage src={photo.src} alt={photo.caption || "Program photo"} />
          </button>
        ))}
      </div>
      {current && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-navy-deep/80 p-4" onClick={() => setOpen(null)}>
          <figure className="relative w-full max-w-4xl" onClick={(event) => event.stopPropagation()}>
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-navy">
              <SafeImage src={current.src} alt={current.caption || "Program photo"} sizes="90vw" />
            </div>
            <figcaption className="mt-3 flex items-center justify-between gap-3 text-white">
              <p className="text-sm">{current.caption}</p>
              <p className="text-xs text-white/70">
                {(open ?? 0) + 1} / {photos.length}
              </p>
            </figcaption>
            <button type="button" className="absolute right-3 top-3 rounded-full bg-navy/80 p-2 text-white" aria-label="Close" onClick={() => setOpen(null)}>
              <X className="h-4 w-4" />
            </button>
            {photos.length > 1 && (
              <>
                <button
                  type="button"
                  className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-navy/80 p-2 text-white"
                  aria-label="Previous photo"
                  onClick={() => setOpen((index) => (index === null ? index : (index - 1 + photos.length) % photos.length))}
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-navy/80 p-2 text-white"
                  aria-label="Next photo"
                  onClick={() => setOpen((index) => (index === null ? index : (index + 1) % photos.length))}
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}
          </figure>
        </div>
      )}
    </div>
  );
}
