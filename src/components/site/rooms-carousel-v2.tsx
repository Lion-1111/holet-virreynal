import { useState } from "react";
import { BedDouble, ChevronLeft, ChevronRight, Maximize, Users } from "lucide-react";
import { media } from "@/lib/media";
import { useSiteLanguage } from "@/lib/site-language";
import { TiltedGridHero } from "@/components/site/tilted-grid-hero";

const habitaciones = [
  {
    foto: media.habitacionDobleDosCamas,
    nombre: "Habitación<br>Doble",
    capacidad: "HASTA 2<br>PERSONAS",
    suite: "HABITACIÓN DOBLE",
    personas: "Hasta 2 personas",
    metros: null,
    detalle: "2 camas individuales",
    link: "/habitaciones#habitacion-doble",
  },
  {
    foto: media.habitacionQueen,
    nombre: "Habitación<br>Queen",
    capacidad: "HASTA 2<br>PERSONAS",
    suite: "HABITACIÓN QUEEN",
    personas: "Hasta 2 personas",
    metros: "25 m²",
    detalle: "1 cama Queen",
    link: "/habitaciones#habitacion-queen",
  },
  {
    foto: media.habitacionKing,
    nombre: "Habitación<br>King",
    capacidad: "HASTA 2<br>PERSONAS",
    suite: "HABITACIÓN KING",
    personas: "Hasta 2 personas",
    metros: "30 m²",
    detalle: "1 cama King",
    link: "/habitaciones#habitacion-king",
  },
  {
    foto: media.habitacionDeluxe,
    nombre: "Habitación<br>Deluxe",
    capacidad: "HASTA 2<br>PERSONAS",
    suite: "HABITACIÓN DELUXE",
    personas: "Hasta 2 personas",
    metros: "60 m²",
    detalle: "La habitación más amplia",
    link: "/habitaciones#habitacion-deluxe",
  },
  {
    foto: media.suiteEstandarDosCamas,
    nombre: "Suite<br>Estándar",
    capacidad: "HASTA 3<br>PERSONAS",
    suite: "SUITE ESTÁNDAR",
    personas: "Hasta 3 personas",
    metros: null,
    detalle: "Espacio de estar independiente",
    link: "/habitaciones#suite-estandar",
  },
  {
    foto: media.habitacionDobleArco,
    nombre: "Suite Dúplex<br>Familiar",
    capacidad: "HASTA 5<br>PERSONAS",
    suite: "SUITE DÚPLEX",
    personas: "Hasta 5 personas",
    metros: null,
    detalle: "Dos niveles",
    link: "/habitaciones#suite-duplex",
  },
];

const habitacionesEn = [
  {
    nombre: "Double<br>Room",
    capacidad: "UP TO 2<br>GUESTS",
    suite: "DOUBLE ROOM",
    personas: "Up to 2 guests",
    metros: null,
    detalle: "2 single beds",
  },
  {
    nombre: "Queen<br>Room",
    capacidad: "UP TO 2<br>GUESTS",
    suite: "QUEEN ROOM",
    personas: "Up to 2 guests",
    metros: "25 m²",
    detalle: "1 Queen bed",
  },
  {
    nombre: "King<br>Room",
    capacidad: "UP TO 2<br>GUESTS",
    suite: "KING ROOM",
    personas: "Up to 2 guests",
    metros: "30 m²",
    detalle: "1 King bed",
  },
  {
    nombre: "Deluxe<br>Room",
    capacidad: "UP TO 2<br>GUESTS",
    suite: "DELUXE ROOM",
    personas: "Up to 2 guests",
    metros: "60 m²",
    detalle: "The hotel's largest room",
  },
  {
    nombre: "Standard<br>Suite",
    capacidad: "UP TO 3<br>GUESTS",
    suite: "STANDARD SUITE",
    personas: "Up to 3 guests",
    metros: null,
    detalle: "Separate sitting area",
  },
  {
    nombre: "Family Duplex<br>Suite",
    capacidad: "UP TO 5<br>GUESTS",
    suite: "DUPLEX SUITE",
    personas: "Up to 5 guests",
    metros: null,
    detalle: "Two levels",
  },
];

export function RoomsCarouselV2() {
  const { t } = useSiteLanguage();
  const [actual, setActual] = useState(5);

  const mostrar = (i: number) => {
    setActual((i + habitaciones.length) % habitaciones.length);
  };

  const mover = (dir: number) => {
    mostrar(actual + dir);
  };

  const h = habitaciones[actual] ?? habitaciones[0]!;
  const hEn = habitacionesEn[actual] ?? habitacionesEn[0]!;

  return (
    <section className="bg-navy py-14 text-primary-foreground md:py-16">
      <div className="mx-auto max-w-7xl px-5">
        <div className="text-center">
          <p className="mb-4 text-[13px] font-bold tracking-[4px] text-gold">
            {t("HABITACIONES", "ROOMS")}
          </p>
          <h2 className="mx-auto mb-9 max-w-2xl font-serif text-[36px] font-normal leading-[1.15] text-balance md:text-[42px]">
            {t("Duerme en el centro de Teziutlán", "Stay in the heart of Teziutlán")}
          </h2>
        </div>

        <div className="-mx-5 mb-10 md:-mx-10">
          <TiltedGridHero
            className="h-[300px] md:h-[360px]"
            tileHeight={62}
            axis={50}
            curve={70}
            speed={4}
            images={[
              { src: media.fachada, alt: "Fachada del Hotel Virreynal" },
              { src: media.galeria01, alt: "Hotel Virreynal" },
              { src: media.patioTragaluz, alt: "Patio del Hotel Virreynal" },
              { src: media.galeria05, alt: "Hotel Virreynal" },
              { src: media.salonCantera, alt: "Salón del Hotel Virreynal" },
              { src: media.galeria09, alt: "Hotel Virreynal" },
              { src: media.mesaTalavera, alt: "Restaurante del Hotel Virreynal" },
              { src: media.galeria13, alt: "Hotel Virreynal" },
              { src: media.escalera, alt: "Escalera del Hotel Virreynal" },
              { src: media.galeria03, alt: "Hotel Virreynal" },
            ]}
          />
        </div>
        <div className="relative mx-auto flex w-full max-w-[700px] items-center justify-center">
          <button
            onClick={() => mover(-1)}
            className="absolute left-2 top-1/2 z-10 flex size-7 -translate-y-1/2 items-center justify-center rounded-full border border-primary-foreground/25 bg-navy/30 text-primary-foreground shadow-sm backdrop-blur-sm transition-colors hover:bg-navy/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold md:size-9"
            aria-label={t("Anterior", "Previous room")}
          >
            <ChevronLeft className="size-3.5 md:size-4" strokeWidth={1.35} aria-hidden="true" />
          </button>

          <div className="relative mx-auto aspect-[7/6] w-[min(82vw,525px)] overflow-hidden bg-navy">
            <img
              src={h.foto}
              alt={t(h.suite, hEn.suite)}
              className="block size-full object-cover brightness-110"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-linear-to-t from-navy/60 via-navy/5 to-transparent"
            />
            <div className="absolute inset-x-0 bottom-7 z-10 px-6 text-left md:bottom-8 md:px-7">
              <h3
                className="mb-3 font-serif text-3xl font-normal leading-[1.12] text-primary-foreground drop-shadow-md md:text-4xl"
                dangerouslySetInnerHTML={{ __html: t(h.nombre, hEn.nombre) }}
              />
              <span className="mb-3 block h-px w-[52px] bg-gold" />
              <p
                className="text-[13px] font-bold leading-[1.7] tracking-[4px] text-gold md:text-sm"
                dangerouslySetInnerHTML={{ __html: t(h.capacidad, hEn.capacidad) }}
              />
            </div>
          </div>

          <button
            onClick={() => mover(1)}
            className="absolute right-2 top-1/2 z-10 flex size-7 -translate-y-1/2 items-center justify-center rounded-full border border-primary-foreground/25 bg-navy/30 text-primary-foreground shadow-sm backdrop-blur-sm transition-colors hover:bg-navy/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold md:size-9"
            aria-label={t("Siguiente", "Next room")}
          >
            <ChevronRight className="size-3.5 md:size-4" strokeWidth={1.35} aria-hidden="true" />
          </button>
        </div>

        <div className="my-8 flex justify-center gap-7 md:gap-[18px]">
          {habitaciones.map((_, i) => (
            <button
              key={i}
              onClick={() => mostrar(i)}
              className={`border-0 border-b bg-transparent px-0 pb-2.5 text-[15px] tracking-[2px] transition-all ${
                i === actual
                  ? "border-b-2 border-gold text-gold"
                  : "border-b border-primary-foreground/25 text-primary-foreground/50 hover:text-gold"
              }`}
            >
              {String(i + 1).padStart(2, "0")}
            </button>
          ))}
        </div>

        <div className="mx-auto max-w-[700px] border-t border-primary-foreground/20 pt-7">
          <p className="mb-5.5 text-[14px] font-bold tracking-[4px] text-gold">
            {t(h.suite, hEn.suite)}
          </p>
          <div className="flex flex-wrap justify-center gap-8 text-[17px] text-primary-foreground/85">
            <span>
              <Users className="size-4 text-gold" aria-hidden="true" />{" "}
              <b className="font-normal">{t(h.personas, hEn.personas)}</b>
            </span>
            {h.metros && (
              <span>
                <Maximize className="size-4 text-gold" aria-hidden="true" />{" "}
                <b className="font-normal">{h.metros}</b>
              </span>
            )}
          </div>
          <p className="mt-4 text-[17px] text-primary-foreground/85">
            <BedDouble className="size-4 text-gold" aria-hidden="true" />{" "}
            <span>{t(h.detalle, hEn.detalle)}</span>
          </p>
          <p className="mt-5 text-[15px] text-gold">
            {t("Tarifa vigente: consultar al hotel", "Current rate: contact the hotel")}
          </p>
          <a
            href={h.link}
            className="mt-6.5 block bg-gold px-5 py-[19px] text-center text-[14px] font-bold tracking-[3px] text-navy transition-colors hover:bg-primary-foreground"
          >
            {t("VER ESTA HABITACIÓN", "VIEW THIS ROOM")}
          </a>
        </div>
      </div>
    </section>
  );
}
