import { BellRing, Car, Coffee, Tv, UtensilsCrossed, Wifi } from "lucide-react";
import { useSiteLanguage } from "@/lib/site-language";

const services = [
  {
    icon: Coffee,
    title: "Desayuno americano incluido",
    titleEn: "American breakfast included",
    text: "Desayuno americano incluido, con café bajo el tragaluz del patio.",
    textEn: "American breakfast included, with coffee under the patio skylight.",
  },
  {
    icon: Car,
    title: "Estacionamiento privado gratuito",
    titleEn: "Free private parking",
    text: "Estacionamiento privado gratuito en el hotel, sin necesidad de reservar.",
    textEn: "Free private parking at the hotel, with no need to book it.",
  },
  {
    icon: Wifi,
    title: "Internet Wi-Fi gratuito",
    titleEn: "Free Wi-Fi",
    text: "WiFi gratuito en todo el hotel y en las habitaciones durante su estancia.",
    textEn: "Free WiFi throughout the hotel and in the rooms during your stay.",
  },
  {
    icon: UtensilsCrossed,
    title: "Restaurante y bar",
    titleEn: "Restaurant and bar",
    text: "Mesas vestidas con talavera poblana para desayunos, comidas y sobremesas largas.",
    textEn: "Tables dressed with Puebla talavera for breakfast, lunch and long after-meal conversations.",
  },
  {
    icon: Tv,
    title: "TV de pantalla plana",
    titleEn: "Flat-screen TV",
    text: "Televisión de pantalla plana en las habitaciones.",
    textEn: "Flat-screen television in the rooms.",
  },
  {
    icon: BellRing,
    title: "Servicio de habitaciones",
    titleEn: "Room service",
    text: "Atención en su habitación durante la estancia.",
    textEn: "Service to your room during your stay.",
  },
];

export function ServicesSection() {
  const { t } = useSiteLanguage();
  return (
    <section id="servicios" className="scroll-mt-24 bg-white px-5 py-14 md:px-10 md:py-20">
      <div className="mx-auto max-w-6xl">
        <p className="text-center text-xs font-semibold uppercase tracking-[0.35em] text-[#c9a84c]">
          {t("Servicios", "Services")}
        </p>
        <h2 className="mt-3 text-center font-display text-4xl text-black md:text-5xl">
          {t("Todo para su estancia", "Everything for your stay")}
        </h2>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <article
                key={service.title}
                className="flex items-start justify-between gap-4 rounded-2xl border border-black/10 bg-white p-6 shadow-[0_2px_14px_rgba(0,0,0,0.06)]"
              >
                <div>
                  <h3 className="text-lg font-semibold text-black">
                    {t(service.title, service.titleEn)}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-500">
                    {t(service.text, service.textEn)}
                  </p>
                </div>
                <Icon className="mt-1 h-8 w-8 shrink-0 text-[#c9a84c]" strokeWidth={1.5} />
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
