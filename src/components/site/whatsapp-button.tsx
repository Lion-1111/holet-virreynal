import { MessageCircle } from "lucide-react";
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
      className="whatsapp-button fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full bg-[#25d366] py-2.5 pl-3 pr-5 text-white shadow-xl transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
    >
      <span className="flex size-8 items-center justify-center rounded-full bg-white/25">
        <MessageCircle className="size-4.5 text-white" aria-hidden="true" />
      </span>
      <span className="font-display text-lg italic leading-none">
        {isEnglish ? "Reserve via WhatsApp" : "Reservar por WhatsApp"}
      </span>
    </a>
  );
}
