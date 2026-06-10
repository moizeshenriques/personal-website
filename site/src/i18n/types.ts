import type { SiteData } from "../data";

export type Lang = "en" | "pt";

export type UiStrings = {
  nav: {
    home: string;
    about: string;
    projects: string;
    termLabel: string;
    termAriaLabel: string;
    langToggleAriaLabel: string;
  };
  home: {
    lead1Before: string;
    lead1After: string;
    lead2: string;
    caption: string;
    kv: {
      education: string;
      gpa: string;
      from: string;
      basedIn: string;
      email: string;
      github: string;
      linkedin: string;
      resume: string;
    };
    elsewhereHeading: string;
    elsewhereAbout: string;
    elsewhereProjects: string;
  };
  about: {
    courseworkLabel: string;
    sections: {
      education: string;
      engineeringExp: string;
      teachingExp: string;
      skills: string;
      honors: string;
    };
  };
  projects: {
    intro: string;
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
