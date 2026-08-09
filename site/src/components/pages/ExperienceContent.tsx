"use client";

import { useLang } from "@/context/LanguageContext";
import PageHeading from "@/components/PageHeading";
import SectionHead from "@/components/SectionHead";
import Chips from "@/components/Chips";
import { Section, Item } from "@/components/motion";
import type { ExperienceEntry } from "@/data";

/** One experience entry. Engineering roles lead with the org + bullets/stack;
 *  note-style roles lead with the role + a prose note. */
function ExperienceBlock({
  e,
  first,
}: {
  e: ExperienceEntry;
  first: boolean;
}) {
  const hasBullets = Boolean(e.bullets && e.bullets.length);
  const title = hasBullets ? e.org : e.role;
  const sub = hasBullets
    ? `${e.role}${e.where ? ` · ${e.where}` : ""}`
    : e.org;

  return (
    <Item className={first ? "py-6 pt-1" : "border-t border-hairline py-6"}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <span className="font-display text-xl text-ink">{title}</span>
        <span className="font-mono text-xs text-ink-mute">{e.when}</span>
      </div>
      <div className="mt-1 mb-3.5 font-mono text-xs text-coral">{sub}</div>

      {hasBullets ? (
        <ul className="m-0 mb-4 list-none space-y-2.5 p-0">
          {e.bullets!.map((b, j) => (
            <li
              key={j}
              className="group/li relative pl-6 leading-relaxed text-ink-soft"
            >
              <span
                className="absolute left-0 font-mono text-mint transition-transform duration-200 group-hover/li:translate-x-0.5"
                aria-hidden="true"
              >
                →
              </span>
              {b}
            </li>
          ))}
        </ul>
      ) : (
        e.note && (
          <p className="m-0 max-w-[62ch] leading-relaxed text-ink-soft">
            {e.note}
          </p>
        )
      )}

      {e.stack && e.stack.length > 0 && <Chips items={e.stack} />}
    </Item>
  );
}

export default function ExperienceContent() {
  const { data, ui } = useLang();

  return (
    <div>
      <PageHeading path="experience" />

      {/* ── Relevant engineering experience ──────────────── */}
      <Section amount={0.05}>
        <SectionHead index="01" label={ui.experience.relevantHeading} />
        {data.experience.relevant.map((e, i) => (
          <ExperienceBlock key={i} e={e} first={i === 0} />
        ))}
      </Section>

      {/* ── Other experience ─────────────────────────────── */}
      <Section className="mt-16" amount={0.05}>
        <SectionHead index="02" label={ui.experience.otherHeading} />
        {data.experience.other.map((e, i) => (
          <ExperienceBlock key={i} e={e} first={i === 0} />
        ))}
      </Section>

      {/* ── Skills ───────────────────────────────────────── */}
      <Section className="mt-16">
        <SectionHead index="03" label={ui.experience.skillsHeading} />
        <div>
          {Object.entries(data.skills).map(([category, items], i) => (
            <Item
              key={i}
              className="grid grid-cols-1 gap-x-8 border-b border-hairline py-2.5 font-mono text-[13px] last:border-b-0 sm:grid-cols-[210px_1fr]"
            >
              <div className="text-ink-mute">{category.toLowerCase()}</div>
              <div className="text-ink">{items.join(", ")}</div>
            </Item>
          ))}
        </div>
      </Section>
    </div>
  );
}
