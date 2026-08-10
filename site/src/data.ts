// Single source of truth — ported from reference/data.jsx

export type NowItem = {
  kind: string;
  text: string;
};

/**
 * A single work/experience entry. Engineering-style roles carry `bullets`,
 * `stack`, and `where`; teaching/community-style roles carry a `note`. The
 * renderer adapts to whichever fields are present.
 */
export type ExperienceEntry = {
  role: string;
  org: string;
  where?: string;
  when: string;
  bullets?: string[];
  note?: string;
  stack?: string[];
};

export type Experience = {
  relevant: ExperienceEntry[];
  other: ExperienceEntry[];
};

export type ProjectStatus = "completed" | "in-progress" | "planned";

export type Project = {
  n: string;
  title: string;
  status: ProjectStatus;
  repo: string;
  live?: string;
  kicker: string;
  stack: string[];
  blurb: string;
  detail: string;
  metric: string;
  year: string;
};

export type Skills = Record<string, string[]>;

export type SpokenLanguage = {
  name: string;
  level: string;
};

export type Award = {
  title: string;
  org: string;
  year: string;
  body: string;
};

export type Education = {
  school: string;
  where: string;
  degree: string;
  when: string;
  detail: string;
};

export type BlogPost = {
  title: string;
  kind: string;
  year: string;
  blurb: string;
  tags: string[];
  /** Link to the published piece (opens in a new tab). */
  href: string;
};

export type SiteData = {
  name: string;
  fullName: string;
  tagline: string;
  location: string;
  origin: string;
  email: string;
  emailAlt: string;
  phone: string;
  github: string;
  linkedin: string;
  now: NowItem[];
  experience: Experience;
  projects: Project[];
  skills: Skills;
  spokenLanguages: SpokenLanguage[];
  awards: Award[];
  coursework: string[];
  education: Education[];
  blog: BlogPost[];
};

const data: SiteData = {
  name: "Moizes Almeida",
  fullName: "Moizés Henriques da Silva Almeida",
  tagline:
    "Interdisciplinary engineer building at the seams of tech, design, and the natural world.",
  location: "Somerville, MA",
  origin: "Alexandria/RN, Brazil",
  email: "moizes.almeida@tufts.edu",
  emailAlt: "moizes.henriques@gmail.com",
  phone: "(781) 921-8892",
  github: "moizeshenriques",
  linkedin: "moizeshenriques",

  now: [
    { kind: "studying", text: "CS Graduate @ Tufts." },
    {
      kind: "teaching",
      text: "Scheduling TF for the 150-person systems-programming course.",
    },
    {
      kind: "reading",
      text: "Papers on memory-efficient RPC; also a tomato-growing manual.",
    },
  ],

  experience: {
    relevant: [
      {
        role: "Software Engineering Intern",
        org: "Freepoint Commodities",
        where: "Stamford, CT",
        when: "Jun – Aug 2025",
        bullets: [
          "Rebuilt the core UI of a legacy C# commodity-trading platform in Angular + TypeScript + SCSS, unblocking new feature work.",
          "Refactored high-volume SQL stored procedures, cutting bank-report query time from 4 minutes to 15 seconds.",
          "Shipped advanced AG Grid features — multi-column filters, account toggling, dynamic exports, custom cell renderers — that traders use daily.",
          "Wove role-based permissions through frontend and ASP.NET Core backend, tightening security and access control for sensitive financial data.",
        ],
        stack: ["Angular", "TypeScript", "C#", "ASP.NET Core", "SQL", "SCSS"],
      },
      {
        role: "Software Development Intern",
        org: "MassEnergize",
        where: "Remote — Massachusetts",
        when: "May – Aug 2024",
        bullets: [
          "Built features for a React Native sustainability app used by 25+ communities; retention +15%.",
          "Drove crash rates down 30% through reviews, debugging, and cross-platform beta testing.",
          "Coordinated specs, bug priorities, and CI/CD release flows — deployment cycles 25% faster.",
        ],
        stack: ["React Native", "JavaScript", "Git", "CI/CD"],
      },
      {
        role: "Teaching Fellow — Machine Structure & Assembly Language",
        org: "Tufts CS",
        when: "Aug 2025 – Present",
        note: "Scheduling TF: coordinate 30+ TAs for a 150-student systems course; mentor on C, x86-64, GDB/Valgrind; write test suites and refine assignment specs.",
      },
      {
        role: "Development Analyst",
        org: "BRASA — Brazilian Student Association",
        where: "Remote",
        when: "Jul – Oct 2022",
        bullets: [
          "Built front-end tooling with a team of five for the platform powering BRASA's annual conference — the largest Brazilian-students event in the world.",
        ],
        stack: ["React", "JavaScript", "CSS"],
      },
    ],
    other: [
      {
        role: "Teaching Assistant — Machine Structure & Assembly",
        org: "Tufts CS",
        when: "Aug 2024 – Jul 2025",
        note: "Code reviews for 150+ students; co-developed assignments and assessments with the course instructor and TA team.",
      },
      {
        role: "Teaching Assistant — Introduction to Computer Science",
        org: "Tufts CS",
        when: "Aug 2023 – May 2024",
        note: "Code reviews for 300+ intro students; collaborated on course content, assignments, and assessments.",
      },
      {
        role: "Tutor — Portuguese, Calculus I, Intro CS",
        org: "Tufts StAAR Center",
        when: "Aug 2023 – Jul 2025",
        note: "Two years of 1:1 tutoring through the Student Accessibility and Academic Resources Center.",
      },
      {
        role: "Vice-President",
        org: "BRASA at Tufts",
        when: "May 2023 – May 2025",
        note: "Led cultural programming and community engagement for the Brazilian Student Association — 10+ events a year, ~35% membership growth, ongoing partnership with the Dept. of Romance Languages.",
      },
      {
        role: "Undergraduate International Peer Advisor",
        org: "Tufts International Center",
        when: "May 2023 – May 2024",
        note: "Biweekly support meetings for 70+ international students; designed onboarding materials with a 7-person team.",
      },
      {
        role: "Mentor — BRASA Pre-Foundations",
        org: "BRASA",
        when: "May 2023 – Jan 2024",
        note: "Mentored Brazilian high-schoolers through the US college application process.",
      },
    ],
  },

  projects: [
    {
      n: "01",
      title: "Atlas",
      status: "in-progress",
      repo: "https://github.com/moizeshenriques/atlas-pwa",
      live: "https://atlas-trips.vercel.app",
      kicker: "Product — Travel PWA",
      stack: ["Next.js", "TypeScript", "Tailwind", "Supabase", "Anthropic API"],
      blurb:
        "A mobile-first, installable travel-planning PWA built around Traveler DNA — a living profile of pace, interests, and budget style that personalizes AI itinerary drafting, location-aware suggestions, and trip recaps.",
      detail:
        "I built it from a high-fidelity design handoff as a real, mock-first codebase: server-side Anthropic calls power \"Fill with AI\" itineraries and an \"Atlas Nearby\" chat, with Supabase auth/Postgres and Unsplash photos dropping in behind graceful fallbacks. Highlights include an animated 8-axis interest radar, a Splitwise-style expense splitter, derived trip status, and full offline support via a service worker.",
      metric: "",
      year: "2026",
    },
    {
      n: "02",
      title: "Personal Website",
      status: "in-progress",
      repo: "https://github.com/moizeshenriques/personal-website",
      live: "https://moizeshenriques.vercel.app",
      kicker: "Design — Portfolio",
      stack: ["React", "TypeScript", "Vite", "i18n"],
      blurb:
        "The site you're reading now — a bilingual (EN/PT) personal portfolio with a keyboard-driven terminal overlay, built from a design handoff.",
      detail:
        "I built it in React + TypeScript on Vite with a hand-rolled i18n layer (English/Portuguese with persisted locale), a \"~\"-toggle terminal overlay for navigation, and a single typed data source feeding every page. Deployed on Vercel.",
      metric: "",
      year: "2026",
    },
    {
      n: "03",
      title: "filecopy",
      status: "completed",
      repo: "",
      kicker: "Networking — Custom Protocol",
      stack: ["C++", "Sockets", "Linux"],
      blurb:
        "A client–server directory transfer system built from scratch on top of UDP, with a packet-based protocol I designed myself for handling loss and recovery on hostile networks.",
      detail:
        "I wrote a sliding-window protocol that maintains 95% bandwidth utilization on high-latency links, with full error recovery on packet loss and connection failures. The protocol's framing, retransmit logic, and end-of-transfer handshake are all custom — no external networking libraries beyond raw sockets.",
      metric: "",
      year: "2025",
    },
    {
      n: "04",
      title: "RPC Framework",
      status: "completed",
      repo: "",
      kicker: "Compilers — IDL → C++",
      stack: ["Python", "C++", "Compiler Design"],
      blurb:
        "An RPC infrastructure that turns a custom Interface Definition Language into auto-generated C++ proxy and stub code, so writing distributed apps feels like writing local calls.",
      detail:
        "I built the IDL parser and the code generator that emits type-safe marshalling and unmarshalling for complex nested data structures. Internal teams reported it cut their distributed-app prototyping time by roughly 40%.",
      metric: "",
      year: "2025",
    },
    {
      n: "05",
      title: "Universal Machine",
      status: "completed",
      repo: "",
      kicker: "Architecture — 32-bit VM",
      stack: ["C", "x86-64", "qcachegrind"],
      blurb:
        "A Turing-complete 32-bit virtual machine in C — segmented memory, register-based execution, 14-instruction ISA — optimized by reading the assembly it compiles to.",
      detail:
        "I profiled with qcachegrind, analyzed the generated x86-64, and reshaped memory access patterns to reuse cached segments and minimize expensive operations. Verified the gains by running 1,000,000,000+ instruction binaries. Also implemented an HP15-C calculator emulator on top to demonstrate platform versatility.",
      metric: "",
      year: "2024",
    },
    {
      n: "06",
      title: "PPMDiff",
      status: "completed",
      repo: "",
      kicker: "Tools — Image diff",
      stack: ["C", "Unix", "Image Processing"],
      blurb:
        "A diff-style Unix tool for PPM images that computes pixel-level deltas for compression testing — designed to be fast on large bitmap files.",
      detail:
        "Implemented efficient comparison algorithms and a clean report format that mimics the feel of git diff. Used as part of a compression test pipeline.",
      metric: "",
      year: "2023",
    },
  ],

  skills: {
    Languages: ["C", "C++", "C#", "Java", "Python", "JavaScript", "TypeScript"],
    "Frameworks & Tools": [
      "React",
      "React Native",
      "Angular",
      "Node.js",
      "ASP.NET Core",
      "Git",
    ],
    "Data & Markup": ["SQL", "MongoDB", "HTML / CSS", "LaTeX"],
  },

  // Exists in data but intentionally not rendered — kept for optional future use
  spokenLanguages: [
    { name: "Portuguese", level: "Native" },
    { name: "English", level: "Full professional" },
    { name: "Spanish", level: "Limited working" },
    { name: "Italian", level: "Elementary" },
  ],

  awards: [
    {
      title: "James Schmolze Award for Excellence in Computer Science",
      org: "Tufts University",
      year: "2026",
      body: "Selected by CS faculty for demonstrating excellence in computer science and enriching the Tufts CS community.",
    },
    {
      title: "Garcia Family Foundation Scholar",
      org: "Tufts University",
      year: "2022 – 2026",
      body: "Multi-year scholarship recognizing academic promise and contribution to the Tufts community.",
    },
    {
      title: "Opportunity Funds Awardee",
      org: "Institute of International Education / U.S. Department of State",
      year: "2021 – 2022",
      body: "Funding granted to high-promise students from underrepresented backgrounds pursuing study in the United States.",
    },
    {
      title: "ACE++ Scholar",
      org: "Tufts University",
      year: "2023",
      body: "Selected as one of 15 students for an accelerated CS summer program focused on systems programming and collaborative projects.",
    },
    {
      title: "FAPERN Scholar",
      org: "Fundação de Apoio à Pesquisa do Rio Grande do Norte",
      year: "2019 – 2021",
      body: "State research foundation award supporting undergraduate research in Rio Grande do Norte, Brazil.",
    },
  ],

  coursework: [
    "Distributed Systems",
    "Web Programming",
    "Algorithms",
    "Data Structures",
    "Machine Structure & Assembly Programming",
    "Computer Interface Design",
    "Programming Languages",
    "GUI Object-Oriented Programming",
  ],

  education: [
    {
      school: "Tufts University, School of Engineering",
      where: "Medford, MA",
      degree: "B.S. Computer Science",
      when: "Aug 2022 – May 2026",
      detail: "GPA 3.65 · Dean's List, all semesters.",
    },
    {
      school: "IFRN — Instituto Federal do Rio Grande do Norte",
      where: "Pau dos Ferros, Brazil",
      degree: "Technician in Computer Science (integrated with secondary)",
      when: "Feb 2018 – Jan 2022",
      detail:
        "Four-year integrated CS technical program; recipient of the FAPERN research scholarship.",
    },
    {
      school: "LALA — Latin American Leadership Academy",
      where: "Virtual",
      degree: "VCamp 7 — Leadership & Innovation",
      when: "Jul – Aug 2021",
      detail:
        "Selective virtual bootcamp for emerging Latin American student leaders.",
    },
  ],

  blog: [
    {
      title: "SVG vs HTML5 Canvas",
      kind: "Essay — Web graphics & architecture",
      year: "2025",
      blurb:
        "A research paper on why the web needs both SVG and Canvas — read through the Rule of Least Power, document-versus-application architectures, and the web's bias toward evolvability and forwards compatibility.",
      tags: ["HTML", "Technical writing", "Web architecture"],
      href: "/blog/svg-vs-canvas/index.html",
    },
    {
      title: "Summer of Sound",
      kind: "Web — Hand-coded HTML/CSS",
      year: "2025",
      blurb:
        "An early hand-written page with switchable Classic/Modern stylesheets, a Spotify-linked gallery, and an embedded playlist — a love letter to a summer of jazz, blues, and indie.",
      tags: ["HTML", "CSS", "Alternate stylesheets"],
      href: "/blog/summer-of-sound/index.html",
    },
  ],
};

export default data;
