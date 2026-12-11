import { type CSSProperties } from "react";
import { media } from "@/lib/media";

const HERO = {
  src: media.fachada,
  alt: "Entrada y fachada colonial del Hotel & Suites Virreynal en el centro de Teziutlán",
  eyebrow: "Teziutlán · Puebla · México",
  description:
    "En el Hotel Virreynal de Teziutlán le ofrecemos la estancia placentera que requiere su viaje de negocios, familiar o descanso.",
};

function heroDelay(delay: number) {
  return { "--hero-delay": `${delay}ms` } as CSSProperties;
}

export function HeroCarousel() {
  return (
    <section
      aria-label="Presentación del Hotel & Suites Virreynal"
      className="relative flex min-h-[min(640px,76svh)] flex-col justify-end overflow-hidden md:min-h-[min(820px,90vh)]"
    >
      <div className="absolute inset-0 overflow-hidden bg-navy" aria-hidden="true">
        <img
          src={HERO.src}
          alt={HERO.alt}
          fetchPriority="high"
          loading="eager"
          data-active="true"
          className="hero-reel-img absolute inset-0 size-full object-cover object-[center_35%]"
        />
      </div>

      <div className="hero-scrim absolute inset-0" />

      <div className="relative mx-auto flex w-full max-w-7xl flex-1 items-end px-5 pb-28 pt-24 text-primary-foreground sm:px-6 md:pb-40 md:pt-32">
        <div className="min-w-0">
          <p className="hero-shadow hero-caption-enter eyebrow text-gold">{HERO.eyebrow}</p>

          <h1
            className="hero-shadow hero-enter mt-5 max-w-4xl text-[2.5rem] leading-[0.98] break-words sm:mt-6 sm:text-6xl md:text-5xl lg:text-6xl xl:text-7xl"
            style={heroDelay(320)}
          >
            Siempre comprometidos <em className="text-gold">con la calidad</em> en el servicio
          </h1>

          <div className="mt-5 flex min-h-[4rem] max-w-xl items-start sm:min-h-[3.5rem]">
            <p className="hero-shadow hero-caption-enter text-base font-light leading-relaxed text-primary-foreground">
              {HERO.description}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
