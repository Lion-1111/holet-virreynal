import { createFileRoute } from "@tanstack/react-router";
import { BedDouble, Maximize, Tv, Users, Wind, Bath } from "lucide-react";
import { PageHero } from "@/components/site/page-hero";
import { Reveal } from "@/components/site/reveal";
import { BookingBar } from "@/components/site/booking-bar";
import { GuestReviews } from "@/components/site/guest-reviews";
import { hotel, reservationMailto } from "@/lib/hotel";
import { media } from "@/lib/media";

export const Route = createFileRoute("/habitaciones")({
  head: () => ({
    meta: [
      { title: "Habitaciones y Suites · Hotel Virreynal Teziutlán" },
      {
        name: "description",
        content:
          "Habitaciones dobles, Queen, King, Deluxe y suites en el Hotel & Suites Virreynal, en el centro de Teziutlán.",
      },
      { property: "og:title", content: "Habitaciones y Suites · Hotel Virreynal" },
      {
        property: "og:description",
        content: "Elija su habitación en nuestra casona colonial de Teziutlán.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Habitaciones,
});

const rooms = [
  {
    id: "habitacion-doble",
    name: "Habitación Doble",
    photos: [
      {
        src: media.habitacionDobleDosCamas,
        alt: "Habitación Doble con dos camas y cabeceras acolchadas",
      },
    ],
    guests: 2,
    size: null,
    text: "Dos camas, ideal para viajes familiares o de trabajo compartido.",
  },
  {
    id: "habitacion-queen",
    name: "Habitación Queen",
    photos: [
      {
        src: media.habitacionQueen,
        alt: "Habitación Queen con cama amplia, cabecera oscura y cortina color vino",
      },
      {
        src: media.galeria14,
        alt: "Otra vista de una habitación con cama Queen y mobiliario clásico",
      },
    ],
    guests: 2,
    size: 25,
    text: "Cama Queen y un ambiente cálido para descansar después de recorrer el centro.",
  },
  {
    id: "habitacion-king",
    name: "Habitación King",
    photos: [
      {
        src: media.habitacionKing,
        alt: "Habitación King con cabecera de madera y ropa de cama color vino",
      },
    ],
    guests: 2,
    size: 30,
    text: "Más espacio y una cama King para una estancia sin prisas.",
  },
  {
    id: "habitacion-deluxe",
    name: "Habitación Deluxe",
    photos: [
      {
        src: media.habitacionDeluxe,
        alt: "Habitación Deluxe con cama amplia y detalles de madera",
      },
      {
        src: media.habitacionDeluxeButaca,
        alt: "Rincón de la habitación Deluxe con butaca tapizada y escritorio de madera",
      },
      {
        src: media.habitacionDeluxeArco1,
        alt: "Arco decorativo de la habitación Deluxe",
      },
    ],
    guests: 2,
    size: 60,
    text: "Nuestra habitación más amplia, con detalles coloniales.",
  },
  {
    id: "suite-estandar",
    name: "Suite Estándar",
    photos: [
      {
        src: media.suiteEstandarDosCamas,
        alt: "Suite Estándar con dos camas, techo tallado y una ventana amplia",
      },
    ],
    guests: 3,
    size: null,
    text: "Espacio de estar para quienes viajan en grupo pequeño.",
  },
  {
    id: "suite-duplex",
    name: "Suite Dúplex",
    photos: [
      {
        src: media.suiteDuplexBano,
        alt: "Baño privado de la Suite Dúplex con lavabos y ducha",
      },
      {
        src: media.habitacionDobleArco,
        alt: "Dormitorio de la suite con un arco decorativo y cama amplia",
      },
      {
        src: media.habitacionDobleCama,
        alt: "Vista adicional de la habitación con cama y cabecera de madera",
      },
    ],
    guests: 5,
    size: null,
    text: "Dos niveles, perfecta para familias de hasta cinco personas.",
  },
];

const amenities = [
  { icon: Bath, label: "Baño privado con ducha" },
  { icon: Tv, label: "TV de pantalla plana" },
  { icon: Wind, label: "Aire acondicionado" },
  { icon: BedDouble, label: "Armario y escritorio" },
];

function Habitaciones() {
  return (
    <>
      <PageHero
        image={media.galeria05}
        eyebrow="Habitaciones & Suites"
        title="Su refugio colonial"
      />
      <section className="mx-auto max-w-7xl px-6 py-20">
        <Reveal>
          <div className="grid gap-6 border-y border-border py-8 sm:grid-cols-2 md:grid-cols-4">
            {amenities.map(({ icon: Icon, label }) => (
              <p key={label} className="flex items-center gap-3 text-sm">
                <Icon className="size-5 text-terracotta" />
                {label}
              </p>
            ))}
          </div>
        </Reveal>
        <div className="mt-20 space-y-24">
          {rooms.map((r, i) => (
            <article
              key={r.name}
              id={r.id}
              className={`grid gap-10 md:grid-cols-2 md:items-center ${i % 2 ? "md:[&>div:first-child]:order-2" : ""}`}
            >
              <Reveal variant="media">
                <div
                  className={
                    r.id === "habitacion-deluxe" || r.id === "suite-duplex"
                      ? "grid gap-3 sm:grid-cols-2"
                      : "overflow-hidden"
                  }
                >
                  <div
                    className={
                      r.photos.length > 1 ? "grid gap-3 sm:grid-cols-2" : "overflow-hidden"
                    }
                  >
                    {r.photos.map((photo, imageIndex) => (
                      <div key={photo.src} className="overflow-hidden">
                        <img
                          src={photo.src}
                          alt={photo.alt}
                          loading={i === 0 && imageIndex === 0 ? "eager" : "lazy"}
                          className="aspect-[4/3] w-full object-cover"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
              <Reveal delay={140} className="md:px-8">
                <p className="eyebrow text-terracotta">0{i + 1}</p>
                <h2 className="mt-3 text-5xl">{r.name}</h2>
                <p className="mt-5 leading-relaxed text-muted-foreground">{r.text}</p>
                <div className="mt-6 flex gap-8 text-sm">
                  <span className="flex items-center gap-2">
                    <Users className="size-4 text-gold" />
                    Hasta {r.guests} personas
                  </span>
                  {r.size && (
                    <span className="flex items-center gap-2">
                      <Maximize className="size-4 text-gold" />
                      {r.size} m²
                    </span>
                  )}
                </div>
                <div className="mt-8 flex flex-wrap items-center gap-6">
                  <a
                    href={reservationMailto(
                      `Hola, me interesa la ${r.name}. ¿Me pueden compartir disponibilidad y tarifa?`,
                    )}
                    className="eyebrow bg-navy px-7 py-4 text-primary-foreground hover:bg-gold hover:text-navy"
                  >
                    Solicitar tarifa
                  </a>
                  <a href={hotel.phoneHref} className="eyebrow border-b border-gold pb-1">
                    o llámenos
                  </a>
                </div>
              </Reveal>
            </article>
          ))}
        </div>
      </section>

      <GuestReviews />
      <BookingBar />
    </>
  );
}
