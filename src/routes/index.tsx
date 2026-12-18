import { createFileRoute } from "@tanstack/react-router";
import { ChristmasScene } from "@/components/site/christmas-scene";
import { ExperiencesCarousel } from "@/components/site/experiences-carousel";
import { HeroCarousel } from "@/components/site/hero-carousel";
import { HotelHistory } from "@/components/site/hotel-history";
import { LocationSection } from "@/components/site/location-section";
import { BookingBar, MobileBookingBar } from "@/components/site/booking-bar";

import { RoomsCarousel } from "@/components/site/rooms-carousel";
import { HeroCarousel as ShowcaseHeroCarousel } from "@/components/hero-carousel";import { ServicesSection } from "@/components/site/services-section";import { FaqSection } from "@/components/site/faq-section";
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
      <section className="relative isolate z-0 h-[clamp(480px,72svh,640px)] overflow-hidden border-y border-[#c9a84c]/40 bg-[#f5efe3]">
        <ShowcaseHeroCarousel className="h-full" autoplay autoplayDelay={4000} items={[{ title: "La fachada", image: media.fachada, accent: "#0b2340" }, { title: "El patio", image: media.patioTragaluz, accent: "#c9a84c" }, { title: "Habitaciones", image: media.habitacionDeluxe, accent: "#0b2340" }, { title: "La mesa", image: media.mesaTalavera, accent: "#c9a84c" }, { title: "Salón de cantera", image: media.salonCantera, accent: "#0b2340" }, { title: "La escalera", image: media.escalera, accent: "#c9a84c" }, { title: "Café de mañana", image: media.cafeManana, accent: "#0b2340" }, { title: "Eventos", image: media.patioEvento, accent: "#c9a84c" }, { title: "Habitación King", image: media.habitacionKing, accent: "#0b2340" }]} />
      </section>

      <ServicesSection />      

      <section id="habitaciones" className="scroll-mt-24 bg-navy pb-14 pt-2"><RoomsCarousel /></section><ExperiencesCarousel />

      <FaqSection /><LocationSection />      <div aria-hidden="true" className="h-20 md:hidden" />
    </>
  );
}
