import { useLang } from "../context/LanguageContext";
import Footer from "../components/Footer";

export default function ProjectsPage() {
  const { data, ui } = useLang();

  return (
    <div className="page wrap">
      <h1 className="h1">{ui.nav.projects}</h1>

      <p className="lead soft">{ui.projects.intro}</p>

      <ul className="plist" style={{ marginTop: "2rem" }}>
        {data.projects.map((p) => (
          <li key={p.n}>
            <div className="block-head">
              <span className="block-title">
                <span
                  className="mono"
                  style={{
                    color: "var(--ink-mute)",
                    marginRight: 8,
                    fontSize: 13,
                  }}
                >
                  {p.n}
                </span>
                {p.title}
                {p.status && (
                  <span className={`status ${p.status}`}>
                    {ui.projects.statusLabels[p.status] ?? p.status.replace("-", " ")}
                  </span>
                )}
              </span>
              <span className="block-when">{p.year}</span>
            </div>

            <div className="block-sub">{p.kicker}</div>

            <p style={{ color: "var(--ink-soft)", margin: "0 0 0.75rem" }}>
              {p.blurb}
            </p>
            <p style={{ color: "var(--ink-soft)", margin: "0 0 0.85rem" }}>
              {p.detail}
            </p>

            {p.metric && (
              <div
                className="mono"
                style={{ fontSize: 12, color: "var(--mint)" }}
              >
                → {p.metric}
              </div>
            )}

            <div className="chips" style={{ marginTop: "0.85rem" }}>
              {p.stack.map((s) => (
                <span key={s} className="chip">
                  {s}
                </span>
              ))}
            </div>

            {((p.status === "completed" && p.repo) || p.live) && (
              <div
                style={{
                  marginTop: "0.85rem",
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "0.35rem 1.25rem",
                }}
              >
                {p.live && (
                  <a
                    className="repo-link"
                    href={p.live}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    ↗ {p.live.replace(/^https?:\/\//, "")}
                  </a>
                )}
                {p.status === "completed" && p.repo && (
                  <a
                    className="repo-link"
                    href={p.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    → {p.repo.replace(/^https?:\/\//, "")}
                  </a>
                )}
              </div>
            )}
          </li>
        ))}
      </ul>

      <Footer />
    </div>
  );
}
