"use client";

import { useLang } from "@/context/LanguageContext";

export default function Footer() {
  const { data, ui } = useLang();
  // Split "press ~ for terminal" / "pressione ~ para o terminal" on the tilde
  const [before, after] = ui.footer.termHint.split("~");

  return (
    <footer className="mt-24 border-t border-hairline pt-8 pb-10 font-mono text-xs text-ink-mute">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-3">
        <span className="whitespace-nowrap">
          © {new Date().getFullYear()}{" "}
          <span className="font-display text-sm italic text-ink-soft">
            moizés almeida
          </span>
        </span>

        <span className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <a
            className="link-wipe text-ink-soft transition-colors hover:text-mint"
            href={`https://github.com/${data.github}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            github
          </a>
          <a
            className="link-wipe text-ink-soft transition-colors hover:text-mint"
            href={`https://linkedin.com/in/${data.linkedin}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            linkedin
          </a>
          <a
            className="link-wipe text-ink-soft transition-colors hover:text-mint"
            href={`mailto:${data.email}`}
          >
            email
          </a>
        </span>

        <span className="whitespace-nowrap">
          {before}
          <kbd className="rounded-[3px] border border-hairline px-1.5 py-px font-mono">
            ~
          </kbd>
          {after}
        </span>
      </div>
    </footer>
  );
}
