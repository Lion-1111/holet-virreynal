import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent as ReactKeyboardEvent,
  type TouchEvent as ReactTouchEvent,
} from "react";

import { BedDouble, ChevronLeft, ChevronRight, Maximize, Users } from "lucide-react";
import { roomPriceLabel, virreynalRooms, type VirreynalRoom } from "@/lib/virreynal-catalog";
import { LegalAcceptance } from "@/components/site/legal-acceptance";
import { RoomDetailsModal, waUrl } from "@/components/site/rooms-booking";

const AUTOPLAY_MS = 6000;
const pad = (n: number) => String(n).padStart(2, "0");

/** Escenario con variables de tamaño para que el abanico 3D sea responsivo. */
const stageStyle = {
  "--cw": "clamp(164px, 46vw, 330px)",
  "--ch": "calc(var(--cw) * 1.5)",
  height: "calc(var(--ch) + 20px)",
} as CSSProperties;

const cardBase: CSSProperties = {
  position: "absolute",
  width: "var(--cw)",
  height: "var(--ch)",
  overflow: "hidden",
  transformOrigin: "center center",
};

export function RoomsCarousel() {
  const [current, setCurrent] = useState(0);
  const [details, setDetails] = useState<VirreynalRoom | null>(null);
  const [legalAccepted, setLegalAccepted] = useState(false);
  const [legalError, setLegalError] = useState(false);
  const guardLegal = (event: { preventDefault: () => void }) => {
    if (!legalAccepted) {
      event.preventDefault();
      setLegalError(true);
    }
  };
  const [isHovered, setIsHovered] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const touchStartX = useRef(0);

  const total = virreynalRooms.length;
  const active = virreynalRooms[current]!;

  const next = useCallback(() => setCurrent((prev) => (prev + 1) % total), [total]);
  const prev = useCallback(() => setCurrent((prev) => (prev - 1 + total) % total), [total]);
  const goTo = (index: number) => setCurrent(((index % total) + total) % total);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (reducedMotion || isHovered || total <= 1) return;
    const timer = window.setInterval(next, AUTOPLAY_MS);
    return () => window.clearInterval(timer);
  }, [reducedMotion, isHovered, next, total]);

  const handleKeyDown = (event: ReactKeyboardEvent) => {
    if (event.key === "ArrowLeft") prev();
    if (event.key === "ArrowRight") next();
  };

  const handleTouchStart = (event: ReactTouchEvent) => {
    touchStartX.current = event.touches[0]!.clientX;
  };

  const handleTouchEnd = (event: ReactTouchEvent) => {
    const diff = event.changedTouches[0]!.clientX - touchStartX.current;
    if (Math.abs(diff) > 45) (diff < 0 ? next : prev)();
  };

  return (
    <div
      className="mt-10 md:mt-16"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Escenario 3D */}
      <div
        className="relative flex select-none items-center justify-center overflow-hidden"
        style={stageStyle}
        role="group"
        aria-roledescription="carrusel"
        aria-label="Habitaciones del Hotel Suites Virreynal"
        tabIndex={0}
        onKeyDown={handleKeyDown}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {/* Ambiente: reflejo difuso de la habitación activa */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          {virreynalRooms.map((room, index) => (
            <img
              key={`amb-${room.id}`}
              src={room.img ?? undefined}
              alt=""
              loading="lazy"
              className={`absolute inset-0 size-full scale-110 object-cover blur-3xl transition-opacity duration-1000 ${
                index === current ? "opacity-15" : "opacity-0"
              }`}
            />
          ))}
          <div
            className="absolute inset-0"
            style={{
              background: "radial-gradient(ellipse at 50% 45%, transparent 0%, var(--navy) 76%)",
            }}
          />
        </div>

        {/* Abanico de tarjetas */}
        {virreynalRooms.map((room, index) => {
          const offset = (index - current + total) % total;

          let transform = "translateX(0px) scale(0.4)";
          let opacity = 0;
          let zIndex = 0;
          let filter = "brightness(0.4) blur(2px)";
          let isCenter = false;

          if (offset === 0) {
            isCenter = true;
            transform = "translateX(0px) scale(1) rotateY(0deg)";
            opacity = 1;
            zIndex = 30;
            filter = "brightness(1)";
          } else if (offset === 1) {
            transform = "translateX(calc(var(--cw) * 0.86)) scale(0.84) rotateY(-24deg)";
            opacity = 0.6;
            zIndex = 20;
            filter = "brightness(0.72)";
          } else if (offset === 2) {
            transform = "translateX(calc(var(--cw) * 1.55)) scale(0.68) rotateY(-38deg)";
            opacity = 0.32;
            zIndex = 10;
            filter = "brightness(0.5) blur(1px)";
          } else if (offset === total - 1) {
            transform = "translateX(calc(var(--cw) * -0.86)) scale(0.84) rotateY(24deg)";
            opacity = 0.6;
            zIndex = 20;
            filter = "brightness(0.72)";
          } else if (offset === total - 2) {
            transform = "translateX(calc(var(--cw) * -1.55)) scale(0.68) rotateY(38deg)";
            opacity = 0.32;
            zIndex = 10;
            filter = "brightness(0.5) blur(1px)";
          }

          return (
            <div
              key={room.id}
              onClick={() => !isCenter && goTo(index)}
              style={{
                ...cardBase,
                transform,
                opacity,
                zIndex,
                filter,
                border: "1px solid color-mix(in oklab, var(--gold) 22%, transparent)",
                transition: reducedMotion
                  ? "none"
                  : "transform 800ms cubic-bezier(0.25, 1, 0.5, 1), opacity 800ms cubic-bezier(0.25, 1, 0.5, 1), filter 800ms ease",
                cursor: isCenter ? "default" : "pointer",
                boxShadow: isCenter
                  ? "0 30px 60px -20px rgba(0,0,0,0.75), 0 0 40px -10px color-mix(in oklab, var(--gold) 35%, transparent)"
                  : "0 20px 40px -24px rgba(0,0,0,0.6)",
              }}
              aria-hidden={!isCenter}
            >
              <img
                src={room.img ?? undefined}
                alt={room.name}
                loading={index === 0 ? "eager" : "lazy"}
                className="absolute inset-x-0 top-0 h-[calc(100%-4rem)] w-full object-cover"
              />
              {room.img ? null : (
                <div className="absolute inset-0 flex items-center justify-center bg-navy font-serif text-2xl text-gold">
                  Sin foto
                </div>
              )}
              <span className="hidden" />
              <div className="pointer-events-none absolute inset-x-0 top-0 h-[calc(100%-4rem)] bg-linear-to-t from-navy/95 via-navy/25 to-transparent" />

              <div className="absolute inset-x-0 bottom-0 flex h-16 items-center justify-center bg-navy px-4 text-center">
                <p className="text-base font-semibold text-gold-light">{roomPriceLabel(room)}</p>
              </div>
              <div
                className="absolute inset-x-0 bottom-16 p-4 text-center transition-all duration-500 md:p-5"
                style={{
                  opacity: isCenter ? 1 : 0,
                  transform: isCenter ? "translateY(0)" : "translateY(14px)",
                }}
              >
                <h3 className="font-display text-lg leading-tight text-primary-foreground md:text-3xl">
                  {room.name}
                </h3>
                <span className="mx-auto mt-2 block h-px w-9 bg-gold md:mt-3" />
                <p className="eyebrow mt-2 text-gold md:mt-3">
                  Hasta {room.guests} {room.guests === 1 ? "persona" : "personas"}
                </p>
              </div>
            </div>
          );
        })}

        {/* Flechas */}
        <button
          type="button"
          onClick={prev}
          aria-label="Habitación anterior"
          className="absolute left-2 top-1/2 z-40 flex size-10 -translate-y-1/2 items-center justify-center border border-primary-foreground/20 bg-navy/50 text-primary-foreground backdrop-blur-sm transition-colors duration-300 hover:border-gold hover:text-gold md:left-8 md:size-12"
        >
          <ChevronLeft className="size-4 md:size-5" />
        </button>
        <button
          type="button"
          onClick={next}
          aria-label="Siguiente habitación"
          className="absolute right-2 top-1/2 z-40 flex size-10 -translate-y-1/2 items-center justify-center border border-primary-foreground/20 bg-navy/50 text-primary-foreground backdrop-blur-sm transition-colors duration-300 hover:border-gold hover:text-gold md:right-8 md:size-12"
        >
          <ChevronRight className="size-4 md:size-5" />
        </button>
      </div>

      {/* Indicador numerado */}
      <div className="mt-6 flex items-center justify-center gap-4 md:mt-8 md:gap-5">
        {virreynalRooms.map((room, index) => {
          const isActive = index === current;
          return (
            <button
              key={`nav-${room.id}`}
              type="button"
              onClick={() => goTo(index)}
              aria-label={`Ver ${room.name}`}
              aria-current={isActive}
              className="group flex flex-col items-center gap-2"
            >
              <span
                className={`eyebrow transition-colors duration-300 ${
                  isActive
                    ? "text-gold"
                    : "text-primary-foreground/40 group-hover:text-primary-foreground/80"
                }`}
              >
                {pad(index + 1)}
              </span>
              <span
                className={`block h-px transition-all duration-300 ${
                  isActive ? "w-10 bg-gold" : "w-4 bg-primary-foreground/25 group-hover:w-8"
                }`}
              />
            </button>
          );
        })}
      </div>

      {/* Ficha y acciones de la habitación activa */}
      <div className="mt-8 flex flex-col items-center border-t border-primary-foreground/15 pt-8 text-center md:mt-12 md:pt-12">
        <p key={`num-${current}`} className="hero-caption-enter eyebrow text-gold">
          {active.number}
        </p>
        <div
          key={`facts-${current}`}
          className="hero-caption-enter mt-4 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-primary-foreground/75 md:mt-5 md:gap-x-8 md:gap-y-3"
        >
          <span className="flex items-center gap-2">
            <Users className="size-4 text-gold" />
            Hasta {active.guests} {active.guests === 1 ? "persona" : "personas"}
          </span>
          <span className="flex items-center gap-2">
            <Maximize className="size-4 text-gold" />
            {active.surfaceM2} m²
          </span>
          <span className="flex items-center gap-2">
            <BedDouble className="size-4 text-gold" />
            {active.bedType}
          </span>
        </div>

        <LegalAcceptance
          id="legal-carousel"
          dark
          checked={legalAccepted}
          onChange={(value) => {
            setLegalAccepted(value);
            if (value) setLegalError(false);
          }}
          error={legalError}
          className="mt-7 w-full max-w-xl"
        />
        <div className="mt-5 flex w-full flex-col items-stretch gap-3 sm:w-auto sm:flex-row sm:items-center sm:justify-center md:mt-9 md:gap-4">
          <a
            href={waUrl(active)}
            onClick={guardLegal}
            target="_blank"
            rel="noreferrer"
            className="eyebrow bg-gold px-8 py-3.5 text-center text-navy transition-colors duration-300 hover:bg-primary-foreground md:py-4"
          >
            Reservar por WhatsApp
          </a>
          <a
            href="https://www.booking.com/hotel/mx/virreynal-teziutlan.es.html?sb_price_type=total#availability"
            onClick={guardLegal}
            target="_blank"
            rel="noreferrer"
            className="eyebrow border border-gold/50 px-8 py-3.5 text-center text-gold transition-colors duration-300 hover:border-gold hover:bg-gold/10 md:py-4"
          >
            Reservar en línea
          </a>
          <button
            type="button"
            onClick={() => setDetails(active)}
            className="eyebrow border border-gold/50 px-8 py-3.5 text-center text-gold transition-colors duration-300 hover:border-gold hover:bg-gold/10 md:py-4"
          >
            Ver detalles
          </button>
          <a
            href="tel:+522313120174"
            className="eyebrow border border-gold/50 px-8 py-3.5 text-center text-gold transition-colors duration-300 hover:border-gold hover:bg-gold/10 md:py-4"
          >
            O LLÁMENOS +52 231 312 0174
          </a>
          {details ? <RoomDetailsModal room={details} onClose={() => setDetails(null)} /> : null}
          <a className="hidden"></a>
        </div>
      </div>
    </div>
  );
}
