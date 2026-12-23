import { useEffect, useRef, useState } from "react";
import { Reveal } from "@/components/site/reveal";
import { media } from "@/lib/media";
import { useSiteLanguage } from "@/lib/site-language";

type HistorySlide = {
  images: readonly { src: string; alt: string; altEn: string }[];
  eyebrow: string;
  eyebrowEn: string;
  heading: string;
  headingEn: string;
  text: string;
  textEn: string;
};

const slides: HistorySlide[] = [
  {
    images: [
      {
        src: "/images/edificio-adelita-esquina.png",
        alt: "Esquina del Edificio Adelita, el origen del Hotel Suites Virreynal",
        altEn: "Corner of the Adelita Building, the origin of Hotel Suites Virreynal",
      },
      {
        src: media.edificioAdelita,
        alt: "Edificio Adelita, el origen del Hotel Suites Virreynal",
        altEn: "Adelita Building, the origin of Hotel Suites Virreynal",
      },
    ],
    eyebrow: "Los primeros años",
    eyebrowEn: "The early years",
    heading: "El origen",
    headingEn: "The beginning",
    text: "Todo comenzó con la idea del Sr. Tirso Agüero C. y la Sra. Adela Mirón de Agüero: construir el edificio ADELITA, llamado así en honor a su primogénita.",
    textEn:
      "It began with the idea of Mr. Tirso Agüero C. and Mrs. Adela Mirón de Agüero: to build the ADELITA building, named in honor of their firstborn.",
  },
  {
    images: [
      {
        src: media.esposos,
        alt: "Inauguración del edificio apadrinada por Don Manuel Ávila Camacho",
        altEn: "Building inauguration sponsored by President Manuel Ávila Camacho",
      },
    ],
    eyebrow: "Nuestra historia",
    eyebrowEn: "Our history",
    heading: "La inauguración",
    headingEn: "The inauguration",
    text: "Su inauguración es apadrinada por el presidente de la república Don Manuel Ávila Camacho y su distinguida esposa.",
    textEn:
      "The building was inaugurated by President Manuel Ávila Camacho and his distinguished wife.",
  },
  {
    images: [
      {
        src: media.susInquilinos,
        alt: "Grupo de huéspedes reunidos alrededor de una mesa en el Hotel Suites Virreynal",
        altEn: "Guests gathered around a table at Hotel Suites Virreynal",
      },
      {
        src: media.huespedes,
        alt: "Huéspedes ilustres reunidos en el Hotel Suites Virreynal",
        altEn: "Distinguished guests gathered at Hotel Suites Virreynal",
      },
      {
        src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/noche-cantante-8gso4g8l360U4RzAyMUGDD1KCmBpmG.jpg",
        alt: "Cantante actuando durante una noche musical en el Hotel Suites Virreynal",
        altEn: "Singer performing during a musical evening at Hotel Suites Virreynal",
      },
    ],
    eyebrow: "Nuestra historia",
    eyebrowEn: "Our history",
    heading: "Huéspedes ilustres",
    headingEn: "Distinguished guests",
    text: "En sus habitaciones han descansado personalidades del mundo, político, intelectual, cultural, deportivo y artístico.",
    textEn:
      "Its rooms have welcomed notable figures from political, intellectual, cultural, sporting, and artistic life.",
  },
  {
    images: [{ src: "/images/hero/image-46efbe66.png", alt: "Salón con pinturas del Hotel Suites Virreynal" }],
    eyebrow: "NUESTRA HISTORIA", eyebrowEn: "OUR HISTORY",
    heading: "Patrimonio y pinturas", headingEn: "Heritage and paintings",
    text: "Ha sido sede de innumerables eventos sociales, culturales, gastronómicos y políticos. Su arquitectura forma parte del patrimonio cultural de Teziutlán, ya que en sus instalaciones se exhiben pinturas al óleo sobre corcho realizados por el pintor poblano Faustino Salazar García.",
    textEn: "It has hosted countless social, cultural, gastronomic and political events. Its architecture is part of the cultural heritage of Teziutlán, as oil-on-cork paintings by Puebla painter Faustino Salazar García are exhibited in its facilities.",
  },
];

const SLIDE_TRANSITION = "transition-transform duration-1000 ease-in-out";

export function HotelHistory() {
  const { t } = useSiteLanguage();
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
        <div className="sticky top-16 h-[calc(100svh-4rem)] overflow-hidden bg-[oklch(0.16_0.05_270)]">
          <h2 className="absolute inset-x-4 top-3 z-20 mx-auto max-w-sm text-balance text-center font-display text-[clamp(1.8rem,8vw,2.4rem)] leading-[1.05] text-primary-foreground">
            {t("Conoce", "Discover")}{" "}
            <span className="italic text-gold">{t("nuestra historia", "our story")}</span>
          </h2>
          {slides.map((slide, index) => {
            const isActive = index === active;
            const multiple = slide.images.length > 1;
            const compactGallery = slide.images.length > 2;
            return (
              <article key={slide.heading} className="absolute inset-0" aria-hidden={!isActive}>
                <div
                  className={`absolute inset-x-4 top-28 h-[34svh] ${compactGallery ? " grid grid-cols-2 grid-rows-2 gap-2" : `flex items-stretch ${multiple ? "flex-col gap-2" : ""}`} ${SLIDE_TRANSITION} ${
                    isActive ? "translate-y-0" : "translate-y-[100svh]"
                  }`}
                >
                  {slide.images.map((image, imageIndex) => (
                    <img
                      key={image.src}
                      src={image.src}
                      alt={t(image.alt, image.altEn)}
                      loading={index === 0 && imageIndex === 0 ? "eager" : "lazy"}
                      className={`h-full min-h-0 min-w-0 ${compactGallery && imageIndex === slide.images.length - 1 ? " col-span-2 mx-auto aspect-square w-auto" : multiple && !compactGallery ? "w-1/2" : "w-full"} object-contain`}
                    />
                  ))}
                </div>
                <div
                  className={`absolute inset-x-0 top-[55svh] bottom-20 flex items-start overflow-y-auto ${SLIDE_TRANSITION} ${
                    isActive ? "translate-y-0 opacity-100 delay-200" : "-translate-y-[100svh] opacity-0 pointer-events-none"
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
        <div className="sticky top-20 h-[calc(100svh-5rem)] overflow-hidden bg-[oklch(0.16_0.05_270)]">
          <h2 className="absolute left-8 top-6 z-20 w-[calc(50%-4rem)] text-balance text-center font-display text-4xl leading-[1.05] text-primary-foreground xl:text-5xl">
            {t("Conoce", "Discover")}{" "}
            <span className="italic text-gold">{t("nuestra historia", "our story")}</span>
          </h2>
          {slides.map((slide, index) => {
            const isActive = index === active;
            const multiple = slide.images.length > 1;
            const compactGallery = slide.images.length > 2;
            return (
              <article key={slide.heading} className="absolute inset-0" aria-hidden={!isActive}>
                <div
                  className={`absolute inset-x-0 top-28 bottom-0 ${index === 0 ? "w-full" : "w-1/2"} ${index === 0 ? " grid grid-cols-2 grid-rows-[1.2fr_1fr] gap-3 px-6 pb-6" : compactGallery ? "grid grid-cols-2 grid-rows-2 gap-3" : `flex flex-col items-stretch justify-center ${multiple ? "gap-2" : ""}`} ${SLIDE_TRANSITION} ${
                    isActive ? "translate-y-0" : "translate-y-full"
                  }`}
                >
                  {slide.images.map((image, imageIndex) => (
                    <img
                      key={image.src}
                      src={image.src}
                      alt={t(image.alt, image.altEn)}
                      loading={index === 0 && imageIndex === 0 ? "eager" : "lazy"}
                      className={
                        compactGallery
                          ? `min-h-0 w-full object-contain ${imageIndex === slide.images.length - 1 ? " col-span-2 mx-auto aspect-square h-full w-auto" : ""}`
                          : multiple
                            ? `min-h-0 w-full flex-1 border border-gold/40 ${imageIndex === 1 ? " object-contain" : " object-cover"} ${index === 0 ? " h-full" : ""} ${index === 0 && imageIndex === 0 ? " col-span-2" : ""}`
                            : "min-h-0 w-full flex-1 object-contain"
                      }
                    />
                  ))}
                </div>

                <div
                  className={`${index === 0 ? "absolute right-0 bottom-0 flex h-[42%] w-1/2 items-start" : "absolute inset-y-0 left-1/2 flex w-1/2 items-center"} ${SLIDE_TRANSITION} ${
                    isActive ? "translate-y-0 opacity-100 delay-200" : "-translate-y-full opacity-0 pointer-events-none"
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
  const { t } = useSiteLanguage();

  return (
    <div className="border-b border-gold/30 bg-[oklch(0.16_0.05_270)]">
      <header className="px-4 pt-10 pb-2 text-center md:pt-14">
        <h2 className="text-balance font-display text-3xl leading-tight text-primary-foreground md:text-5xl">
          {t("Conoce", "Discover")}{" "}
          <span className="italic text-gold">{t("nuestra historia", "our story")}</span>
        </h2>
      </header>
      {slides.map((slide) => {
        const multiple = slide.images.length > 1;
        const compactGallery = slide.images.length > 2;
        return (
          <Reveal key={slide.heading}>
            <section className="mx-auto grid max-w-7xl items-center px-4 py-5 sm:px-6 sm:py-8 md:grid-cols-2 md:gap-8 md:py-12">
              <div
                className={`grid h-[min(62vw,300px)] w-full overflow-hidden ${
                  compactGallery
                    ? "grid-cols-2 grid-rows-2 gap-2"
                    : multiple
                      ? "grid-cols-2 gap-2"
                      : ""
                } sm:h-[300px] md:h-[420px]`}
              >
                {slide.images.map((image, imageIndex) => (
                  <img
                    key={image.src}
                    src={image.src}
                    alt={t(image.alt, image.altEn)}
                    loading="lazy"
                    className={`size-full object-contain ${compactGallery && imageIndex === slide.images.length - 1 ? "col-span-2" : ""}`}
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
  const { t } = useSiteLanguage();

  return (
    <div>
      <p className="eyebrow text-gold">{t(slide.eyebrow, slide.eyebrowEn)}</p>
      <h3 className="mt-3 font-display text-3xl leading-tight text-primary-foreground sm:mt-4 sm:text-4xl md:text-5xl">
        {t(slide.heading, slide.headingEn)}
      </h3>
      <div className="mt-4 h-px w-16 bg-gold sm:mt-6" />
      <p className="mt-4 max-w-md text-base leading-relaxed text-primary-foreground/85 sm:mt-6 sm:text-base">
        {t(slide.text, slide.textEn)}
      </p>
    </div>
  );
}
