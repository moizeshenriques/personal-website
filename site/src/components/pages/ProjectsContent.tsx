"use client";

import { useLang } from "@/context/LanguageContext";
import PageHeading from "@/components/PageHeading";
import Chips from "@/components/Chips";
import { Section, Item, Rise } from "@/components/motion";
import type { ProjectStatus } from "@/data";

const statusStyles: Record<ProjectStatus, string> = {
  completed: "text-mint",
  "in-progress": "text-coral",
  planned: "text-ink-mute",
};

export default function ProjectsContent() {
  const { data, ui } = useLang();

  return (
    <div>
      <PageHeading path="projects" />

      <Rise>
        <p className="max-w-[58ch] text-[17px] leading-relaxed text-ink-soft">
          {ui.projects.intro}
        </p>
      </Rise>

      <Section className="mt-12" amount={0.05}>
        <ul className="grid gap-5">
          {data.projects.map((p) => (
            <li key={p.n}>
              <Item className="group relative overflow-hidden rounded-xl border border-hairline bg-card p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-mint/35 hover:shadow-[0_16px_48px_-20px_rgba(122,214,170,0.3)] md:p-7">
                {/* Oversized serif numeral, receding into the background */}
                <span
                  className="pointer-events-none absolute -top-3 right-4 font-display text-[5.5rem] italic leading-none text-ink-mute/12 transition-colors duration-500 group-hover:text-mint/15"
                  aria-hidden="true"
                >
                  {p.n}
                </span>

                <div className="relative">
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <h2 className="font-display text-[1.55rem] leading-tight text-ink transition-colors duration-300 group-hover:text-mint">
                      {p.title}
                    </h2>
                    {p.status && (
                      <span
                        className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-current px-2 py-px font-mono text-[11px] tracking-wide opacity-90 ${statusStyles[p.status]}`}
                      >
                        <span
                          className="h-1.5 w-1.5 rounded-full bg-current"
                          aria-hidden="true"
                        />
                        {ui.projects.statusLabels[p.status] ??
                          p.status.replace("-", " ")}
                      </span>
                    )}
                    <span className="ml-auto font-mono text-xs text-ink-mute">
                      {p.year}
                    </span>
                  </div>

                  <div className="mt-1.5 font-mono text-xs text-coral">
                    {p.kicker}
                  </div>

                  <p className="mt-4 max-w-[62ch] leading-relaxed text-ink-soft">
                    {p.blurb}
                  </p>
                  <p className="mt-3 max-w-[62ch] leading-relaxed text-ink-soft">
                    {p.detail}
                  </p>

                  {p.metric && (
                    <div className="mt-4 font-mono text-xs text-mint">
                      <span
                        className="inline-block transition-transform duration-300 group-hover:translate-x-1"
                        aria-hidden="true"
                      >
                        →
                      </span>{" "}
                      {p.metric}
                    </div>
                  )}

                  <div className="mt-5">
                    <Chips items={p.stack} />
                  </div>

                  {(p.repo || p.live) && (
                    <div className="mt-5 flex flex-wrap gap-x-8 gap-y-1.5 font-mono text-xs">
                      {p.live && (
                        <a
                          className="link-wipe text-ink-soft transition-colors hover:text-mint"
                          href={p.live}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          ↗ {p.live.replace(/^https?:\/\//, "")}
                        </a>
                      )}
                      {p.repo && (
                        <a
                          className="link-wipe text-ink-soft transition-colors hover:text-mint"
                          href={p.repo}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          → {p.repo.replace(/^https?:\/\//, "")}
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </Item>
            </li>
          ))}
        </ul>
      </Section>
    </div>
  );
}
