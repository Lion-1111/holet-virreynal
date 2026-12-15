import { useState } from "react";
import { ChevronDown } from "lucide-react";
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
    answer: "Sí, el hotel cuenta con parking privado gratuito.",
    answerEn: "Yes, the hotel has free private parking.",
  },
  {
    question: "¿Tiene Wi-Fi?",
    questionEn: "Is there Wi-Fi?",
    answer: "Sí, la conexión Wi-Fi es gratuita durante su estancia.",
    answerEn: "Yes, Wi-Fi is free during your stay.",
  },
  {
    question: "¿Tiene restaurante y desayuno?",
    questionEn: "Is there a restaurant and breakfast?",
    answer:
      "Sí, contamos con restaurante y bar, y desayuno americano gratuito con café bajo el tragaluz del patio.",
    answerEn:
      "Yes, we have a restaurant and bar, and a free American breakfast with coffee under the patio skylight.",
  },
  {
    question: "¿Cuál es el horario de entrada y salida?",
    questionEn: "What are the check-in and check-out times?",
    answer: "La entrada es desde las 15:00 y la salida hasta las 13:00.",
    answerEn: "Check-in is from 15:00 and check-out is until 13:00.",
  },
  {
    question: "¿Pueden venir niños?", questionEn: "Can children stay?", answer: "Sí, los niños de cualquier edad pueden alojarse. No hay cunas ni camas supletorias disponibles.", answerEn: "Yes, children of any age can stay. Cribs and extra beds are not available." }, { question: "¿Aceptan mascotas?", questionEn: "Are pets allowed?", answer: "No se admiten mascotas.", answerEn: "Pets are not allowed." }, { question: "¿Qué formas de pago aceptan?", questionEn: "What payment methods do you accept?", answer: "American Express, Visa, Mastercard y efectivo.", answerEn: "American Express, Visa, Mastercard and cash." }, { question: "¿Cómo reservo?",
    questionEn: "How do I book?",
    answer:
      "Reserve en línea en Booking (con cancelación gratuita en las tarifas que lo indican), por WhatsApp al +52 231 138 0551 o llamando al hotel al +52 231 312 0174.",
    answerEn:
      "Book online on Booking (with free cancellation on rates that include it), by WhatsApp at +52 231 138 0551 or by calling the hotel at +52 231 312 0174.",
    actions: [
      {
        label: "Reservar ahora",
        labelEn: "Book now",
        href: "https://www.booking.com/hotel/mx/virreynal-teziutlan.es.html?sb_price_type=total#availability",
        external: true,
      },
      {
        label: "WhatsApp",
        labelEn: "WhatsApp",
        href: "https://wa.me/522311380551?text=Hola%2C%20quiero%20reservar%20una%20habitaci%C3%B3n%20en%20el%20Hotel%20Virreynal",
        external: true,
      },
      { label: "Llamar", labelEn: "Call", href: "tel:+522313120174" },
    ],
  },
];

export function FaqSection() {
  const { t } = useSiteLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(0);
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
                      <div className="mt-4 flex flex-wrap gap-2">
                        {faq.actions.map((action, actionIndex) => (
                          <a
                            key={action.label}
                            href={action.href}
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
