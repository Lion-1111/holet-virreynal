import { media } from "@/lib/media";

export function HeroCarousel() {
  return (
    <section
      aria-label="Presentación del Hotel & Suites Virreynal"
      className="relative h-[clamp(240px,36svh,360px)] overflow-hidden bg-navy md:h-[min(70vh,680px)]"
    >
      <video
        src="/hotel-virreynal-fachada-restaurante-sin-castillo-celular.mp4"
        poster={media.galeria14}
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        aria-hidden="true"
        className="hero-reel-video absolute inset-0 size-full object-cover object-center"
      />
      <div className="absolute inset-0 bg-linear-to-t from-navy/25 via-navy/5 to-transparent" />

      <div className="absolute inset-x-0 bottom-0 mx-auto max-w-7xl px-5 pb-6 pr-16 text-primary-foreground sm:px-8 sm:pb-10 sm:pr-20 md:px-12 md:pb-14">
        <div className="max-w-2xl">
          <p className="eyebrow text-[0.62rem] tracking-[0.14em] text-gold sm:text-xs">
            Teziutlán · Puebla · México
          </p>
          <h1 className="hero-shadow mt-2 text-[1.7rem] leading-[1.04] sm:text-5xl md:text-6xl">
            Siempre comprometidos con la calidad en el servicio
          </h1>
          <p className="mt-3 hidden max-w-xl text-sm leading-relaxed text-primary-foreground/90 md:block">
            En el Hotel Virreynal de Teziutlán le ofrecemos la estancia placentera que requiere su
            viaje de negocios, familiar o descanso.
          </p>
        </div>
      </div>
    </section>
  );
}
