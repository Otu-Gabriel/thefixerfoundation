"use client";

export function FaqList({ items }: { items: { id: string; question: string; answer: string }[] }) {
  return (
    <div className="divide-y divide-line rounded-3xl border border-line bg-white">
      {items.map((item) => (
        <details key={item.id} className="group px-5 py-4">
          <summary className="cursor-pointer list-none font-medium text-navy">{item.question}</summary>
          <p className="mt-3 whitespace-pre-line text-sm leading-7 text-muted">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
