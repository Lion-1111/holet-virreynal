import { useEffect, useState, type ReactNode } from "react";
import { SiteLanguageContext, type SiteLanguage } from "@/lib/site-language";

export function SiteLanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<SiteLanguage>("es");

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  return (
    <SiteLanguageContext.Provider value={{ language, setLanguage }}>
      {children}
    </SiteLanguageContext.Provider>
  );
}
