"use client";

import { useState } from "react";

export function ImageField({ name, label = "Image", defaultValue = "", accept = "image/*" }: { name: string; label?: string; defaultValue?: string; accept?: string }) {
  const [url, setUrl] = useState(defaultValue);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function onFile(file: File) {
    setBusy(true);
    setError("");
    const body = new FormData();
    body.set("file", file);
    const response = await fetch("/api/upload", { method: "POST", body });
    const data = (await response.json()) as { url?: string; error?: string };
    setBusy(false);
    if (!response.ok || !data.url) {
      setError(data.error || "Upload failed.");
      return;
    }
    setUrl(data.url);
  }

  const isImage = url && !url.toLowerCase().endsWith(".pdf");

  return (
    <div>
      <span className="label">{label}</span>
      <input type="hidden" name={name} value={url} />
      {isImage && <img src={url} alt="" className="mb-3 h-36 w-full rounded-2xl object-cover" />}
      {url && !isImage && (
        <a href={url} className="mb-3 block text-sm text-navy underline" target="_blank" rel="noreferrer">
          Current file
        </a>
      )}
      <input
        type="file"
        accept={accept}
        className="block w-full text-sm"
        onChange={(event) => {
          const file = event.target.files?.[0];
          if (file) void onFile(file);
        }}
      />
      <input className="field mt-2" value={url} onChange={(event) => setUrl(event.target.value)} placeholder="Cloudinary URL appears here after upload" />
      {busy && <p className="mt-1 text-xs text-muted">Uploading to Cloudinary…</p>}
      {error && <p className="mt-1 text-xs text-red-700">{error}</p>}
    </div>
  );
}
