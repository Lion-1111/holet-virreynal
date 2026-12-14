import { createFileRoute } from "@tanstack/react-router";
import { ChristmasScene } from "@/components/site/christmas-scene";
import { ExperiencesCarousel } from "@/components/site/experiences-carousel";
import { HeroCarousel } from "@/components/site/hero-carousel";
import { HotelHistory } from "@/components/site/hotel-history";
import { LocationSection } from "@/components/site/location-section";
import { BookingBar } from "@/components/site/booking-bar";
import { RoomsCarousel } from "@/components/site/rooms-carousel";
import { RoomsCarouselV2 } from "@/components/site/rooms-carousel-v2";
import { TiltedGridHero } from "@/components/site/tilted-grid-hero";
import { media } from "@/lib/media";
import { WelcomeToTeziutlan } from "@/components/site/welcome-to-teziutlan";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Hotel & Suites Virreynal · Hotel colonial en Teziutlán, Puebla" },
      {
        name: "description",
        content:
          "Descanso, tranquilidad y servicio cálido en una casona colonial en el centro de Teziutlán. Habitaciones, suites, desayuno y eventos.",
      },
      { property: "og:title", content: "Hotel & Suites Virreynal · Teziutlán" },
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
      <BookingBar />

      <WelcomeToTeziutlan />

      <HotelHistory />
      <section className="bg-[#f5efe3] py-12 md:py-16 border-y border-[#c9a84c]/40">
        <TiltedGridHero
          className="h-[300px] md:h-[360px]"
          tileHeight={62}
          axis={50}
          curve={70}
          speed={4}
          images={[
            { src: media.fachada, alt: "Fachada del Hotel Virreynal" },
            { src: media.galeria02, alt: "Hotel Virreynal" },
            { src: media.galeria01, alt: "Hotel Virreynal" },
            { src: media.patioTragaluz, alt: "Patio del Hotel Virreynal" },
            { src: media.galeria04, alt: "Hotel Virreynal" },
            { src: media.galeria05, alt: "Hotel Virreynal" },
            { src: media.salonCantera, alt: "Salón del Hotel Virreynal" },
            { src: media.galeria06, alt: "Hotel Virreynal" },
            { src: media.galeria09, alt: "Hotel Virreynal" },
            { src: media.mesaTalavera, alt: "Restaurante del Hotel Virreynal" },
            { src: media.galeria08, alt: "Hotel Virreynal" },
            { src: media.galeria13, alt: "Hotel Virreynal" },
            { src: media.escalera, alt: "Escalera del Hotel Virreynal" },
            { src: media.galeria10, alt: "Hotel Virreynal" },
            { src: media.galeria03, alt: "Hotel Virreynal" },
            { src: media.galeria12, alt: "Hotel Virreynal" },
            { src: media.cafeManana, alt: "Desayuno en el Hotel Virreynal" },
            { src: media.galeria14, alt: "Hotel Virreynal" },
          ]}
        />
      </section>

      <RoomsCarouselV2 />

      <ExperiencesCarousel />

      <LocationSection />
    </>
  );
}
