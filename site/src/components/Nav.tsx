import { NavLink } from "react-router-dom";
import { useLang } from "../context/LanguageContext";
import type { Lang } from "../i18n/types";

type NavProps = {
  onOpenTerminal: () => void;
};

export default function Nav({ onOpenTerminal }: NavProps) {
  const { lang, setLang, ui } = useLang();

  const links = [
    { to: "/", label: ui.nav.home },
    { to: "/about", label: ui.nav.about },
    { to: "/projects", label: ui.nav.projects },
  ];

  return (
    <nav className="nav" aria-label="Site navigation">
      <div className="nav-inner">
        <div className="nav-links" role="list">
          {links.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/"}
              role="listitem"
              className={({ isActive }) => (isActive ? "active" : undefined)}
            >
              {({ isActive }) => (
                <span aria-current={isActive ? "page" : undefined}>
                  {label}
                </span>
              )}
            </NavLink>
          ))}

          <button
            className="nav-term"
            onClick={onOpenTerminal}
            aria-label={ui.nav.termAriaLabel}
          >
            <span className="prompt" aria-hidden="true">›_</span>{" "}
            {ui.nav.termLabel}
          </button>

          <div className="nav-lang" aria-label={ui.nav.langToggleAriaLabel}>
            {(["en", "pt"] as Lang[]).map((l, i) => (
              <>
                {i > 0 && (
                  <span key={`sep-${l}`} className="nav-lang-sep" aria-hidden="true">
                    /
                  </span>
                )}
                <button
                  key={l}
                  onClick={() => setLang(l)}
                  className={lang === l ? "lang-active" : undefined}
                  aria-pressed={lang === l}
                >
                  {l.toUpperCase()}
                </button>
              </>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}
