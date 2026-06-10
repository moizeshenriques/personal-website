import enData from "../data";
import type { Locale } from "./types";

const en: Locale = {
  data: enData,
  ui: {
    nav: {
      home: "home",
      about: "about",
      projects: "projects",
      termLabel: "term",
      termAriaLabel: "Open terminal overlay (press ~ to toggle)",
      langToggleAriaLabel: "Switch language",
    },
    home: {
      lead1Before: "I'm ",
      lead1After:
        ", a Computer Science graduate from Tufts. I work on systems-shaped problems — protocols, compilers, virtual machines — and care about the interface between people and the software underneath them.",
      lead2:
        "Originally from Alexandria, in the Brazilian Northeast, I pair Computer Science with Human Factors design and gravitate toward interdisciplinary work — across engineering, design, research, and social impact.",
      caption: "Alexandria, BR → Somerville, MA",
      kv: {
        education: "education",
        gpa: "gpa",
        from: "from",
        basedIn: "based in",
        email: "email",
        github: "github",
        linkedin: "linkedin",
        resume: "résumé",
      },
      elsewhereHeading: "elsewhere on this site",
      elsewhereAbout: "About — experience, education & honors",
      elsewhereProjects: "Projects — four things I built from scratch",
    },
    about: {
      courseworkLabel: "relevant coursework",
      sections: {
        education: "education",
        engineeringExp: "experience — engineering",
        teachingExp: "experience — teaching",
        skills: "skills",
        honors: "honors & awards",
      },
    },
    projects: {
      intro:
        "Mostly systems-shaped: protocols, compilers, virtual machines. The kind of work where the only way out is reading the assembly your code compiles to.",
      statusLabels: {
        completed: "completed",
        "in-progress": "in progress",
        planned: "planned",
      },
    },
    footer: {
      termHint: "press ~ for terminal",
    },
  },
};

export default en;
