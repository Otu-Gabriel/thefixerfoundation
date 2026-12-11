"use client";

import { useState } from "react";

type Photo = { url: string; caption: string };

export function ProgramPhotos({ initial = [] }: { initial?: Photo[] }) {
  const [photos, setPhotos] = useState<Photo[]>(initial);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function addFiles(files: FileList) {
    setBusy(true);
    setError("");
    const added: Photo[] = [];
    for (const file of Array.from(files)) {
      const body = new FormData();
      body.set("file", file);
      const response = await fetch("/api/upload", { method: "POST", body });
      const data = (await response.json()) as { url?: string; error?: string };
      if (!response.ok || !data.url) {
        setError(data.error || `Could not upload ${file.name}.`);
        break;
      }
      added.push({ url: data.url, caption: "" });
    }
    if (added.length) setPhotos((current) => [...current, ...added].slice(0, 24));
    setBusy(false);
  }

  return (
    <div>
      <span className="label">More photos</span>
      <p className="mb-2 text-xs text-muted">Shown with the main photo on the public program page. Upload several at once.</p>
      <input type="hidden" name="photos" value={JSON.stringify(photos)} />
      {photos.length > 0 && (
        <ul className="mb-3 grid gap-3 sm:grid-cols-2">
          {photos.map((photo, index) => (
            <li key={`${photo.url}-${index}`} className="rounded-2xl border border-line p-2">
              <img src={photo.url} alt="" className="h-28 w-full rounded-xl object-cover" />
              <input
                className="field mt-2"
                value={photo.caption}
                placeholder="Caption (optional)"
                onChange={(event) =>
                  setPhotos((current) => current.map((item, itemIndex) => (itemIndex === index ? { ...item, caption: event.target.value } : item)))
                }
              />
              <button
                type="button"
                className="mt-2 text-xs font-semibold text-red-700"
                onClick={() => setPhotos((current) => current.filter((_, itemIndex) => itemIndex !== index))}
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
      <input
        type="file"
        accept="image/*"
        multiple
        className="block w-full text-sm"
        onChange={(event) => {
          const files = event.target.files;
          if (files?.length) void addFiles(files);
          event.target.value = "";
        }}
      />
      {busy && <p className="mt-1 text-xs text-muted">Uploading to Cloudinary…</p>}
      {error && <p className="mt-1 text-xs text-red-700">{error}</p>}
    </div>
  );
}
