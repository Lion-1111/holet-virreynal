import type { ReactElement } from "react";
import { Phone } from "lucide-react";
import { useSiteLanguage } from "@/lib/site-language";

const WHATSAPP_URL =
  "https://wa.me/522311380551?text=Hola%2C%20quiero%20informaci%C3%B3n%20para%20reservar%20una%20habitaci%C3%B3n.";

/**
 * Botones flotantes de contacto, visibles en toda la página (se montan en
 * la raíz). Van apilados a la derecha sin taparse entre sí ni tapar la
 * barra fija móvil de reserva (72 px de alto):
 * - Llamada: bottom-24 en móvil (96 px, por encima de la barra) y
 *   md:bottom-5 en escritorio.
 * - WhatsApp: 12 px por encima del botón de llamada, es decir
 *   bottom-[168px] en móvil (96 + 60 + 12) y md:bottom-[92px] en
 *   escritorio (20 + 60 + 12). No lleva la clase "whatsapp-button" que
 *   la intro navideña oculta, para que se vea desde que carga la página.
 */
export function WhatsAppButton(): ReactElement {
  const { language } = useSiteLanguage();
  const isEnglish = language === "en";

  return (
    <>
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noreferrer"
        aria-label={
          isEnglish
            ? "Reserve via WhatsApp at +52 231 138 0551"
            : "Reservar por WhatsApp al +52 231 138 0551"
        }
        title="WhatsApp +52 231 138 0551"
        className="floating-whatsapp-button fixed bottom-[168px] right-5 md:bottom-[92px] z-40 grid size-[60px] place-items-center rounded-full border-2 border-solid border-white/90 bg-[#25d366] shadow-[0_4px_14px_rgba(0,0,0,.45)] transition-colors hover:bg-[#1ebe5b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25d366]"
      >
        {/* Etiqueta sobre el botón verde; "whatsapp-button" la oculta durante la intro navideña. */}
        <span className="whatsapp-button absolute bottom-full right-0 mb-2 whitespace-nowrap rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold leading-none text-[#075e54] shadow-[0_2px_8px_rgba(0,0,0,0.35)]">
          {isEnglish ? "Immediate attention" : "Atención inmediata"}
        </span>
        <svg
          viewBox="0 0 24 24"
          className="block size-[30px]"
          fill="#ffffff"
          aria-hidden="true"
        >
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
        </svg>
      </a>
      <a
        href="tel:+522313120174"
        aria-label={isEnglish ? "Call the hotel" : "Llamar al hotel"}
        className="whatsapp-button floating-call-button fixed bottom-24 right-5 md:bottom-5 z-40 grid size-[60px] place-items-center rounded-full border-2 border-solid border-[#7d6531] bg-navy shadow-[0_4px_14px_rgba(0,0,0,.45)] transition-colors hover:border-[#c9a84c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c9a84c]"
      >
        <Phone className="block size-[25px] text-[#c9a84c]" aria-hidden="true" />
      </a>
    </>
  );
}
