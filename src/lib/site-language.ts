import { createContext, useContext } from "react";

export type SiteLanguage = "es" | "en";

type SiteLanguageContextValue = {
  language: SiteLanguage;
  setLanguage: (language: SiteLanguage) => void;
};

export const SiteLanguageContext = createContext<SiteLanguageContextValue | null>(null);

export function useSiteLanguage() {
  const context = useContext(SiteLanguageContext);

  if (!context) {
    throw new Error("useSiteLanguage must be used within SiteLanguageProvider");
  }

  return {
    ...context,
    isEnglish: context.language === "en",
    t: (spanish: string, english: string) => (context.language === "en" ? english : spanish),
  };
}
