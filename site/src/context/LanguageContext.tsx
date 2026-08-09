"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from "react";
import en from "@/i18n/en";
import pt from "@/i18n/pt";
import type { Lang, Locale } from "@/i18n/types";

const locales: Record<Lang, Locale> = { en, pt };

type LanguageContextValue = Locale & {
  lang: Lang;
  setLang: (l: Lang) => void;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  // Start with "en" on both server and client so hydration matches,
  // then adopt the stored preference after mount.
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    try {
      const stored = localStorage.getItem("lang");
      if (stored === "pt") setLangState("pt");
    } catch {
      // localStorage unavailable (private browsing, etc.)
    }
  }, []);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem("lang", l);
    } catch {
      // ignore
    }
  }, []);

  const locale = locales[lang];

  return (
    <LanguageContext.Provider
      value={{ lang, setLang, data: locale.data, ui: locale.ui }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLang(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLang must be used inside <LanguageProvider>");
  return ctx;
}
