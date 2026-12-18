import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/site/page-hero";
import { ServicesSection } from "@/components/site/services-section";
import { BookingBar } from "@/components/site/booking-bar";
import { media } from "@/lib/media";
import { hotel } from "@/lib/hotel";
import { useSiteLanguage } from "@/lib/site-language";

export const Route = createFileRoute("/restaurante")({
  head: () => ({
    meta: [
      { title: "Restaurante · Hotel Suites Virreynal" },
      {
        name: "description",
        content: "Restaurante de Hotel Suites Virreynal en Teziutlán: desayuno incluido, café de la región y cocina tradicional con sazón local.",
      },
    ],
  }),
  component: RestaurantePage,
});

function RestaurantePage() {
  const { t } = useSiteLanguage();
  const cards = [
    { image: media.desayuno, title: t("Desayuno incluido", "Breakfast included"), text: t("Empiece el día con nuestro desayuno incluido, preparado con productos de la región. El café de Teziutlán es el protagonista de cada mañana.", "Start the day with our included breakfast, prepared with regional products. Teziutlán coffee is the star of every morning.") },
    { image: media.cafeManana, title: t("Café de la región", "Regional coffee"), text: t("Teziutlán es tierra de café de altura; en el Virreynal lo servimos recién hecho cada mañana.", "Teziutlán is highland coffee country; at Virreynal we serve it freshly brewed every morning.") },
    { image: media.mesaTalavera, title: t("Cocina tradicional", "Traditional cuisine"), text: t("Restaurante con cocina tradicional y sazón local en el corazón del centro histórico.", "Restaurant serving traditional cuisine with local flavour in the heart of the historic centre.") },
  ];
  return (
    <>
      <PageHero image={media.galeria07} eyebrow="Hotel Suites Virreynal" title={t("Restaurante", "Restaurant")} />
      <section className="bg-navy px-5 py-14 text-white sm:px-8">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">{t("Sabores de Teziutlán", "Flavours of Teziutlán")}</p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl">{t("Desayuno incluido y café de la región", "Breakfast included and regional coffee")}</h2>
          <p className="mt-4 max-w-3xl text-white/85">{t("Nuestro restaurante forma parte de la experiencia del hotel: cocina tradicional, sazón local y el café de Teziutlán en cada mañana.", "Our restaurant is part of the hotel experience: traditional cuisine, local flavour and Teziutlán coffee every morning.")}</p>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {cards.map((card) => (
              <article key={card.title} className="overflow-hidden rounded-2xl border border-gold/40 bg-white/5">
                <img src={card.image} alt={card.title} className="aspect-[4/3] w-full object-cover" loading="lazy" />
                <div className="p-5">
                  <h3 className="font-display text-xl text-gold">{card.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/85">{card.text}</p>
                </div>
              </article>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            <a href={hotel.reservationWhatsAppHref} target="_blank" rel="noreferrer" className="rounded-full bg-gold px-6 py-3 text-sm font-semibold uppercase tracking-wide text-navy">{t("Reservar por WhatsApp", "Book via WhatsApp")}</a>
            <Link to="/contacto" className="rounded-full border border-gold px-6 py-3 text-sm font-semibold uppercase tracking-wide text-gold">{t("Contacto", "Contact")}</Link>
          </div>
        </div>
      </section>
      <ServicesSection />
      <BookingBar />
    </>
  );
}
