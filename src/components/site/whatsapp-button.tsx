import type { ReactElement } from "react";
import { Phone } from "lucide-react";
import { useSiteLanguage } from "@/lib/site-language";

export function WhatsAppButton(): ReactElement {
  const { language } = useSiteLanguage();
  const isEnglish = language === "en";
  return (
    <a
      href="tel:+522313120174"
      aria-label={isEnglish ? "Call the hotel" : "Llamar al hotel"}
      className="whatsapp-button fixed bottom-24 right-5 md:bottom-5 z-40 grid size-[60px] place-items-center rounded-full border-2 border-solid border-[#7d6531] bg-navy shadow-lg transition hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a84c]"
    >
      <Phone className="block size-[25px] text-[#c9a84c]" aria-hidden="true" />
    </a>
  );
}
