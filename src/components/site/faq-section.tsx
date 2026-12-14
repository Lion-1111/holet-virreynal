import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { useSiteLanguage } from "@/lib/site-language";

const faqs = [
  {
    question: "¿Dónde está el hotel?",
    questionEn: "Where is the hotel?",
    answer:
      "Estamos en Av. Miguel Hidalgo 802, Centro, Teziutlán, Puebla, C.P. 73800, a 1 minuto a pie de la Catedral de Teziutlán.",
    answerEn:
      "We are at Av. Miguel Hidalgo 802, Centro, Teziutlán, Puebla, C.P. 73800, a 1-minute walk from Teziutlán Cathedral.",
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
      "Sí, contamos con restaurante y bar, y desayuno americano con café bajo el tragaluz del patio.",
    answerEn:
      "Yes, we have a restaurant and bar, and an American breakfast with coffee under the patio skylight.",
  },
  {
    question: "¿Cuál es el horario de entrada y salida?",
    questionEn: "What are the check-in and check-out times?",
    answer: "La entrada es desde las 15:00 y la salida hasta las 13:00.",
    answerEn: "Check-in is from 15:00 and check-out is until 13:00.",
  },
  {
    question: "¿Cómo reservo?",
    questionEn: "How do I book?",
    answer:
      "Puede reservar por WhatsApp al +52 231 138 0551 o llamando al hotel al +52 231 312 0174.",
    answerEn:
      "You can book by WhatsApp at +52 231 138 0551 or by calling the hotel at +52 231 312 0174.",
  },
];

export function FaqSection() {
  const { t } = useSiteLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  return (
    <section className="border-y border-[#c9a84c]/40 bg-[#f5efe3] px-5 py-14 md:px-10 md:py-20">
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
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left md:px-6"
                >
                  <span className="text-base font-semibold text-[#101c3d] md:text-lg">
                    {t(faq.question, faq.questionEn)}
                  </span>
                  <ChevronDown
                    className={"h-6 w-6 shrink-0 text-[#c9a84c] transition-transform duration-300 " + (isOpen ? "rotate-180" : "")}
                    strokeWidth={1.8}
                  />
                </button>
                {isOpen ? (
                  <p className="px-5 pb-5 text-sm leading-relaxed text-neutral-600 md:px-6 md:text-base">
                    {t(faq.answer, faq.answerEn)}
                  </p>
                ) : null}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
