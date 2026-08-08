import { useLang } from "../context/LanguageContext";
import Footer from "../components/Footer";
import Reveal from "../components/Reveal";

export default function AboutPage() {
  const { data, ui } = useLang();
  const s = ui.about.sections;

  return (
    <div className="page wrap">
      <h1 className="h1">{ui.nav.about}</h1>

      {/* ── Education ────────────────────────────────────── */}
      <Reveal as="h2" className="sec">
        {s.education}
      </Reveal>
      {data.education.map((e, i) => (
        <Reveal as="div" className="block" key={i} delay={i * 70}>
          <div className="block-head">
            <span className="block-title">{e.school}</span>
            <span className="block-when">{e.when}</span>
          </div>
          <div className="block-sub">
            {e.degree} · {e.where}
          </div>
          <p style={{ margin: 0, color: "var(--ink-soft)" }}>{e.detail}</p>
        </Reveal>
      ))}

      <Reveal style={{ marginTop: "1.5rem" }}>
        <div
          className="mono"
          style={{ fontSize: 12, color: "var(--ink-mute)", marginBottom: 8 }}
        >
          {ui.about.courseworkLabel}
        </div>
        <div className="chips">
          {data.coursework.map((c) => (
            <span key={c} className="chip">
              {c}
            </span>
          ))}
        </div>
      </Reveal>

      {/* ── Engineering experience ───────────────────────── */}
      <Reveal as="h2" className="sec">
        {s.engineeringExp}
      </Reveal>
      {data.engineering.map((e, i) => (
        <Reveal as="div" className="block" key={i} delay={i * 70}>
          <div className="block-head">
            <span className="block-title">{e.org}</span>
            <span className="block-when">{e.when}</span>
          </div>
          <div className="block-sub">
            {e.role} · {e.where}
          </div>
          <ul className="term" style={{ marginBottom: "0.85rem" }}>
            {e.bullets.map((b, j) => (
              <li key={j}>{b}</li>
            ))}
          </ul>
          <div className="chips">
            {e.stack.map((skill) => (
              <span key={skill} className="chip">
                {skill}
              </span>
            ))}
          </div>
        </Reveal>
      ))}

      {/* ── Teaching experience ──────────────────────────── */}
      <Reveal as="h2" className="sec">
        {s.teachingExp}
      </Reveal>
      {data.teaching.map((e, i) => (
        <Reveal as="div" className="block" key={i} delay={i * 70}>
          <div className="block-head">
            <span className="block-title">{e.role}</span>
            <span className="block-when">{e.when}</span>
          </div>
          <div className="block-sub">{e.org}</div>
          <p style={{ margin: 0, color: "var(--ink-soft)" }}>{e.note}</p>
        </Reveal>
      ))}

      {/* ── Skills ──────────────────────────────────────── */}
      <Reveal as="h2" className="sec">
        {s.skills}
      </Reveal>
      <Reveal as="dl" className="kv">
        {Object.entries(data.skills).map(([category, items]) => (
          <div key={category} style={{ display: "contents" }}>
            <dt>{category.toLowerCase()}</dt>
            <dd>{items.join(", ")}</dd>
          </div>
        ))}
      </Reveal>

      {/* ── Honors & awards ─────────────────────────────── */}
      <Reveal as="h2" className="sec">
        {s.honors}
      </Reveal>
      {data.awards.map((a, i) => (
        <Reveal as="div" className="block" key={i} delay={i * 70}>
          <div className="block-head">
            <span className="block-title">{a.title}</span>
            <span className="block-when">{a.year}</span>
          </div>
          <div className="block-sub">{a.org}</div>
          <p style={{ margin: 0, color: "var(--ink-soft)" }}>{a.body}</p>
        </Reveal>
      ))}

      <Footer />
    </div>
  );
}
