"use client";
import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { Locale, normalizeLocale, translations } from "../lib/translations";
import { EXT_TRANSLATIONS, ExtendedTranslations } from "../lib/i18n-ext";

interface LanguageContextType {
  locale: Locale;
  setLocale: (l: Locale) => void;
  t: typeof translations["en"];
  ext: ExtendedTranslations;
}

const LanguageContext = createContext<LanguageContextType>({
  locale: "en",
  setLocale: () => {},
  t: translations["en"],
  ext: EXT_TRANSLATIONS["en"],
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("speakup-locale");
      if (saved) {
        const normalized = normalizeLocale(saved);
        setLocaleState(normalized);
        if (saved !== normalized) {
          localStorage.setItem("speakup-locale", normalized);
        }
      }
    } catch {
      /* SSR / private mode */
    }
  }, []);

  /* WCAG 3.1.1 (Language of Page): dynamically keep <html lang="..."> accurate */
  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = locale;
    }
  }, [locale]);

  const setLocale = (l: Locale) => {
    const normalized = normalizeLocale(l);
    setLocaleState(normalized);
    try {
      localStorage.setItem("speakup-locale", normalized);
    } catch {
      /* ignore */
    }
  };

  return (
    <LanguageContext.Provider
      value={{
        locale,
        setLocale,
        t: translations[locale] || translations.en,
        ext: EXT_TRANSLATIONS[locale] || EXT_TRANSLATIONS.en,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export const useLanguage = () => useContext(LanguageContext);
