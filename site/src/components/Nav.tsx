"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLang } from "@/context/LanguageContext";
import type { Lang } from "@/i18n/types";

type NavProps = {
  onOpenTerminal: () => void;
};

export default function Nav({ onOpenTerminal }: NavProps) {
  const pathname = usePathname();
  const { lang, setLang, ui } = useLang();

  const links = [
    { to: "/", label: ui.nav.home },
    { to: "/experience", label: ui.nav.experience },
    { to: "/projects", label: ui.nav.projects },
  ];

  return (
    <nav
      className="sticky top-0 z-40 border-b border-hairline bg-paper/85 backdrop-blur-md"
      aria-label="Site navigation"
    >
      <div className="mx-auto flex w-full max-w-3xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-6 py-3.5">
        <Link
          href="/"
          className="font-display text-xl leading-none text-ink transition-colors hover:text-mint"
          aria-label="Moizés Almeida — home"
        >
          m<span className="italic text-mint">a</span>.
        </Link>

        <div className="flex min-w-0 flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[13px]">
          {links.map(({ to, label }) => {
            const active = pathname === to;
            return (
              <Link
                key={to}
                href={to}
                aria-current={active ? "page" : undefined}
                className={`link-wipe transition-colors ${
                  active
                    ? "link-wipe-on text-ink [&::after]:bg-coral"
                    : "text-ink-mute hover:text-ink"
                }`}
              >
                {label}
              </Link>
            );
          })}

          <button
            className="cursor-pointer whitespace-nowrap border border-hairline px-2.5 py-1 text-[13px] text-ink transition-colors hover:border-mint hover:text-mint"
            onClick={onOpenTerminal}
            aria-label={ui.nav.termAriaLabel}
          >
            <span className="text-mint" aria-hidden="true">
              ›_
            </span>{" "}
            {ui.nav.termLabel}
          </button>

          <div
            className="flex items-center gap-1.5 text-xs text-ink-mute"
            aria-label={ui.nav.langToggleAriaLabel}
          >
            {(["en", "pt"] as Lang[]).map((l, i) => (
              <span key={l} className="flex items-center gap-1.5">
                {i > 0 && (
                  <span className="opacity-50" aria-hidden="true">
                    /
                  </span>
                )}
                <button
                  onClick={() => setLang(l)}
                  aria-pressed={lang === l}
                  className={`cursor-pointer tracking-wider transition-colors ${
                    lang === l
                      ? "font-medium text-ink"
                      : "text-ink-mute hover:text-ink"
                  }`}
                >
                  {l.toUpperCase()}
                </button>
              </span>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}
