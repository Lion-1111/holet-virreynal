import type { ReactElement } from "react";
import { useSiteLanguage } from "@/lib/site-language";

const WHATSAPP_URL =
  "https://wa.me/522311380551?text=Hola%2C%20quiero%20informaci%C3%B3n%20para%20reservar%20una%20habitaci%C3%B3n.";

export function WhatsAppButton(): ReactElement {
  const { language } = useSiteLanguage();
  const isEnglish = language === "en";

  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noreferrer"
      aria-label={isEnglish ? "Reserve via WhatsApp" : "Reservar por WhatsApp"}
      className="whatsapp-button fixed bottom-5 right-5 z-40 flex size-14 items-center justify-center rounded-full border border-navy bg-[#f6f1e7] text-navy shadow-xl transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
    >
      <svg
        viewBox="0 0 24 24"
        className="size-8 text-navy"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M3 21l1.65 -3.8a9 9 0 1 1 3.4 2.9l-5.05 .9" />
        <path d="M9 10a.5 .5 0 0 0 1 0v-1a.5 .5 0 0 0 -1 0v1a5 5 0 0 0 5 5h1a.5 .5 0 0 0 0 -1h-1a.5 .5 0 0 0 0 1" />
      </svg>
    </a>
  );
}
