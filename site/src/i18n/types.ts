import type { SiteData } from "../data";

export type Lang = "en" | "pt";

export type UiStrings = {
  nav: {
    home: string;
    experience: string;
    projects: string;
    termLabel: string;
    termAriaLabel: string;
    langToggleAriaLabel: string;
  };
  home: {
    lead1Before: string;
    lead1After: string;
    lead2: string;
    openToWork: string;
    kv: {
      email: string;
      github: string;
      linkedin: string;
      resume: string;
    };
    educationHeading: string;
    courseworkLabel: string;
    honorsHeading: string;
    blogHeading: string;
    blogEmpty: string;
  };
  experience: {
    relevantHeading: string;
    otherHeading: string;
    skillsHeading: string;
  };
  projects: {
    statusLabels: Record<string, string>;
  };
  footer: {
    termHint: string;
  };
};

export type Locale = {
  data: SiteData;
  ui: UiStrings;
};
