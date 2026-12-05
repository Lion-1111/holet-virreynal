import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, BedDouble, Images, MapPin, Pause, Play } from "lucide-react";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { hotel, reservationMailto } from "@/lib/hotel";
import { media } from "@/lib/media";

const SLIDE_DURATION_MS = 6000;

const HERO_SLIDES = [
  {
    src: media.patioTragaluz,
    alt: "Patio central del Hotel Virreynal con tragaluz y arcos coloniales",
    eyebrow: "Teziutlán · Puebla · México",
    description:
      "En el Hotel Virreynal de Teziutlán le ofrecemos la estancia placentera que requiere su viaje de negocios, familiar o descanso.",
  },
  {
    src: media.patioEvento,
    alt: "Celebración cultural en el patio del Hotel Virreynal",
    eyebrow: "Descanso · Tranquilidad · Servicio",
    description:
      "Un lugar donde el descanso, la tranquilidad y el servicio se funden para consentir sus sentidos.",
  },
  {
    src: media.fachada,
    alt: "Fachada colonial del Hotel & Suites Virreynal en el centro de Teziutlán",
    eyebrow: "Calidez & Tradición desde 1944",
    description:
      "Es para nosotros un placer atenderle con la calidez que distingue a nuestro personal.",
  },
] as const;

const quickLinks = [
  { to: "/habitaciones", label: "Habitaciones", icon: BedDouble },
  { to: "/galeria", label: "Galería", icon: Images },
  { to: "/contacto", label: "Cómo llegar", icon: MapPin },
] as const;

function heroDelay(delay: number) {
  return { "--hero-delay": `${delay}ms` } as CSSProperties;
}

function BookingBar() {
  const [inDate, setIn] = useState("");
  const [outDate, setOut] = useState("");
  const [guests, setGuests] = useState("2");
  const href = reservationMailto(
    `Hola, me gustaría reservar.\nLlegada: ${inDate || "-"}\nSalida: ${outDate || "-"}\nHuéspedes: ${guests}`,
  );
  const field =
    "mt-1 w-full border-0 border-b border-border bg-transparent px-0 py-1.5 text-sm text-navy outline-hidden transition-colors focus:border-terracotta [color-scheme:light] sm:mt-2 sm:py-2";
  return (
    <section className="relative z-20 mx-auto -mt-20 max-w-7xl px-3 sm:px-6">
      <div className="bg-cream/95 p-3 shadow-[0_12px_40px_-20px_oklch(0.24_0.08_270_/_0.3)] backdrop-blur-md sm:p-5 md:p-6">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <p className="eyebrow text-navy">Planea tu estancia</p>
          <a
            href={hotel.phoneHref}
            className="text-xs font-medium text-muted-foreground transition-colors hover:text-terracotta"
          >
            ¿Tienes dudas? Llámanos
          </a>
        </div>
        <div className="grid grid-cols-1 gap-x-3 gap-y-3 bg-white p-4 min-[360px]:grid-cols-2 sm:gap-x-8 sm:gap-y-5 sm:p-5 lg:grid-cols-[1fr_1fr_0.7fr_auto] lg:items-end lg:p-6">
          <label className="block min-w-0">
            <span className="eyebrow text-muted-foreground">Llegada</span>
            <input
              aria-label="Llegada"
              type="date"
              value={inDate}
              onChange={(e) => setIn(e.target.value)}
              className={field}
            />
          </label>
          <label className="block min-w-0">
            <span className="eyebrow text-muted-foreground">Salida</span>
            <input
              aria-label="Salida"
              type="date"
              value={outDate}
              onChange={(e) => setOut(e.target.value)}
              className={field}
            />
          </label>
          <label className="block min-w-0 min-[360px]:col-span-2 lg:col-span-1">
            <span className="eyebrow text-muted-foreground">Huéspedes</span>
            <select
              aria-label="Huéspedes"
              value={guests}
              onChange={(e) => setGuests(e.target.value)}
              className={field}
            >
              {["1", "2", "3", "4", "5"].map((g) => (
                <option key={g} value={g} className="text-navy">
                  {g} {g === "1" ? "huésped" : "huéspedes"}
                </option>
              ))}
            </select>
          </label>
          <a
            href={href}
            className="eyebrow group flex min-h-11 items-center justify-center gap-2 bg-navy px-3 py-2 text-center text-[0.62rem] tracking-[0.16em] text-primary-foreground transition-colors duration-300 hover:bg-terracotta min-[360px]:col-span-2 sm:min-h-12 sm:gap-3 sm:px-6 sm:py-4 sm:text-[0.7rem] sm:tracking-[0.3em] lg:col-span-1 lg:min-w-56"
          >
            Consultar disponibilidad
            <ArrowRight
              className="size-4 transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </section>
  );
}

export function HeroCarousel() {
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(true);
  const [docHidden, setDocHidden] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setReducedMotion(mq.matches);
    syncMotion();
    mq.addEventListener("change", syncMotion);

    const onVisibility = () => setDocHidden(document.hidden);
    document.addEventListener("visibilitychange", onVisibility);

    const observer = new IntersectionObserver(
      ([entry]) => setInView(Boolean(entry?.isIntersecting)),
      { threshold: 0.05 },
    );
    if (sectionRef.current) observer.observe(sectionRef.current);

    return () => {
      mq.removeEventListener("change", syncMotion);
      document.removeEventListener("visibilitychange", onVisibility);
      observer.disconnect();
    };
  }, []);

  const isPlaying = !paused && !reducedMotion && inView && !docHidden;

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setActive((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [isPlaying, active]);

  const current = HERO_SLIDES[active]!;

  return (
    <>
      <section
        ref={sectionRef}
        aria-label="Presentación del Hotel & Suites Virreynal"
        className="relative flex min-h-[min(640px,76svh)] flex-col justify-end overflow-hidden md:min-h-[min(820px,90vh)]"
      >
        {/* Synchronized video-style photo reel */}
        <div className="absolute inset-0 overflow-hidden bg-navy" aria-hidden="true">
          {HERO_SLIDES.map((slide, index) => {
            const isCurrent = index === active;
            return (
              <img
                key={slide.src}
                src={slide.src}
                alt={isCurrent ? slide.alt : ""}
                fetchPriority={index === 0 ? "high" : "auto"}
                loading="eager"
                className={`hero-reel-img absolute inset-0 size-full object-cover transition-opacity duration-[1200ms] ease-in-out ${
                  slide.src === media.fachada ? "object-[center_35%]" : "object-center"
                } ${isCurrent ? "opacity-100" : "opacity-0"}`}
                data-active={isCurrent}
                data-paused={!isPlaying}
                style={{ "--reel-duration": `${SLIDE_DURATION_MS + 1000}ms` } as CSSProperties}
              />
            );
          })}
        </div>

        <div className="bg-overlay absolute inset-0" />

        <div className="relative mx-auto grid w-full max-w-7xl flex-1 items-end gap-8 px-5 pb-28 pt-24 text-primary-foreground sm:px-6 md:grid-cols-12 md:gap-10 md:pb-40 md:pt-32">
          <div className="md:col-span-7">
            <p key={`eyebrow-${active}`} className="hero-caption-enter eyebrow text-gold">
              {current.eyebrow}
            </p>

            <h1
              className="hero-enter mt-5 max-w-4xl text-[2.5rem] leading-[0.98] sm:mt-6 sm:text-6xl md:text-6xl lg:text-7xl"
              style={heroDelay(320)}
            >
              Siempre comprometidos <em className="text-gold">con la calidad</em> en el servicio
            </h1>

            <div
              className="mt-5 flex min-h-[4rem] max-w-xl items-start sm:min-h-[3.5rem]"
              aria-live="polite"
            >
              <p
                key={`desc-${active}`}
                className="hero-caption-enter text-base font-light leading-relaxed text-primary-foreground/90 md:text-lg"
              >
                {current.description}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 md:col-span-5 md:gap-3">
            {quickLinks.map(({ to, label, icon: Icon }, index) => (
              <Link
                key={to}
                to={to}
                className="hero-enter group flex min-h-24 flex-col justify-between border border-white/25 bg-navy/45 p-3 text-primary-foreground shadow-xl backdrop-blur-md transition-colors duration-300 hover:bg-cream hover:text-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold md:min-h-32 md:p-5"
                style={heroDelay(640 + index * 100)}
              >
                <span className="flex items-center justify-between">
                  <Icon
                    className="size-5 text-gold transition-colors group-hover:text-terracotta md:size-6"
                    aria-hidden="true"
                  />
                  <ArrowUpRight
                    className="size-4 opacity-70 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
                <span className="eyebrow text-[0.55rem] tracking-[0.14em] md:text-[0.65rem]">
                  {label}
                </span>
              </Link>
            ))}
          </div>
        </div>
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-pressed={paused}
          disabled={reducedMotion}
          aria-label={paused ? "Reanudar carrusel" : "Pausar carrusel"}
          className="absolute bottom-20 right-4 inline-flex size-8 items-center justify-center border border-primary-foreground/40 bg-navy/40 text-primary-foreground backdrop-blur transition-colors hover:border-gold hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold disabled:cursor-not-allowed disabled:opacity-40 lg:bottom-6 lg:right-6"
        >
          {paused ? (
            <Play className="size-3" aria-hidden="true" />
          ) : (
            <Pause className="size-3" aria-hidden="true" />
          )}
        </button>
      </section>
      <BookingBar />
    </>
  );
}
