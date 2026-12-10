export function PageHero({ eyebrow, title, description }: { eyebrow: string; title: string; description?: string }) {
  return (
    <section className="relative overflow-hidden bg-navy text-white">
      <div className="pointer-events-none absolute -right-10 bottom-0 h-56 w-56 rounded-full bg-white/5" />
      <div className="pointer-events-none absolute right-24 top-8 h-28 w-28 rounded-full bg-orange/20" />
      <div className="container-page py-10 sm:py-12">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-orange">{eyebrow}</p>
        <h1 className="mt-2 max-w-3xl font-display text-3xl leading-tight sm:text-4xl">{title}</h1>
        {description && <p className="mt-3 max-w-2xl text-base leading-7 text-white/75">{description}</p>}
      </div>
    </section>
  );
}

export function Prose({ text }: { text: string }) {
  const blocks = text
    .split(/\n{2,}/)
    .map((part) => part.trim())
    .filter(Boolean);
  return (
    <div className="space-y-4 text-[17px] leading-8 text-ink/90">
      {blocks.map((block) => (
        <p key={block.slice(0, 24)} className="whitespace-pre-line">
          {block}
        </p>
      ))}
    </div>
  );
}
