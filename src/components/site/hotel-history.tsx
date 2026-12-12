import { useEffect, useRef, useState } from "react";
import { Reveal } from "@/components/site/reveal";
import { media } from "@/lib/media";

type HistorySlide = {
  images: readonly string[];
  imageAlt: string;
  eyebrow: string;
  heading: string;
  text: string;
};

const slides: HistorySlide[] = [
  {
    images: [media.edificioAngelita],
    imageAlt: "Edificio Angelita, el origen del Hotel Virreynal",
    eyebrow: "Los primeros años",
    heading: "El origen",
    text: "Todo comenzó con la idea del Sr. Tirso Agüero C. y la Sra. Adela Mirón de Agüero: construir el edificio ADELITA, llamado así en honor a su primogénita.",
  },
  {
    images: [media.esposos],
    imageAlt: "Inauguración del edificio apadrinada por Don Manuel Ávila Camacho",
    eyebrow: "Nuestra historia",
    heading: "La inauguración",
    text: "Su inauguración es apadrinada por el presidente de la república Don Manuel Ávila Camacho y su distinguida esposa.",
  },
  {
    images: [media.susInquilinos, media.huespedes],
    imageAlt: "Huéspedes ilustres que han descansado en el Hotel Virreynal",
    eyebrow: "Nuestra historia",
    heading: "Huéspedes ilustres",
    text: "En sus habitaciones han descansado personalidades del mundo, político, intelectual, cultural, deportivo y artístico.",
  },
];

const SLIDE_TRANSITION = "transition-transform duration-1000 ease-in-out";

export function HotelHistory() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mobileContainerRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [reduced, setReduced] = useState(false);
  const total = slides.length;

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(query.matches);
    const onChange = (event: MediaQueryListEvent) => setReduced(event.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (reduced || total <= 1) return;
    const node = containerRef.current;
    if (!node) return;

    const onScroll = () => {
      if (!node.getClientRects().length) return;
      const rect = node.getBoundingClientRect();
      const range = rect.height - window.innerHeight;
      if (range <= 0) {
        setActive(0);
        return;
      }
      const progress = Math.min(Math.max(-rect.top / range, 0), 1);
      setActive(Math.min(total - 1, Math.floor(progress * total)));
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [reduced, total]);

  useEffect(() => {
    if (reduced || total <= 1) return;
    const node = mobileContainerRef.current;
    if (!node) return;

    const onScroll = () => {
      if (window.matchMedia("(min-width: 1024px)").matches) return;
      const rect = node.getBoundingClientRect();
      const range = rect.height - window.innerHeight;
      if (range <= 0) {
        setActive(0);
        return;
      }
      const progress = Math.min(Math.max(-rect.top / range, 0), 1);
      setActive(Math.min(total - 1, Math.floor(progress * total)));
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [reduced, total]);

  if (reduced) {
    return <HistoryCards />;
  }

  return (
    <>
      <div
        ref={mobileContainerRef}
        className="relative border-b border-gold/30 lg:hidden"
        style={{ height: `${total * 100}svh` }}
      >
        <div className="sticky top-0 h-[100svh] overflow-hidden bg-[oklch(0.16_0.05_270)]">
          <header className="absolute inset-x-4 top-3 z-20 text-center">
            <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-gold">
              Historia del hotel
            </p>
            <h2 className="mx-auto mt-1 max-w-xs text-balance font-display text-[clamp(1.7rem,8vw,2.35rem)] leading-[1.02] text-primary-foreground">
              De <span className="italic text-gold">ADELITA</span> al Virreynal
            </h2>
          </header>
          {slides.map((slide, index) => {
            const isActive = index === active;
            const multiple = slide.images.length > 1;
            return (
              <article key={slide.heading} className="absolute inset-0" aria-hidden={!isActive}>
                <div
                  className={`absolute inset-x-4 top-24 flex h-[28svh] items-stretch ${multiple ? "gap-2" : ""} ${SLIDE_TRANSITION} ${
                    isActive ? "translate-y-0" : "translate-y-[100svh]"
                  }`}
                >
                  {slide.images.map((src, imageIndex) => (
                    <img
                      key={src}
                      src={src}
                      alt={slide.imageAlt}
                      loading={index === 0 && imageIndex === 0 ? "eager" : "lazy"}
                      className={`h-full min-w-0 ${multiple ? "w-1/2" : "w-full"} object-cover`}
                    />
                  ))}
                </div>
                <div
                  className={`absolute inset-x-0 top-[45svh] bottom-0 flex items-start overflow-y-auto ${SLIDE_TRANSITION} ${
                    isActive ? "translate-y-0" : "-translate-y-[100svh]"
                  }`}
                >
                  <div className="w-full px-4 py-6 sm:px-6">
                    <SlideCopy slide={slide} />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
      <div
        ref={containerRef}
        className="relative hidden border-b border-gold/30 lg:block"
        style={{ height: `${total * 100}vh` }}
      >
        <div className="sticky top-0 h-screen overflow-hidden bg-[oklch(0.16_0.05_270)]">
          <header className="absolute left-8 top-6 z-20 w-[calc(50%-4rem)] text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">
              Historia del hotel
            </p>
            <h2 className="mt-2 text-balance font-display text-4xl leading-[1.02] text-primary-foreground xl:text-5xl">
              De <span className="italic text-gold">ADELITA</span> al Virreynal
            </h2>
          </header>
          {slides.map((slide, index) => {
            const isActive = index === active;
            const multiple = slide.images.length > 1;
            return (
              <article key={slide.heading} className="absolute inset-0" aria-hidden={!isActive}>
                <div
                  className={`absolute inset-x-0 top-24 bottom-0 flex w-1/2 flex-col items-stretch justify-center ${multiple ? "gap-2" : ""} ${SLIDE_TRANSITION} ${
                    isActive ? "translate-y-0" : "translate-y-full"
                  }`}
                >
                  {slide.images.map((src, imageIndex) => (
                    <img
                      key={src}
                      src={src}
                      alt={slide.imageAlt}
                      loading={index === 0 && imageIndex === 0 ? "eager" : "lazy"}
                      className={
                        multiple
                          ? "max-h-[45%] w-full object-contain"
                          : "min-h-0 w-full flex-1 object-contain"
                      }
                    />
                  ))}
                </div>

                <div
                  className={`absolute inset-y-0 left-1/2 flex w-1/2 items-center ${SLIDE_TRANSITION} ${
                    isActive ? "translate-y-0" : "-translate-y-full"
                  }`}
                >
                  <div className="w-full px-4 sm:px-8 md:px-12">
                    <SlideCopy slide={slide} />
                  </div>
                </div>
              </article>
            );
          })}

          {total > 1 && (
            <div className="absolute top-1/2 right-5 hidden -translate-y-1/2 flex-col items-center gap-3 md:flex">
              {slides.map((slide, index) => (
                <span
                  key={slide.heading}
                  className={`h-8 w-px transition-colors duration-500 ${
                    index === active ? "bg-gold" : "bg-primary-foreground/30"
                  }`}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}

function HistoryCards() {
  return (
    <div className="border-b border-gold/30 bg-[oklch(0.16_0.05_270)]">
      <header className="px-4 pt-10 pb-2 text-center md:pt-14">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">
          Historia del hotel
        </p>
        <h2 className="mt-2 text-balance font-display text-3xl leading-tight text-primary-foreground md:text-5xl">
          De <span className="italic text-gold">ADELITA</span> al Virreynal
        </h2>
      </header>
      {slides.map((slide) => {
        const multiple = slide.images.length > 1;
        return (
          <Reveal key={slide.heading}>
            <section className="mx-auto grid max-w-7xl items-center px-4 py-5 sm:px-6 sm:py-8 md:grid-cols-2 md:gap-8 md:py-12">
              <div
                className={`grid h-[min(62vw,300px)] w-full overflow-hidden ${
                  multiple ? "grid-cols-2 gap-2" : ""
                } sm:h-[300px] md:h-[420px]`}
              >
                {slide.images.map((src) => (
                  <img
                    key={src}
                    src={src}
                    alt={slide.imageAlt}
                    loading="lazy"
                    className="size-full object-cover"
                  />
                ))}
              </div>
              <div className="py-5 md:py-8">
                <SlideCopy slide={slide} />
              </div>
            </section>
          </Reveal>
        );
      })}
    </div>
  );
}

function SlideCopy({ slide }: { slide: HistorySlide }) {
  return (
    <div>
      <p className="eyebrow text-gold">{slide.eyebrow}</p>
      <h3 className="mt-3 font-display text-3xl leading-tight text-primary-foreground sm:mt-4 sm:text-4xl md:text-5xl">
        {slide.heading}
      </h3>
      <div className="mt-4 h-px w-16 bg-gold sm:mt-6" />
      <p className="mt-4 max-w-md text-base leading-relaxed text-primary-foreground/85 sm:mt-6 sm:text-base">
        {slide.text}
      </p>
    </div>
  );
}
