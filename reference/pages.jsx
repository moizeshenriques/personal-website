// Pages — quiet single-column dev folio. No reveal animations.
// Globals: window.DATA, React

const { useState } = React;

// ── HOME ────────────────────────────────────────────────
function HomePage({ onNav }) {
  const D = window.DATA;
  const primaryEd = D.education[0];
  return (
    <div className="page wrap">
      <h1 className="h1">home</h1>

      <div className="hero">
        <div className="hero-copy">
          <p className="lead">
            I'm <strong style={{ color: "var(--ink)", fontWeight: 500 }}>Moizés Almeida</strong>, a Computer Science graduate at Tufts. I work on systems-shaped problems — protocols, compilers, virtual machines — and care about the interface between people and the software underneath them.
          </p>
          <p className="lead soft">
            Originally from Alexandria, in the Brazilian Northeast, I pair Computer Science with Human Factors design and gravitate toward interdisciplinary work — across engineering, design, research, and social impact.
          </p>
        </div>
        <figure className="hero-photo">
          <img src="assets/portrait.jpg" alt="Moizes Almeida" />
          <figcaption>Alexandria, BR → Somerville, MA</figcaption>
        </figure>
      </div>

      <dl className="kv" style={{ marginTop: "2rem" }}>
        <dt>education</dt>
        <dd>{primaryEd.degree}, Tufts University — May 2026</dd>
        <dt>gpa</dt>
        <dd>3.65 · Dean's List, all semesters</dd>
        <dt>from</dt>
        <dd>{D.origin}</dd>
        <dt>based in</dt>
        <dd>{D.location}</dd>
        <dt>email</dt>
        <dd><a href={"mailto:" + D.email}>{D.email}</a></dd>
        <dt>github</dt>
        <dd><a href={"https://github.com/" + D.github} target="_blank" rel="noopener noreferrer">github.com/{D.github}</a></dd>
        <dt>linkedin</dt>
        <dd><a href={"https://linkedin.com/in/" + D.linkedin} target="_blank" rel="noopener noreferrer">linkedin.com/in/{D.linkedin}</a></dd>
        <dt>résumé</dt>
        <dd><a href="Resume - Moizes Almeida.pdf" download>Resume - Moizes Almeida.pdf</a></dd>
      </dl>

      <h2 className="sec">elsewhere on this site</h2>
      <ul className="term">
        <li><button className="navlink" onClick={() => onNav("about")}>About — experience, education & honors</button></li>
        <li><button className="navlink" onClick={() => onNav("projects")}>Projects — four things I built from scratch</button></li>
      </ul>

      <FooterBar />
    </div>);

}

// ── ABOUT ───────────────────────────────────────────────
function AboutPage({ onNav }) {
  const D = window.DATA;
  return (
    <div className="page wrap">
      <h1 className="h1">about</h1>

      {/* education */}
      <h2 className="sec">education</h2>
      {D.education.map((e, i) =>
      <div className="block" key={i}>
          <div className="block-head">
            <span className="block-title">{e.school}</span>
            <span className="block-when">{e.when}</span>
          </div>
          <div className="block-sub">{e.degree} · {e.where}</div>
          <p style={{ margin: 0, color: "var(--ink-soft)" }}>{e.detail}</p>
        </div>
      )}

      <div style={{ marginTop: "1.5rem" }}>
        <div className="mono" style={{ fontSize: 12, color: "var(--ink-mute)", marginBottom: 8 }}>relevant coursework</div>
        <div className="chips">
          {D.coursework.map((c) => <span key={c} className="chip">{c}</span>)}
        </div>
      </div>

      {/* engineering experience */}
      <h2 className="sec">experience — engineering</h2>
      {D.engineering.map((e, i) =>
      <div className="block" key={i}>
          <div className="block-head">
            <span className="block-title">{e.org}</span>
            <span className="block-when">{e.when}</span>
          </div>
          <div className="block-sub">{e.role} · {e.where}</div>
          <ul className="term" style={{ marginBottom: "0.85rem" }}>
            {e.bullets.map((b, j) => <li key={j}>{b}</li>)}
          </ul>
          <div className="chips">
            {e.stack.map((s) => <span key={s} className="chip">{s}</span>)}
          </div>
        </div>
      )}

      {/* teaching experience */}
      <h2 className="sec">experience — teaching</h2>
      {D.teaching.map((e, i) =>
      <div className="block" key={i}>
          <div className="block-head">
            <span className="block-title">{e.role}</span>
            <span className="block-when">{e.when}</span>
          </div>
          <div className="block-sub">{e.org}</div>
          <p style={{ margin: 0, color: "var(--ink-soft)" }}>{e.note}</p>
        </div>
      )}

      {/* skills */}
      <h2 className="sec">skills</h2>
      <dl className="kv">
        {Object.entries(D.skills).map(([k, v]) =>
        <React.Fragment key={k}>
            <dt>{k.toLowerCase()}</dt>
            <dd>{v.join(", ")}</dd>
          </React.Fragment>
        )}
      </dl>

      {/* honors & awards */}
      <h2 className="sec">honors & awards</h2>
      {D.awards.map((a, i) =>
      <div className="block" key={i}>
          <div className="block-head">
            <span className="block-title">{a.title}</span>
            <span className="block-when">{a.year}</span>
          </div>
          <div className="block-sub">{a.org}</div>
          <p style={{ margin: 0, color: "var(--ink-soft)" }}>{a.body}</p>
        </div>
      )}

      <FooterBar />
    </div>);

}

// ── PROJECTS ────────────────────────────────────────────
function ProjectsPage({ onNav }) {
  const D = window.DATA;
  return (
    <div className="page wrap">
      <h1 className="h1">projects</h1>

      <p className="lead soft">
        Mostly systems-shaped: protocols, compilers, virtual machines. The kind of work where the only way out is reading the assembly your code compiles to.
      </p>

      <ul className="plist" style={{ marginTop: "2rem" }}>
        {D.projects.map((p) =>
        <li key={p.n}>
            <div className="block-head">
              <span className="block-title">
                <span className="mono" style={{ color: "var(--ink-mute)", marginRight: 8, fontSize: 13 }}>{p.n}</span>
                {p.title}
                {p.status &&
              <span className={"status " + p.status}>{p.status.replace("-", " ")}</span>
              }
              </span>
              <span className="block-when">{p.year}</span>
            </div>
            <div className="block-sub">{p.kicker}</div>
            <p style={{ color: "var(--ink-soft)", margin: "0 0 0.75rem" }}>{p.blurb}</p>
            <p style={{ color: "var(--ink-soft)", margin: "0 0 0.85rem" }}>{p.detail}</p>
            {p.metric &&
          <div className="mono" style={{ fontSize: 12, color: "var(--mint)" }}>
              → {p.metric}
            </div>
          }
            <div className="chips" style={{ marginTop: "0.85rem" }}>
              {p.stack.map((s) => <span key={s} className="chip">{s}</span>)}
            </div>
            {p.status === "completed" && p.repo &&
          <div style={{ marginTop: "0.85rem" }}>
              <a className="repo-link" href={p.repo} target="_blank" rel="noopener noreferrer">
                → {p.repo.replace(/^https?:\/\//, "")}
              </a>
            </div>
          }
          </li>
        )}
      </ul>

      <FooterBar />
    </div>);

}

// ── shared bits ─────────────────────────────────────────
function FooterBar() {
  return (
    <footer>
      <div className="fline">
        <span>© {new Date().getFullYear()} moizes almeida</span>
        <span>
          press <kbd style={{ padding: "1px 5px", border: "1px solid var(--hairline)", borderRadius: 3, fontFamily: "inherit" }}>~</kbd> for terminal
        </span>
      </div>
    </footer>);

}

// Inline button styles for in-text "navlink" and "copybtn"
const __extraCSS = document.createElement("style");
__extraCSS.textContent = `
  button.navlink {
    background: none;
    border: none;
    padding: 0;
    font: inherit;
    color: var(--ink-soft);
    cursor: pointer;
    border-bottom: 1px solid var(--ink-mute);
    transition: color 0.15s, border-color 0.15s;
    text-align: left;
  }
  button.navlink:hover { color: var(--coral); border-bottom-color: var(--coral); }
  button.copybtn {
    background: none;
    border: none;
    font-family: "JetBrains Mono", monospace;
    font-size: 12px;
    color: var(--ink-mute);
    cursor: pointer;
    padding: 0 0.25rem;
    transition: color 0.15s;
  }
  button.copybtn:hover { color: var(--mint); }
`;
document.head.appendChild(__extraCSS);

Object.assign(window, { HomePage, AboutPage, ProjectsPage });