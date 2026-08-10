"use client";

import Image from "next/image";
import { useLang } from "@/context/LanguageContext";
import PageHeading from "@/components/PageHeading";
import SectionHead from "@/components/SectionHead";
import Typewriter from "@/components/Typewriter";
import Chips from "@/components/Chips";
import { Section, Item, Rise } from "@/components/motion";

export default function HomeContent() {
  const { data, ui } = useLang();

  // Stable ids as React keys so items never remount on a language switch
  // (remounting would strand them at the Section's hidden variant).
  const contact: Array<{ id: string; k: string; v: React.ReactNode }> = [
    {
      id: "email",
      k: ui.home.kv.email,
      v: (
        <a
          className="link-wipe transition-colors hover:text-mint"
          href={`mailto:${data.email}`}
        >
          {data.email}
        </a>
      ),
    },
    {
      id: "github",
      k: ui.home.kv.github,
      v: (
        <a
          className="link-wipe transition-colors hover:text-mint"
          href={`https://github.com/${data.github}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          github.com/{data.github}
        </a>
      ),
    },
    {
      id: "linkedin",
      k: ui.home.kv.linkedin,
      v: (
        <a
          className="link-wipe transition-colors hover:text-mint"
          href={`https://linkedin.com/in/${data.linkedin}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          linkedin.com/in/{data.linkedin}
        </a>
      ),
    },
    {
      id: "resume",
      k: ui.home.kv.resume,
      v: (
        <a
          className="link-wipe transition-colors hover:text-mint"
          href="/assets/Resume - Moizes Almeida.pdf"
          download
        >
          Resume - Moizes Almeida.pdf
        </a>
      ),
    },
  ];

  return (
    <div>
      <PageHeading path="home" />

      {/* ── Hero ─────────────────────────────────────────── */}
      <div className="mb-4 font-mono text-[13px] tracking-wide text-ink-soft">
        <span className="text-mint">visitor@moizes&nbsp;~&nbsp;%</span>{" "}
        <Typewriter text="whoami" className="text-ink" />
      </div>

      <div className="flex flex-col items-start gap-10 md:flex-row md:items-end md:justify-between">
        <div className="min-w-0 flex-1">
          <Rise delay={0.28}>
            <span className="inline-flex items-center gap-2 rounded-full border border-mint/25 bg-mint/6 px-3 py-1 font-mono text-[11px] tracking-wide text-mint">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-mint opacity-60" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-mint" />
              </span>
              {ui.home.openToWork}
            </span>
          </Rise>

          <Rise delay={0.42}>
            <h2 className="hero-name mt-5 font-display text-[clamp(3.1rem,10vw,5rem)] leading-[1.02] tracking-tight">
              <span className="shiny-name">
                Moizés
                <br />
                <span className="italic">Almeida</span>
              </span>
            </h2>
          </Rise>

          <Rise delay={0.6}>
            <p className="mt-7 max-w-[58ch] text-[17px] leading-relaxed text-ink">
              {ui.home.lead1Before}
              <strong className="font-medium text-ink">Moizés Almeida</strong>
              {ui.home.lead1After}
            </p>
          </Rise>

          <Rise delay={0.74}>
            <p className="mt-4 max-w-[58ch] text-[17px] leading-relaxed text-ink-soft">
              {ui.home.lead2}
            </p>
          </Rise>
        </div>

        <Rise delay={0.2} className="shrink-0 self-center md:self-end">
          <div className="group relative w-44 md:w-52">
            <div
              className="absolute -inset-2 rounded-lg border border-hairline transition-colors duration-500 group-hover:border-mint/30"
              aria-hidden="true"
            />
            <Image
              src="/assets/portrait.jpg"
              alt="Moizés Almeida"
              width={1100}
              height={1375}
              priority
              className="relative rounded-md saturate-[0.82] contrast-[1.02] transition-[filter] duration-500 group-hover:saturate-100 group-hover:contrast-100"
            />
          </div>
        </Rise>
      </div>

      {/* ── Contact grid ─────────────────────────────────── */}
      <Section className="mt-14">
        <dl>
          {contact.map(({ id, k, v }) => (
            <Item
              key={id}
              className="grid grid-cols-1 gap-x-8 border-b border-hairline py-2.5 font-mono text-[13px] last:border-b-0 sm:grid-cols-[130px_1fr]"
            >
              <dt className="text-ink-mute">{k}</dt>
              <dd className="m-0 wrap-break-word text-ink">{v}</dd>
            </Item>
          ))}
        </dl>
      </Section>

      {/* ── Education ────────────────────────────────────── */}
      <Section className="mt-16">
        <SectionHead index="01" label={ui.home.educationHeading} />
        {data.education.map((e, i) => (
          <Item
            key={i}
            className={
              i === 0
                ? "py-6 pt-1"
                : "border-t border-hairline py-6"
            }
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
            {ui.home.courseworkLabel}
          </div>
          <Chips items={data.coursework} />
        </Item>
      </Section>

      {/* ── Honors & awards ──────────────────────────────── */}
      <Section className="mt-16">
        <SectionHead index="02" label={ui.home.honorsHeading} />
        {data.awards.map((a, i) => (
          <Item
            key={i}
            className={
              i === 0 ? "py-6 pt-1" : "border-t border-hairline py-6"
            }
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

      {/* ── Blog ─────────────────────────────────────────── */}
      <Section className="mt-16">
        <SectionHead index="03" label={ui.home.blogHeading} />
        {data.blog.length === 0 ? (
          <Item>
            <div className="rounded-xl border border-dashed border-hairline bg-card px-6 py-8 text-center">
              <p className="m-0 font-mono text-sm text-ink-mute">
                {ui.home.blogEmpty}
              </p>
            </div>
          </Item>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2">
            {data.blog.map((post, i) => (
              <Item key={i}>
                <a
                  href={post.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full flex-col rounded-xl border border-hairline bg-card p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-mint/35 hover:shadow-[0_16px_48px_-20px_rgba(122,214,170,0.3)]"
                >
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="font-mono text-[11px] text-coral">
                      {post.kind}
                    </span>
                    <span className="font-mono text-[11px] text-ink-mute">
                      {post.year}
                    </span>
                  </div>

                  <h3 className="mt-2 flex items-center justify-between gap-2 font-display text-xl text-ink transition-colors group-hover:text-mint">
                    {post.title}
                    <span
                      className="font-mono text-mint transition-transform duration-300 group-hover:translate-x-1"
                      aria-hidden="true"
                    >
                      ↗
                    </span>
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                    {post.blurb}
                  </p>

                  <div className="mt-4 pt-1">
                    <Chips items={post.tags} />
                  </div>
                </a>
              </Item>
            ))}
          </div>
        )}
      </Section>
    </div>
  );
}
