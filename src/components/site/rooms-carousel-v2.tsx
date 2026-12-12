import { useState } from "react";
import { BedDouble, Maximize, Users } from "lucide-react";
import { media } from "@/lib/media";
import { useSiteLanguage } from "@/lib/site-language";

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
    <section className="bg-[#0a1730] py-14 text-white md:py-10">
      <div className="mx-auto max-w-7xl px-5">
        <div className="text-center">
          <p className="mb-4 text-[13px] font-bold tracking-[4px] text-[#d8c08a]">
            {t("HABITACIONES", "ROOMS")}
          </p>
          <h2 className="mx-auto mb-9 max-w-2xl font-serif text-[36px] font-normal leading-[1.15] text-balance md:text-[42px]">
            {t("Duerme en el centro de Teziutlán", "Stay in the heart of Teziutlán")}
          </h2>
        </div>

        <div className="relative mx-auto max-w-[560px]">
          <button
            onClick={() => mover(-1)}
            className="absolute left-0 top-1/2 z-10 flex size-[52px] -translate-y-1/2 items-center justify-center border border-white/45 bg-[#0a1730]/82 text-[28px] text-white transition-all hover:bg-[#0a1730]/95 md:size-[44px]"
            aria-label={t("Anterior", "Previous room")}
          >
            ‹
          </button>

          <div className="relative mx-auto aspect-[4/5] w-[min(82vw,420px)] overflow-hidden bg-[#12244a]">
            <img
              src={h.foto}
              alt={t(h.suite, hEn.suite)}
              className="block size-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-[26px] z-10 px-5">
              <h3
                className="mb-3 font-serif text-[28px] font-normal leading-[1.2]"
                dangerouslySetInnerHTML={{ __html: t(h.nombre, hEn.nombre) }}
              />
              <span className="mx-auto mb-3 block h-px w-[52px] bg-[#d8c08a]" />
              <p
                className="text-[13px] font-bold leading-[1.7] tracking-[4px] text-[#e6cf9a]"
                dangerouslySetInnerHTML={{ __html: t(h.capacidad, hEn.capacidad) }}
              />
            </div>
          </div>

          <button
            onClick={() => mover(1)}
            className="absolute right-0 top-1/2 z-10 flex size-[52px] -translate-y-1/2 items-center justify-center border border-white/45 bg-[#0a1730]/82 text-[28px] text-white transition-all hover:bg-[#0a1730]/95 md:size-[44px]"
            aria-label={t("Siguiente", "Next room")}
          >
            ›
          </button>
        </div>

        <div className="my-8 flex justify-center gap-7 md:gap-[18px]">
          {habitaciones.map((_, i) => (
            <button
              key={i}
              onClick={() => mostrar(i)}
              className={`border-0 border-b bg-transparent px-0 pb-2.5 text-[15px] tracking-[2px] transition-all ${
                i === actual
                  ? "border-b-2 border-[#e6cf9a] text-[#e6cf9a]"
                  : "border-b border-[#435579] text-[#8fa0bd] hover:text-[#e6cf9a]"
              }`}
            >
              {String(i + 1).padStart(2, "0")}
            </button>
          ))}
        </div>

        <div className="mx-auto max-w-[560px] border-t border-white/18 pt-7">
          <p className="mb-5.5 text-[14px] font-bold tracking-[4px] text-[#e6cf9a]">
            {t(h.suite, hEn.suite)}
          </p>
          <div className="flex flex-wrap justify-center gap-8 text-[17px] text-[#dbe4f2]">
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
          <p className="mt-4 text-[17px] text-[#dbe4f2]">
            <BedDouble className="size-4 text-gold" aria-hidden="true" />{" "}
            <span>{t(h.detalle, hEn.detalle)}</span>
          </p>
          <p className="mt-5 text-[15px] text-[#e6cf9a]">
            {t("Tarifa vigente: consultar al hotel", "Current rate: contact the hotel")}
          </p>
          <a
            href={h.link}
            className="mt-6.5 block bg-[#e3cfa0] px-5 py-[19px] text-center text-[14px] font-bold tracking-[3px] text-[#0a1730] transition-colors hover:bg-[#d4bf90]"
          >
            {t("VER ESTA HABITACIÓN", "VIEW THIS ROOM")}
          </a>
        </div>
      </div>
    </section>
  );
}
