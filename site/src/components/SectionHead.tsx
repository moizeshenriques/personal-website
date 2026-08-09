"use client";

import { Item } from "@/components/motion";

/**
 * Section header: serif italic numeral + mono label + trailing hairline.
 * Rendered as an <Item> so it participates in the parent Section's stagger.
 */
export default function SectionHead({
  index,
  label,
}: {
  index: string;
  label: string;
}) {
  return (
    <Item className="mb-6 flex items-baseline gap-3">
      <span
        className="font-display text-2xl italic leading-none text-ink-mute/60"
        aria-hidden="true"
      >
        {index}
      </span>
      <h2 className="font-mono text-[13px] font-normal tracking-wider text-ink-mute">
        {label}
      </h2>
      <span className="h-px flex-1 self-center bg-hairline" aria-hidden="true" />
    </Item>
  );
}
