import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { reservationMailto } from "@/lib/hotel";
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
    src: media.mesaTalavera,
    alt: "Mesas vestidas con talavera poblana en el restaurante del Hotel Virreynal",
    eyebrow: "Descanso · Tranquilidad · Servicio",
    description:
      "Un lugar donde el descanso, la tranquilidad y el servicio se funden para consentir sus sentidos.",
  },
  {
    src: media.escalera,
    alt: "Escalera colonial de hierro forjado y columna salomónica del Hotel Virreynal",
    eyebrow: "Calidez & Tradición desde 1944",
    description:
      "Es para nosotros un placer atenderle con la calidez que distingue a nuestro personal, siempre comprometidos con la calidad en el servicio.",
  },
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
    "w-full border-0 border-b border-gold/60 bg-transparent py-2 text-sm text-primary-foreground outline-hidden [color-scheme:dark]";
  return (
    <div className="grid gap-6 bg-navy/90 p-6 backdrop-blur md:grid-cols-[1fr_1fr_1fr_auto] md:items-end md:p-8">
      <label className="block">
        <span className="eyebrow text-gold">Llegada</span>
        <input type="date" value={inDate} onChange={(e) => setIn(e.target.value)} className={field} />
      </label>
      <label className="block">
        <span className="eyebrow text-gold">Salida</span>
        <input type="date" value={outDate} onChange={(e) => setOut(e.target.value)} className={field} />
      </label>
      <label className="block">
        <span className="eyebrow text-gold">Huéspedes</span>
        <select value={guests} onChange={(e) => setGuests(e.target.value)} className={field}>
          {["1", "2", "3", "4", "5"].map((g) => (
            <option key={g} value={g} className="text-navy">
              {g}
            </option>
          ))}
        </select>
      </label>
      <a
        href={href}
        className="eyebrow bg-gold px-8 py-4 text-center text-navy transition-colors duration-300 hover:bg-terracotta hover:text-primary-foreground"
      >
        Consultar disponibilidad
      </a>
    </div>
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
    <section
      ref={sectionRef}
      aria-label="Presentación del Hotel & Suites Virreynal"
      className="relative flex min-h-screen flex-col justify-end overflow-hidden"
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
                isCurrent ? "opacity-100" : "opacity-0"
              }`}
              data-active={isCurrent}
              data-paused={!isPlaying}
              style={{ "--reel-duration": `${SLIDE_DURATION_MS + 1000}ms` } as CSSProperties}
            />
          );
        })}
      </div>

      <div className="bg-overlay absolute inset-0" />

      <div className="relative mx-auto w-full max-w-7xl px-6 pb-10 pt-40 text-primary-foreground">
        <p
          key={`eyebrow-${active}`}
          className="hero-caption-enter eyebrow text-gold"
        >
          {current.eyebrow}
        </p>

        <h1
          className="hero-enter mt-6 max-w-4xl text-6xl leading-[0.95] md:text-8xl"
          style={heroDelay(320)}
        >
          Donde el descanso <em className="text-gold">se vuelve</em> tradición
        </h1>

        <div className="mt-6 flex min-h-[4.75rem] max-w-2xl items-start sm:min-h-[3.5rem]" aria-live="polite">
          <p
            key={`desc-${active}`}
            className="hero-caption-enter text-base font-light leading-relaxed text-primary-foreground/90 md:text-lg"
          >
            {current.description}
          </p>
        </div>

        {/* Synchronized reel progress indicators & pause toggle */}
        <div className="mt-6 flex items-center gap-4">
          <div className="flex w-full max-w-xs items-center gap-2" role="tablist" aria-label="Escenas del hotel">
            {HERO_SLIDES.map((slide, index) => {
              const isCurrent = index === active;
              return (
                <button
                  key={slide.src}
                  type="button"
                  role="tab"
                  aria-selected={isCurrent}
                  aria-label={`Escena ${index + 1}: ${slide.eyebrow}`}
                  onClick={() => setActive(index)}
                  className="group relative h-6 flex-1 cursor-pointer py-2.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                >
                  <span className="block h-0.5 w-full overflow-hidden bg-primary-foreground/30">
                    {isCurrent ? (
                      <span
                        key={`fill-${active}-${isPlaying}`}
                        className="hero-progress-fill block h-full w-full origin-left bg-gold"
                        data-paused={!isPlaying}
                        style={{ "--reel-duration": `${SLIDE_DURATION_MS}ms` } as CSSProperties}
                      />
                    ) : (
                      <span
                        className={`block h-full transition-colors ${
                          index < active ? "w-full bg-gold/75" : "w-0 bg-gold"
                        }`}
                      />
                    )}
                  </span>
                </button>
              );
            })}
          </div>
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-pressed={paused}
            disabled={reducedMotion}
            aria-label={paused ? "Reanudar carrusel" : "Pausar carrusel"}
            className="inline-flex size-7 items-center justify-center border border-primary-foreground/30 text-gold transition-colors hover:border-gold hover:bg-navy/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold disabled:cursor-not-allowed disabled:opacity-40"
          >
            {paused ? <Play className="size-3" aria-hidden="true" /> : <Pause className="size-3" aria-hidden="true" />}
          </button>
        </div>

        <div className="hero-enter mt-8" style={heroDelay(640)}>
          <BookingBar />
        </div>
      </div>
    </section>
  );
}
