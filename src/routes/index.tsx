import { createFileRoute, Link } from "@tanstack/react-router";
import { useRef, type ReactNode } from "react";
import { useInView } from "framer-motion";
import { Coffee, Landmark, MapPin, Users, Utensils } from "lucide-react";
import { hotel } from "@/lib/hotel";
import { media } from "@/lib/media";
import { ChristmasScene } from "@/components/site/christmas-scene";
import { HeroCarousel } from "@/components/site/hero-carousel";
import { Reveal } from "@/components/site/reveal";
import { BookingBar } from "@/components/site/booking-bar";
import { RoomsCarousel } from "@/components/site/rooms-carousel";
import { TextEffect } from "@/components/ui/text-effect";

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
  const welcomeRef = useRef<HTMLDivElement>(null);
  const welcomeInView = useInView(welcomeRef, { once: true, amount: 0.6 });

  return (
    <>
      <ChristmasScene />
      <HeroCarousel />

      <section className="mx-auto max-w-7xl px-6 py-28">
        <Reveal>
          <div ref={welcomeRef}>
            <TextEffect
              as="p"
              per="char"
              preset="blur"
              trigger={welcomeInView}
              className="font-display text-[clamp(1.75rem,7vw,4.5rem)] leading-[1.05] italic text-terracotta"
            >
              Bienvenidos a Teziutlán
            </TextEffect>
          </div>
        </Reveal>
        <div className="mt-12 grid gap-16 md:grid-cols-2 md:items-center">
          <Reveal>
            <h2 className="text-5xl md:text-6xl">Una estancia placentera, a pasos del centro</h2>
            <div className="mt-6 h-px w-20 origin-left bg-gold" />
            <div className="mt-8 space-y-4 leading-relaxed text-muted-foreground">
              <p>
                En el Hotel Virreynal de Teziutlán le ofrecemos la estancia placentera que requiere
                su viaje de negocios, familiar o descanso.
              </p>
              <p>
                Un lugar donde el descanso, la tranquilidad y el servicio se funden para consentir
                sus sentidos. Es para nosotros un placer atenderle con la calidez que distingue a
                nuestro personal.
              </p>
              <p className="font-display text-2xl italic text-navy">
                Siempre comprometidos con la calidad en el servicio
              </p>
            </div>
          </Reveal>
          <Reveal variant="media" delay={140} className="relative">
            <div className="overflow-hidden">
              <img
                src={media.fachada}
                alt="Fachada del Hotel Virreynal"
                loading="lazy"
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
            <img
              src={media.galeria01}
              alt="Vitral del hotel"
              loading="lazy"
              className="absolute -bottom-10 -left-10 hidden w-56 border-8 border-cream object-cover shadow-2xl md:block"
            />
          </Reveal>
        </div>
      </section>

      <section className="bg-navy py-20 text-primary-foreground md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="eyebrow text-gold">Habitaciones & Suites</p>
            <h2 className="mt-3 text-4xl md:mt-4 md:text-6xl">Descanse con estilo colonial</h2>
          </Reveal>
          <RoomsCarousel />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-28">
        <Reveal className="text-center">
          <p className="eyebrow text-terracotta">Experiencias</p>
          <h2 className="mx-auto mt-4 max-w-3xl text-5xl md:text-6xl">
            Sabores, patios y celebraciones
          </h2>
        </Reveal>
        <div className="mt-16 grid gap-6 md:grid-cols-12">
          <Feature
            className="md:col-span-7"
            img={media.mesaTalavera}
            icon={<Utensils className="size-4" />}
            title="Restaurante"
            text="Mesas vestidas con talavera poblana para desayunos, comidas y sobremesas largas."
          />
          <Feature
            className="md:col-span-5"
            delay={100}
            img={media.cafeManana}
            icon={<Coffee className="size-4" />}
            title="Desayuno y café"
            text="Empiece el día con un buen café bajo el tragaluz del patio."
          />
          <Feature
            className="md:col-span-5"
            img={media.salonCantera}
            icon={<Landmark className="size-4" />}
            title="Salones coloniales"
            text="Chimeneas de cantera tallada y arte que cuenta la historia de la casa."
          />
          <Feature
            className="md:col-span-7"
            delay={100}
            img={media.patioEvento}
            icon={<Users className="size-4" />}
            title="Eventos"
            text="Cumpleaños, comuniones y reuniones en un patio con columnas salomónicas."
          />
        </div>
      </section>

      <section className="relative overflow-hidden bg-terracotta py-24 text-accent-foreground">
        <Reveal className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-6 md:flex-row md:items-center">
          <div>
            <p className="eyebrow flex items-center gap-2">
              <MapPin className="size-4" />
              {hotel.address}
            </p>
            <h2 className="mt-4 text-5xl">Le esperamos en Teziutlán</h2>
          </div>
          <div className="flex flex-wrap gap-4">
            <a
              href={hotel.phoneHref}
              className="eyebrow bg-navy px-8 py-4 text-primary-foreground transition-colors duration-300 hover:bg-gold hover:text-navy"
            >
              Llamar {hotel.phone}
            </a>
            <Link
              to="/contacto"
              className="eyebrow border border-accent-foreground px-8 py-4 transition-colors duration-300 hover:bg-accent-foreground hover:text-terracotta"
            >
              Cómo llegar
            </Link>
          </div>
        </Reveal>
      </section>
      <BookingBar />
    </>
  );
}

function Feature({
  img,
  title,
  text,
  icon,
  className,
  delay = 0,
}: {
  img: string;
  title: string;
  text: string;
  icon: ReactNode;
  className: string;
  delay?: number;
}) {
  return (
    <Reveal className={`h-[460px] ${className}`} delay={delay} variant="media">
      <article className="group relative size-full overflow-hidden">
        <img
          src={img}
          alt={title}
          loading="lazy"
          className="absolute inset-0 size-full object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.035]"
        />
        <div className="absolute inset-0 bg-linear-to-t from-navy/90 via-navy/20 to-transparent" />
        <div className="absolute bottom-0 p-8 text-primary-foreground transition-transform duration-500 ease-out group-hover:-translate-y-1">
          <p className="eyebrow flex items-center gap-2 text-gold">
            {icon}
            {title}
          </p>
          <p className="mt-3 max-w-md font-display text-2xl leading-snug">{text}</p>
        </div>
      </article>
    </Reveal>
  );
}
