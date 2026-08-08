import { useNavigate } from "react-router-dom";
import { useLang } from "../context/LanguageContext";
import Footer from "../components/Footer";
import Reveal from "../components/Reveal";
import Typewriter from "../components/Typewriter";

export default function HomePage() {
  const navigate = useNavigate();
  const { data, ui } = useLang();
  const ed = data.education[0];

  return (
    <div className="page wrap">
      <h1 className="h1">{ui.nav.home}</h1>

      <div className="hero-term mono">
        <span className="hero-term-prompt">visitor@moizes&nbsp;~&nbsp;%</span>{" "}
        <Typewriter text="whoami" className="hero-term-cmd" />
      </div>

      <div className="hero">
        <div className="hero-copy">
          <p className="lead rise" style={{ animationDelay: "0.55s" }}>
            {ui.home.lead1Before}
            <strong style={{ color: "var(--ink)", fontWeight: 500 }}>
              Moizés Almeida
            </strong>
            {ui.home.lead1After}
          </p>
          <p className="lead soft rise" style={{ animationDelay: "0.75s" }}>
            {ui.home.lead2}
          </p>
        </div>
        <figure className="hero-photo rise" style={{ animationDelay: "0.35s" }}>
          <img src="/assets/portrait.jpg" alt="Moizés Almeida" />
        </figure>
      </div>

      <Reveal as="dl" className="kv" style={{ marginTop: "2rem" }}>
        <dt>{ui.home.kv.education}</dt>
        <dd>{ed.degree}, Tufts University — May 2026</dd>
        <dt>{ui.home.kv.gpa}</dt>
        <dd>3.65 · Dean's List, all semesters</dd>
        <dt>{ui.home.kv.basedIn}</dt>
        <dd>{data.location}</dd>
        <dt>{ui.home.kv.email}</dt>
        <dd>
          <a href={`mailto:${data.email}`}>{data.email}</a>
        </dd>
        <dt>{ui.home.kv.github}</dt>
        <dd>
          <a
            href={`https://github.com/${data.github}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            github.com/{data.github}
          </a>
        </dd>
        <dt>{ui.home.kv.linkedin}</dt>
        <dd>
          <a
            href={`https://linkedin.com/in/${data.linkedin}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            linkedin.com/in/{data.linkedin}
          </a>
        </dd>
        <dt>{ui.home.kv.resume}</dt>
        <dd>
          <a href="/assets/Resume - Moizes Almeida.pdf" download>
            Resume - Moizes Almeida.pdf
          </a>
        </dd>
      </Reveal>

      <Reveal as="h2" className="sec">
        {ui.home.elsewhereHeading}
      </Reveal>
      <Reveal as="ul" className="term">
        <li>
          <button className="navlink" onClick={() => navigate("/about")}>
            {ui.home.elsewhereAbout}
          </button>
        </li>
        <li>
          <button className="navlink" onClick={() => navigate("/projects")}>
            {ui.home.elsewhereProjects}
          </button>
        </li>
      </Reveal>

      <Footer />
    </div>
  );
}
