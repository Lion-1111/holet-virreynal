import { useState } from "react";
import { ChevronDown } from "lucide-react"; import { LegalAcceptance } from "@/components/site/legal-acceptance";
import { useSiteLanguage } from "@/lib/site-language";

type FaqAction = {
  label: string;
  labelEn: string;
  href: string;
  external?: boolean;
};

type Faq = {
  question: string;
  questionEn: string;
  answer: string;
  answerEn: string;
  actions?: FaqAction[];
};

const faqs: Faq[] = [
  {
    question: "¿Dónde está el hotel?",
    questionEn: "Where is the hotel?",
    answer:
      "Estamos en Av. Miguel Hidalgo 802, Centro, Teziutlán, Puebla, C.P. 73800, a 1 minuto a pie de la Catedral de Teziutlán.",
    answerEn:
      "We are at Av. Miguel Hidalgo 802, Centro, Teziutlán, Puebla, C.P. 73800, a 1-minute walk from Teziutlán Cathedral.",
    actions: [
      {
        label: "Ir",
        labelEn: "Directions",
        href: "https://www.google.com/maps/dir/?api=1&destination=Av.+Miguel+Hidalgo+802,+Centro,+Teziutl%C3%A1n,+Puebla+73800",
        external: true,
      },
    ],
  },
  {
    question: "¿Tiene estacionamiento?",
    questionEn: "Is there parking?",
    answer: "Sí, el hotel cuenta con estacionamiento privado gratuito, sin necesidad de reservar.",
    answerEn: "Yes, the hotel has free private parking, with no need to book it.",
  },
  {
    question: "¿Tiene Wi-Fi?",
    questionEn: "Is there Wi-Fi?",
    answer: "Sí, el WiFi es gratuito en todo el hotel y en las habitaciones durante su estancia.",
    answerEn: "Yes, WiFi is free throughout the hotel and in the rooms during your stay.",
  },
  {
    question: "¿Tiene restaurante y desayuno?",
    questionEn: "Is there a restaurant and breakfast?",
    answer:
      "Sí, contamos con restaurante y bar, y desayuno americano incluido, con café bajo el tragaluz del patio.",
    answerEn:
      "Yes, we have a restaurant and bar, and an American breakfast included, with coffee under the patio skylight.",
  },
  {
    question: "¿Cuál es el horario de entrada, salida y recepción?",
    questionEn: "What are the check-in, check-out and front desk hours?",
    answer: "La entrada es de 15:00 a 16:00 y la salida de 12:00 a 13:00. La recepción atiende las 24 horas.",
    answerEn: "Check-in is from 15:00 to 16:00 and check-out from 12:00 to 13:00. The front desk is open 24 hours.",
  },
  {
    question: "¿Pueden venir niños?", questionEn: "Can children stay?", answer: "Sí, los niños de cualquier edad pueden alojarse. No hay cunas ni camas supletorias disponibles. Los menores de 18 años solo pueden alojarse acompañados por su padre, madre o tutor legal.", answerEn: "Yes, children of any age can stay. Cribs and extra beds are not available. Guests under 18 may only stay when accompanied by a parent or legal guardian." }, { question: "¿Aceptan mascotas?", questionEn: "Are pets allowed?", answer: "No se admiten mascotas.", answerEn: "Pets are not allowed." }, { question: "¿Qué formas de pago aceptan?", questionEn: "What payment methods do you accept?", answer: "American Express, Visa, Mastercard y efectivo. Los precios mostrados son más impuestos: 16% de IVA + 3% de impuesto municipal.", answerEn: "American Express, Visa, Mastercard and cash. Prices shown are plus taxes: 16% VAT + 3% municipal tax." }, { question: "¿Cuál es la política de cancelación y qué necesito al registrarme?", questionEn: "What is the cancellation policy and what do I need at check-in?", answer: "En las tarifas flexibles, la cancelación es gratuita hasta las 18:00 del día de llegada y no se requiere pago por adelantado. Después de esa hora, o si no se presenta, se cobra el importe total de la reserva. Al registrarse deberá presentar una identificación con foto y una tarjeta de crédito.", answerEn: "On flexible rates, cancellation is free until 18:00 on the day of arrival and no prepayment is required. After that time, or in case of no-show, the full booking amount will be charged. At check-in you must present photo ID and a credit card." }, { question: "¿Cómo reservo?",
    questionEn: "How do I book?",
    answer:
      "Reserve en línea en Booking (con cancelación gratuita en las tarifas que lo indican), por WhatsApp al +52 231 138 0551 o llamando al hotel al +52 231 312 0174.",
    answerEn:
      "Book online on Booking (with free cancellation on rates that include it), by WhatsApp at +52 231 138 0551 or by calling the hotel at +52 231 312 0174.",
    actions: [
      {
        label: "Reservar en línea",
        labelEn: "Book online",
        href: "https://www.booking.com/hotel/mx/virreynal-teziutlan.es.html?sb_price_type=total#availability",
        external: true,
      },
      {
        label: "Reservar por WhatsApp",
        labelEn: "Book via WhatsApp",
        href: "https://wa.me/522311380551?text=Hola%2C%20quiero%20reservar%20una%20habitaci%C3%B3n%20en%20el%20Hotel%20Virreynal",
        external: true,
      },
      { label: "Llamar", labelEn: "Call", href: "tel:+522313120174" },
    ],
  },
];

export function FaqSection() {
  const { t } = useSiteLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(0); const [legalAccepted, setLegalAccepted] = useState(false); const [legalError, setLegalError] = useState(false); const guardLegal = (action: FaqAction, event: { preventDefault: () => void }) => { if ((action.href.includes("wa.me") || action.href.includes("booking.com")) && !legalAccepted) { event.preventDefault(); setLegalError(true); } };
  return (
    <section
      id="preguntas"
      className="scroll-mt-24 border-y border-[#c9a84c]/40 bg-[#f5efe3] px-5 py-14 md:px-10 md:py-20"
    >
      <div className="mx-auto max-w-3xl">
        <p className="text-center text-xs font-semibold uppercase tracking-[0.35em] text-[#c9a84c]">
          {t("Preguntas frecuentes", "Frequently asked questions")}
        </p>
        <h2 className="mt-3 text-center font-display text-4xl text-[#101c3d] md:text-5xl">
          {t("Antes de su llegada", "Before you arrive")}
        </h2>
        <div className="mt-10 space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <article
                key={faq.question}
                className="overflow-hidden rounded-2xl border border-[#c9a84c]/40 bg-white shadow-[0_2px_14px_rgba(0,0,0,0.06)]"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a84c] md:px-6"
                >
                  <span className="text-base font-semibold text-[#101c3d] md:text-lg">
                    {t(faq.question, faq.questionEn)}
                  </span>
                  <ChevronDown
                    className={
                      "h-6 w-6 shrink-0 text-[#c9a84c] transition-transform duration-300 " +
                      (isOpen ? "rotate-180" : "")
                    }
                    strokeWidth={1.8}
                  />
                </button>
                {isOpen ? (
                  <div className="px-5 pb-5 md:px-6">
                    <p className="text-sm leading-relaxed text-neutral-600 md:text-base">
                      {t(faq.answer, faq.answerEn)}
                    </p>
                    {faq.actions ? (
                      <div className="mt-4 flex flex-wrap gap-2">{faq.question === "¿Cómo reservo?" ? (<LegalAcceptance id="legal-faq" compact checked={legalAccepted} onChange={(value) => { setLegalAccepted(value); if (value) setLegalError(false); }} error={legalError} className="mb-2 w-full max-w-xl" />) : null}
                        {faq.actions.map((action, actionIndex) => (
                          <a
                            key={action.label}
                            href={action.href} onClick={(event) => guardLegal(action, event)}
                            target={action.external ? "_blank" : undefined}
                            rel={action.external ? "noreferrer" : undefined}
                            className={
                              actionIndex === 0
                                ? "bg-[#101c3d] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1a2a57] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a84c]"
                                : "border border-[#c9a84c] bg-white px-5 py-2.5 text-sm font-semibold text-[#101c3d] transition hover:bg-[#f5efe3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a84c]"
                            }
                          >
                            {t(action.label, action.labelEn)}
                          </a>
                        ))}
                      </div>
                    ) : null}
                  </div>
                ) : null}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
