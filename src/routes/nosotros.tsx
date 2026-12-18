import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/page-hero";
import { HotelHistory } from "@/components/site/hotel-history";
import { WelcomeToTeziutlan } from "@/components/site/welcome-to-teziutlan";
import { LocationSection } from "@/components/site/location-section";
import { BookingBar } from "@/components/site/booking-bar";
import { media } from "@/lib/media";

export const Route = createFileRoute("/nosotros")({
  head: () => ({
    meta: [
      { title: "Nosotros · Hotel Suites Virreynal" },
      {
        name: "description",
        content:
          "Conozca la historia de Hotel Suites Virreynal, hotel colonial en el centro de Teziutlán, Puebla.",
      },
    ],
  }),
  component: NosotrosPage,
});

function NosotrosPage() {
  return (
    <>
      <PageHero image={media.fachada} eyebrow="Hotel Suites Virreynal" title="Nosotros" />
      <HotelHistory />
      <WelcomeToTeziutlan />
      <LocationSection />
      <BookingBar />
    </>
  );
}
