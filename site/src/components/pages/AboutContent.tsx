"use client";

import { useLang } from "@/context/LanguageContext";
import PageHeading from "@/components/PageHeading";
import SectionHead from "@/components/SectionHead";
import Chips from "@/components/Chips";
import { Section, Item } from "@/components/motion";

export default function AboutContent() {
  const { data, ui } = useLang();
  const s = ui.about.sections;

  return (
    <div>
      <PageHeading path="about" />

      {/* ── Education ────────────────────────────────────── */}
      <Section>
        <SectionHead index="01" label={s.education} />
        {data.education.map((e, i) => (
          <Item
            key={i}
            className="border-t border-hairline py-6 first-of-type:border-t-0 first-of-type:pt-1"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <span className="font-display text-xl text-ink">{e.school}</span>
              <span className="font-mono text-xs text-ink-mute">{e.when}</span>
            </div>
            <div className="mt-1 mb-3 font-mono text-xs text-coral">
              {e.degree} · {e.where}
            </div>
            <p className="m-0 max-w-[62ch] leading-relaxed text-ink-soft">
              {e.detail}
            </p>
          </Item>
        ))}

        <Item className="mt-4">
          <div className="mb-2.5 font-mono text-xs text-ink-mute">
            {ui.about.courseworkLabel}
          </div>
          <Chips items={data.coursework} />
        </Item>
      </Section>

      {/* ── Engineering experience ───────────────────────── */}
      <Section className="mt-16">
        <SectionHead index="02" label={s.engineeringExp} />
        {data.engineering.map((e, i) => (
          <Item
            key={i}
            className="border-t border-hairline py-6 first-of-type:border-t-0 first-of-type:pt-1"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <span className="font-display text-xl text-ink">{e.org}</span>
              <span className="font-mono text-xs text-ink-mute">{e.when}</span>
            </div>
            <div className="mt-1 mb-3.5 font-mono text-xs text-coral">
              {e.role} · {e.where}
            </div>
            <ul className="m-0 mb-4 list-none space-y-2.5 p-0">
              {e.bullets.map((b, j) => (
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
            <Chips items={e.stack} />
          </Item>
        ))}
      </Section>

      {/* ── Teaching experience ──────────────────────────── */}
      <Section className="mt-16">
        <SectionHead index="03" label={s.teachingExp} />
        {data.teaching.map((e, i) => (
          <Item
            key={i}
            className="border-t border-hairline py-6 first-of-type:border-t-0 first-of-type:pt-1"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <span className="font-display text-xl text-ink">{e.role}</span>
              <span className="font-mono text-xs text-ink-mute">{e.when}</span>
            </div>
            <div className="mt-1 mb-3 font-mono text-xs text-coral">{e.org}</div>
            <p className="m-0 max-w-[62ch] leading-relaxed text-ink-soft">
              {e.note}
            </p>
          </Item>
        ))}
      </Section>

      {/* ── Skills ───────────────────────────────────────── */}
      <Section className="mt-16">
        <SectionHead index="04" label={s.skills} />
        <div>
          {Object.entries(data.skills).map(([category, items]) => (
            <Item
              key={category}
              className="grid grid-cols-1 gap-x-8 border-b border-hairline py-2.5 font-mono text-[13px] last:border-b-0 sm:grid-cols-[150px_1fr]"
            >
              <div className="text-ink-mute">{category.toLowerCase()}</div>
              <div className="text-ink">{items.join(", ")}</div>
            </Item>
          ))}
        </div>
      </Section>

      {/* ── Honors & awards ──────────────────────────────── */}
      <Section className="mt-16">
        <SectionHead index="05" label={s.honors} />
        {data.awards.map((a, i) => (
          <Item
            key={i}
            className="border-t border-hairline py-6 first-of-type:border-t-0 first-of-type:pt-1"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <span className="font-display text-xl text-ink">{a.title}</span>
              <span className="font-mono text-xs text-ink-mute">{a.year}</span>
            </div>
            <div className="mt-1 mb-3 font-mono text-xs text-coral">{a.org}</div>
            <p className="m-0 max-w-[62ch] leading-relaxed text-ink-soft">
              {a.body}
            </p>
          </Item>
        ))}
      </Section>
    </div>
  );
}
