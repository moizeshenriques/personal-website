// App shell — quiet nav, hash routing, terminal toggle, tweaks
const { useState: useS, useEffect: useE } = React;

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "paperTone": "midnight",
  "accent": "coral"
}/*EDITMODE-END*/;

const PAPER_TONES = {
  midnight: { paper: "#0c1a2e", paper2: "#14253e", rgb: "12, 26, 46",
              ink: "#c8ede0", inkSoft: "#8fb9ab", inkMute: "#5d8275",
              hairline: "rgba(200, 237, 224, 0.13)",
              cardBg: "rgba(200, 237, 224, 0.035)" },
  ocean:    { paper: "#0a1f33", paper2: "#132e48", rgb: "10, 31, 51",
              ink: "#b8e4d6", inkSoft: "#83b3a4", inkMute: "#577a6d",
              hairline: "rgba(184, 228, 214, 0.14)",
              cardBg: "rgba(184, 228, 214, 0.035)" },
  noir:     { paper: "#0a1118", paper2: "#101a26", rgb: "10, 17, 24",
              ink: "#d4f0e3", inkSoft: "#94beae", inkMute: "#5e8275",
              hairline: "rgba(212, 240, 227, 0.12)",
              cardBg: "rgba(212, 240, 227, 0.03)" },
  cream:    { paper: "#f3ede1", paper2: "#ebe3d2", rgb: "243, 237, 225",
              ink: "#1a1814", inkSoft: "#46423a", inkMute: "#8a8473",
              hairline: "rgba(26, 24, 20, 0.14)",
              cardBg: "rgba(255, 255, 255, 0.4)" },
};

const ACCENT_OPTIONS = {
  coral:  "oklch(76% 0.14 32)",
  amber:  "oklch(82% 0.14 75)",
  mint:   "oklch(82% 0.13 165)",
  sky:    "oklch(80% 0.11 230)",
  lilac:  "oklch(78% 0.12 305)",
};

function App() {
  const [page, setPage] = useS(getHashPage());
  const [termOpen, setTermOpen] = useS(false);
  const [t, setTweak] = window.useTweaks(TWEAK_DEFAULTS);

  // hash routing
  useE(() => {
    const onHash = () => setPage(getHashPage());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  // scroll to top on page change
  useE(() => {
    window.scrollTo(0, 0);
  }, [page]);

  // global hotkey: ~ toggles terminal
  useE(() => {
    const onKey = (e) => {
      if (termOpen && (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA")) return;
      if (e.key === "`" || e.key === "~") {
        e.preventDefault();
        setTermOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [termOpen]);

  // apply tweak vars
  useE(() => {
    const r = document.documentElement.style;
    const tone = PAPER_TONES[t.paperTone] || PAPER_TONES.midnight;
    r.setProperty("--paper", tone.paper);
    r.setProperty("--paper-2", tone.paper2);
    r.setProperty("--paper-rgb", tone.rgb);
    r.setProperty("--ink", tone.ink);
    r.setProperty("--ink-soft", tone.inkSoft);
    r.setProperty("--ink-mute", tone.inkMute);
    r.setProperty("--hairline", tone.hairline);
    r.setProperty("--card-bg", tone.cardBg);
    r.setProperty("--coral", ACCENT_OPTIONS[t.accent] || ACCENT_OPTIONS.coral);
  }, [t.paperTone, t.accent]);

  const nav = (p) => {
    if (p === page) return;
    window.location.hash = "/" + p;
    setPage(p);
  };

  return (
    <>
      <TopNav page={page} onNav={nav} onTerm={() => setTermOpen(true)} />

      <main>
        {page === "home" && <window.HomePage onNav={nav} />}
        {page === "about" && <window.AboutPage onNav={nav} />}
        {page === "projects" && <window.ProjectsPage onNav={nav} />}
      </main>

      <window.TerminalOverlay
        open={termOpen}
        onClose={() => setTermOpen(false)}
        onNav={nav}
      />

      <window.TweaksPanel title="Tweaks">
        <window.TweakSection label="Theme">
          <window.TweakSelect
            label="Paper tone"
            value={t.paperTone}
            options={Object.keys(PAPER_TONES)}
            onChange={(v) => setTweak("paperTone", v)}
          />
          <window.TweakSelect
            label="Accent color"
            value={t.accent}
            options={Object.keys(ACCENT_OPTIONS)}
            onChange={(v) => setTweak("accent", v)}
          />
        </window.TweakSection>
        <window.TweakSection label="Try it">
          <window.TweakButton label="open terminal mode" onClick={() => setTermOpen(true)} />
        </window.TweakSection>
      </window.TweaksPanel>
    </>
  );
}

function TopNav({ page, onNav, onTerm }) {
  const links = [
    { id: "home",     label: "home" },
    { id: "about",    label: "about" },
    { id: "projects", label: "projects" },
  ];
  return (
    <nav className="nav">
      <div className="nav-inner">
        <div className="nav-links">
          {links.map((l) => (
            <a
              key={l.id}
              href={"#/" + l.id}
              className={page === l.id ? "active" : ""}
              onClick={(e) => { e.preventDefault(); onNav(l.id); }}
            >
              {l.label}
            </a>
          ))}
          <button className="nav-term" onClick={onTerm} title="open terminal (press ~)">
            <span className="prompt">›_</span> term
          </button>
        </div>
      </div>
    </nav>
  );
}

function getHashPage() {
  const h = (window.location.hash || "").replace(/^#\/?/, "");
  if (["home", "about", "projects"].includes(h)) return h;
  return "home";
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
