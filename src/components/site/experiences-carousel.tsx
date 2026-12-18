import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { media } from "@/lib/media";
import { useSiteLanguage } from "@/lib/site-language";

const experiences = [
  {
    image: media.mesaTalavera,
    title: "Restaurante",
    titleEn: "Restaurant",
    description: "Mesas vestidas con talavera poblana para desayunos, comidas y sobremesas largas.",
    descriptionEn:
      "Poblano talavera tableware sets the scene for breakfast, lunch, and long conversations.",
  },
  {
    image: media.cafeManana,
    title: "Desayuno y café",
    titleEn: "Breakfast & coffee",
    description: "Empiece el día con un buen café bajo el tragaluz del patio.",
    descriptionEn: "Start the day with good coffee beneath the patio skylight.",
  },
  {
    image: media.salonCantera,
    title: "Salones coloniales",
    titleEn: "Colonial lounges",
    description: "Chimeneas de cantera tallada y arte que cuenta la historia de la casa.",
    descriptionEn: "Carved cantera fireplaces and artwork tell the story of this historic home.",
  },
  {
    image: media.patioEvento,
    title: "Eventos",
    titleEn: "Events",
    description: "Cumpleaños, comuniones y reuniones en un patio con columnas salomónicas.",
    descriptionEn:
      "Birthdays, celebrations, and gatherings in a courtyard framed by Solomonic columns.",
  },
];

export function ExperiencesCarousel() {
  const { t } = useSiteLanguage();
  const carouselRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const updateScrollControls = () => {
    const carousel = carouselRef.current;
    if (!carousel) return;

    setCanScrollLeft(carousel.scrollLeft > 1);
    setCanScrollRight(carousel.scrollLeft < carousel.scrollWidth - carousel.clientWidth - 1);
  };

  const scroll = (direction: -1 | 1) => {
    const carousel = carouselRef.current;
    const card = carousel?.querySelector<HTMLElement>("[data-experience-card]");
    if (!carousel || !card) return;

    const gap = Number.parseFloat(window.getComputedStyle(carousel).columnGap) || 0;
    carousel.scrollBy({ left: direction * (card.offsetWidth + gap), behavior: "smooth" });
  };

  return (
    <section
      id="experiencias"
      className="mx-auto max-w-7xl overflow-hidden px-4 py-20 sm:px-6 md:py-28"
    >
      <div className="mb-10 text-center sm:mb-12">
        <p className="eyebrow text-terracotta">{t("Experiencias", "Experiences")}</p>
        <h2 className="mx-auto mt-3 max-w-3xl text-balance font-display text-4xl leading-tight text-navy sm:text-5xl md:text-6xl">
          {t("Sabores, patios y celebraciones", "Flavours, courtyards & celebrations")}
        </h2>
      </div>

      <div
        ref={carouselRef}
        role="region"
        aria-label={t("Experiencias del hotel", "Hotel experiences")}
        aria-roledescription={t("carrusel", "carousel")}
        tabIndex={0}
        onScroll={updateScrollControls}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:gap-6"
      >
        {experiences.map((experience, index) => {
          const title = t(experience.title, experience.titleEn);
          return (
            <article
              key={experience.title} id={experience.title.toLowerCase()}
              data-experience-card
              aria-label={`${title}, ${index + 1} ${t("de", "of")} ${experiences.length}`}
              aria-roledescription={t("diapositiva", "slide")}
              className="group relative h-[22rem] scroll-mt-28 w-[min(78vw,22rem)] shrink-0 snap-start overflow-hidden rounded-2xl bg-navy sm:h-[25rem] md:h-[28rem]"
            >
              <img
                src={experience.image}
                alt={title}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-linear-to-t from-navy/90 via-navy/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5 text-primary-foreground sm:p-7">
                <h3 className="font-display text-2xl leading-tight sm:text-3xl">{title}</h3>
                <p className="mt-2 max-w-sm text-sm leading-relaxed text-primary-foreground/85 sm:text-base">
                  {t(experience.description, experience.descriptionEn)}
                </p>
              </div>
            </article>
          );
        })}
      </div>

      <div className="mt-6 flex justify-center gap-3">
        <button
          type="button"
          onClick={() => scroll(-1)}
          disabled={!canScrollLeft}
          aria-label={t("Ver experiencia anterior", "View previous experience")}
          className="flex size-10 items-center justify-center rounded-full border border-navy/20 text-navy transition-colors hover:bg-navy/5 disabled:cursor-not-allowed disabled:opacity-35"
        >
          <ChevronLeft className="size-5" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => scroll(1)}
          disabled={!canScrollRight}
          aria-label={t("Ver siguiente experiencia", "View next experience")}
          className="flex size-10 items-center justify-center rounded-full border border-navy/20 text-navy transition-colors hover:bg-navy/5 disabled:cursor-not-allowed disabled:opacity-35"
        >
          <ChevronRight className="size-5" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
