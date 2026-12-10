import { useEffect, useRef, useState, type CSSProperties } from "react";
import { media } from "@/lib/media";

const SLIDE_DURATION_MS = 6000;

const HERO_SLIDES = [
  {
    src: media.fachada,
    alt: "Entrada y fachada colonial del Hotel & Suites Virreynal en el centro de Teziutlán",
    eyebrow: "Teziutlán · Puebla · México",
    description:
      "En el Hotel Virreynal de Teziutlán le ofrecemos la estancia placentera que requiere su viaje de negocios, familiar o descanso.",
  },
] as const;

function heroDelay(delay: number) {
  return { "--hero-delay": `${delay}ms` } as CSSProperties;
}

export function HeroCarousel() {
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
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

  const isPlaying = !reducedMotion && inView && !docHidden;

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

      <div className="hero-scrim absolute inset-0" />

      <div className="relative mx-auto flex w-full max-w-7xl flex-1 items-end px-5 pb-28 pt-24 text-primary-foreground sm:px-6 md:pb-40 md:pt-32">
        <div className="min-w-0">
          <p key={`eyebrow-${active}`} className="hero-shadow hero-caption-enter eyebrow text-gold">
            {current.eyebrow}
          </p>

          <h1
            className="hero-shadow hero-enter mt-5 max-w-4xl text-[2.5rem] leading-[0.98] break-words sm:mt-6 sm:text-6xl md:text-5xl lg:text-6xl xl:text-7xl"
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
              className="hero-shadow hero-caption-enter text-base font-light leading-relaxed text-primary-foreground md:text-lg"
            >
              {current.description}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
