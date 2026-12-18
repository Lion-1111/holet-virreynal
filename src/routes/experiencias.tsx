import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/page-hero";
import { ExperiencesCarousel } from "@/components/site/experiences-carousel";
import { WelcomeToTeziutlan } from "@/components/site/welcome-to-teziutlan";
import { FaqSection } from "@/components/site/faq-section";
import { BookingBar } from "@/components/site/booking-bar";
import { media } from "@/lib/media";

export const Route = createFileRoute("/experiencias")({
  head: () => ({
    meta: [
      { title: "Experiencias · Hotel Suites Virreynal" },
      {
        name: "description",
        content:
          "Experiencias en Hotel Suites Virreynal y en Teziutlán, Puebla: patio colonial, desayuno incluido y noche de cantantes.",
      },
    ],
  }),
  component: ExperienciasPage,
});

function ExperienciasPage() {
  return (
    <>
      <PageHero image={media.patioTragaluz} eyebrow="Hotel Suites Virreynal" title="Experiencias" />
      <ExperiencesCarousel />
      <WelcomeToTeziutlan />
      <FaqSection />
      <BookingBar />
    </>
  );
}
