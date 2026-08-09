"use client";

import Image from "next/image";
import Link from "next/link";
import { useLang } from "@/context/LanguageContext";
import PageHeading from "@/components/PageHeading";
import Typewriter from "@/components/Typewriter";
import { Section, Item, Rise } from "@/components/motion";

export default function HomeContent() {
  const { data, ui } = useLang();
  const ed = data.education[0];

  const meta: Array<{ k: string; v: React.ReactNode }> = [
    { k: ui.home.kv.education, v: `${ed.degree}, Tufts University — May 2026` },
    { k: ui.home.kv.gpa, v: "3.65 · Dean's List, all semesters" },
    { k: ui.home.kv.basedIn, v: data.location },
    {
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

  const elsewhere = [
    { href: "/about", label: ui.home.elsewhereAbout },
    { href: "/projects", label: ui.home.elsewhereProjects },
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
          <Rise delay={0.45}>
            <h2 className="hero-name font-display text-[clamp(3.1rem,10vw,5rem)] leading-[1.02] tracking-tight text-ink">
              Moizés
              <br />
              <span className="italic text-mint">Almeida</span>
            </h2>
          </Rise>

          <Rise delay={0.62}>
            <p className="mt-7 max-w-[58ch] text-[17px] leading-relaxed text-ink">
              {ui.home.lead1Before}
              <strong className="font-medium text-ink">Moizés Almeida</strong>
              {ui.home.lead1After}
            </p>
          </Rise>

          <Rise delay={0.78}>
            <p className="mt-4 max-w-[58ch] text-[17px] leading-relaxed text-ink-soft">
              {ui.home.lead2}
            </p>
          </Rise>
        </div>

        <Rise delay={0.3} className="shrink-0 self-center md:self-end">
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

      {/* ── Meta grid ────────────────────────────────────── */}
      <Section className="mt-16">
        <dl>
          {meta.map(({ k, v }) => (
            <Item
              key={k}
              className="grid grid-cols-1 gap-x-8 border-b border-hairline py-2.5 font-mono text-[13px] last:border-b-0 sm:grid-cols-[150px_1fr]"
            >
              <dt className="text-ink-mute">{k}</dt>
              <dd className="m-0 wrap-break-word text-ink">{v}</dd>
            </Item>
          ))}
        </dl>
      </Section>

      {/* ── Elsewhere ────────────────────────────────────── */}
      <Section className="mt-20">
        <Item>
          <h3 className="mb-5 flex items-baseline gap-3 font-mono text-[13px] tracking-wider text-ink-mute">
            <span className="text-coral">##</span>
            {ui.home.elsewhereHeading}
            <span className="h-px flex-1 self-center bg-hairline" aria-hidden="true" />
          </h3>
        </Item>

        <div className="grid gap-4 sm:grid-cols-2">
          {elsewhere.map(({ href, label }) => {
            const [title, sub] = label.split(/\s+—\s+/);
            return (
              <Item key={href}>
                <Link
                  href={href}
                  className="group block rounded-lg border border-hairline bg-card p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-mint/35 hover:shadow-[0_12px_40px_-16px_rgba(122,214,170,0.25)]"
                >
                  <span className="flex items-center justify-between">
                    <span className="font-display text-xl text-ink transition-colors group-hover:text-mint">
                      {title}
                    </span>
                    <span
                      className="font-mono text-mint transition-transform duration-300 group-hover:translate-x-1"
                      aria-hidden="true"
                    >
                      →
                    </span>
                  </span>
                  {sub && (
                    <span className="mt-1.5 block font-mono text-xs leading-relaxed text-ink-mute">
                      {sub}
                    </span>
                  )}
                </Link>
              </Item>
            );
          })}
        </div>
      </Section>
    </div>
  );
}
