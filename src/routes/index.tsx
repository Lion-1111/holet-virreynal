import { createFileRoute } from "@tanstack/react-router";
import { ChristmasScene } from "@/components/site/christmas-scene";
import { ExperiencesCarousel } from "@/components/site/experiences-carousel";
import { HeroCarousel } from "@/components/site/hero-carousel";
import { HotelHistory } from "@/components/site/hotel-history";
import { LocationSection } from "@/components/site/location-section";
import { BookingBar, MobileBookingBar } from "@/components/site/booking-bar";

import { RoomsCarousel } from "@/components/site/rooms-carousel";
import { TiltedGridHero } from "@/components/site/tilted-grid-hero";import { ServicesSection } from "@/components/site/services-section";import { FaqSection } from "@/components/site/faq-section";
import { media } from "@/lib/media";
import { WelcomeToTeziutlan } from "@/components/site/welcome-to-teziutlan";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Hotel Suites Virreynal · Hotel colonial en Teziutlán, Puebla" },
      {
        name: "description",
        content:
          "Descanso, tranquilidad y servicio cálido en una casona colonial en el centro de Teziutlán. Habitaciones, suites, desayuno y eventos.",
      },
      { property: "og:title", content: "Hotel Suites Virreynal · Teziutlán" },
      { property: "og:description", content: "Hotel colonial en el corazón de Teziutlán, Puebla." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <ChristmasScene />
      <HeroCarousel />
      <BookingBar />      <MobileBookingBar />
      <section className="relative h-[70vh] min-h-[480px] overflow-hidden md:h-[85vh]">
        <a
          href="/habitaciones"
          aria-label="Ver habitaciones"
          className="group absolute inset-0 z-0 block"
          
        >
          <img
            src="/images/habitacion-inicio.png"
            alt="Habitación de dos camas del Hotel Suites Virreynal"
            className="absolute inset-0 h-full w-full object-cover object-[50%_65%] transition duration-700 group-hover:scale-105" /></a><span className="hidden" data-foto="1"
          />
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 flex w-full items-center p-5 sm:w-[55%] md:w-[45%] md:p-10">
            <div className="flex w-full flex-col items-center gap-4 bg-white/80 px-6 py-10 text-center md:px-10 md:py-14">
              <p className="font-display text-4xl text-black md:text-6xl">Habitaciones</p>
              <p className="text-sm text-black md:text-base">
                Confort en cada una de nuestras habitaciones
              </p>
              <a href="/habitaciones" className="pointer-events-auto relative z-20 mt-2 bg-[#d40000] px-12 py-3 text-base font-medium text-white">
                Explora
              </a>
            </div>
          </div>
        


      </section><WelcomeToTeziutlan />

      <HotelHistory />
      <section className="bg-[#f5efe3] py-12 md:py-16 border-y border-[#c9a84c]/40">
        <TiltedGridHero
          className="h-[300px] md:h-[360px]"
          tileHeight={62}
          axis={50}
          curve={70}
          speed={4}
          images={[
            { src: media.fachada, alt: "Fachada del Hotel Suites Virreynal" },
            { src: media.galeria02, alt: "Hotel Suites Virreynal" },
            { src: media.galeria01, alt: "Hotel Suites Virreynal" },
            { src: media.patioTragaluz, alt: "Patio del Hotel Suites Virreynal" },
            { src: media.galeria04, alt: "Hotel Suites Virreynal" },
            { src: media.galeria05, alt: "Hotel Suites Virreynal" },
            { src: media.salonCantera, alt: "Salón del Hotel Suites Virreynal" },
            { src: media.galeria06, alt: "Hotel Suites Virreynal" },
            { src: media.galeria09, alt: "Hotel Suites Virreynal" },
            { src: media.mesaTalavera, alt: "Restaurante del Hotel Suites Virreynal" },
            { src: media.galeria08, alt: "Hotel Suites Virreynal" },
            { src: media.galeria13, alt: "Hotel Suites Virreynal" },
            { src: media.escalera, alt: "Escalera del Hotel Suites Virreynal" },
            { src: media.galeria10, alt: "Hotel Suites Virreynal" },
            { src: media.galeria03, alt: "Hotel Suites Virreynal" },
            { src: media.galeria12, alt: "Hotel Suites Virreynal" },
            { src: media.cafeManana, alt: "Desayuno en el Hotel Suites Virreynal" },
            { src: media.galeria14, alt: "Hotel Suites Virreynal" },
          ]}
        />
      </section>

      <ServicesSection />      

      <section id="habitaciones" className="scroll-mt-24 bg-navy pb-14 pt-2"><RoomsCarousel /></section><ExperiencesCarousel />

      <FaqSection /><LocationSection />      <div aria-hidden="true" className="h-20 md:hidden" />
    </>
  );
}
