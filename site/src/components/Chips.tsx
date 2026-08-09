"use client";

export default function Chips({ items }: { items: string[] }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {items.map((c) => (
        <span
          key={c}
          className="inline-block rounded-[3px] border border-hairline bg-card px-2 py-0.5 font-mono text-[11px] text-ink-soft transition-all duration-200 hover:-translate-y-0.5 hover:border-mint/50 hover:text-ink"
        >
          {c}
        </span>
      ))}
    </div>
  );
}
