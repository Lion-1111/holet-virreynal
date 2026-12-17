import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/page-hero";
import { BookingBar } from "@/components/site/booking-bar";
import { RoomsBookingList } from "@/components/site/rooms-booking";
import { media } from "@/lib/media";

export const Route = createFileRoute("/habitaciones")({
  head: () => ({
    meta: [
      { title: "Habitaciones y Suites · Hotel Suites Virreynal, Teziutlán" },
      { name: "description", content: "Las 11 habitaciones y suites del Hotel Suites Virreynal, en el centro de Teziutlán: camas, capacidad, tamaño y amenidades." },
      { property: "og:title", content: "Habitaciones y Suites · Hotel Suites Virreynal" },
      { property: "og:description", content: "Elija su habitación en nuestra casona colonial de Teziutlán." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Habitaciones,
});

function Habitaciones() {
  return (
    <>
      <PageHero title="Habitaciones y suites" intro="Confort en cada una de nuestras habitaciones, a 1 minuto a pie de la Catedral de Teziutlán." image={media.habitacionDeluxe} imageAlt="Habitación del Hotel Suites Virreynal" />
      <BookingBar />
      <RoomsBookingList />
    </>
  );
}
