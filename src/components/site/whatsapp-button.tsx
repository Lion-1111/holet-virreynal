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
      className="whatsapp-button fixed bottom-5 right-5 z-40 flex size-14 items-center justify-center rounded-full border border-gold/70 bg-navy text-gold shadow-xl transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
    >
      <MessageCircle className="size-6" aria-hidden="true" />
    </a>
  );
}
