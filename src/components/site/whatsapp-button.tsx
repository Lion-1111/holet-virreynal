import type { ReactElement } from "react";
import { Phone } from "lucide-react";
import { useSiteLanguage } from "@/lib/site-language";

/**
 * Botón flotante de llamada, visible en toda la página (se monta en
 * la raíz). Va a la derecha sin tapar la barra fija móvil de reserva
 * (72 px de alto): bottom-24 en móvil (96 px, por encima de la barra)
 * y md:bottom-5 en escritorio.
 */
export function WhatsAppButton(): ReactElement {
  const { language } = useSiteLanguage();
  const isEnglish = language === "en";

  return (
    <a
      href="tel:+522313120174"
      aria-label={isEnglish ? "Call the hotel" : "Llamar al hotel"}
      className="whatsapp-button floating-call-button fixed bottom-24 right-5 md:bottom-5 z-40 grid size-[60px] place-items-center rounded-full border-2 border-solid border-[#7d6531] bg-navy shadow-[0_4px_14px_rgba(0,0,0,0.45)] transition-colors hover:border-[#c9a84c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c9a84c]"
    >
      <span className="whatsapp-button absolute bottom-full left-1/2 mb-2 -translate-x-1/2 whitespace-nowrap rounded-full bg-white px-3 py-1 text-[11px] font-semibold leading-none text-navy shadow-lg ring-1 ring-black/10">
        {isEnglish ? "Immediate attention" : "Atención inmediata"}
      </span>
      <Phone className="block size-[25px] text-[#c9a84c]" aria-hidden="true" />
    </a>
  );
}
