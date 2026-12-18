import { media } from "@/lib/media";
import { useSiteLanguage } from "@/lib/site-language";

export function HeroCarousel() {
  const { t } = useSiteLanguage();
  return (
    <section
      aria-label={t(
        "Presentación del Hotel Suites Virreynal",
        "Hotel Suites Virreynal introduction",
      )}
      data-hero-video
      className="relative aspect-[9/11] overflow-hidden bg-navy md:aspect-auto md:h-[min(70vh,680px)]"
    >
      <video
        src="/hotel-virreynal-fachada-restaurante-celular-optimizado.mp4"
        poster="/images/hero-video-poster.jpg"
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        aria-hidden="true"
        className="hero-reel-video absolute inset-0 size-full object-cover object-center"
      />
      <div className="absolute inset-0 bg-linear-to-t from-navy/25 via-navy/5 to-transparent" />

      <div className="absolute inset-x-0 bottom-0 mx-auto max-w-7xl px-5 pb-14 pr-16 text-primary-foreground sm:px-8 sm:pb-16 sm:pr-20 md:px-12 md:pb-40">
        <div className="max-w-2xl">
          <p className="eyebrow text-[0.62rem] tracking-[0.14em] text-gold sm:text-xs">
            {t("Teziutlán · Puebla · México", "Teziutlán · Puebla · Mexico")}
          </p>
          <h1 className="hero-shadow mt-2 text-[1.7rem] leading-[1.04] sm:text-5xl md:text-6xl">
            {t(
              "Siempre comprometidos con la calidad en el servicio",
              "Always committed to quality service",
            )}
          </h1>
          <p className="mt-3 hidden max-w-xl text-sm leading-relaxed text-primary-foreground/90 md:block">
            {t(
              "En el Hotel Suites Virreynal de Teziutlán le ofrecemos la estancia placentera que requiere su viaje de negocios, familiar o descanso.",
              "At Hotel Suites Virreynal in Teziutlán, enjoy a pleasant stay for business, family travel, or a well-earned rest.",
            )}
          </p>
        </div>
      </div>
    </section>
  );
}
