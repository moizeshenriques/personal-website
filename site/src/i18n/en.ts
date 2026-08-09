import enData from "../data";
import type { Locale } from "./types";

const en: Locale = {
  data: enData,
  ui: {
    nav: {
      home: "home",
      experience: "experience",
      projects: "projects",
      termLabel: "term",
      termAriaLabel: "Open terminal overlay (press ~ to toggle)",
      langToggleAriaLabel: "Switch language",
    },
    home: {
      lead1Before: "I'm ",
      lead1After:
        ", a Computer Science graduate from Tufts. I work on systems-shaped problems (protocols, compilers, virtual machines) and care about the interface between people and the software underneath them.",
      lead2:
        "Originally from Alexandria, in the Brazilian Northeast, I pair Computer Science with Human Factors design and gravitate toward interdisciplinary work (across engineering, design, research, and social impact).",
      openToWork: "Open to work",
      kv: {
        email: "email",
        github: "github",
        linkedin: "linkedin",
        resume: "résumé",
      },
      educationHeading: "education",
      courseworkLabel: "relevant coursework",
      honorsHeading: "honors & awards",
      blogHeading: "blog",
      blogEmpty:
        "Notes on systems, design, and the things I build — coming soon.",
    },
    experience: {
      relevantHeading: "relevant engineering experience",
      otherHeading: "other experience",
      skillsHeading: "skills",
    },
    projects: {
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
