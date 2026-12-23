import { useEffect, useState, useSyncExternalStore } from "react";
import { media } from "@/lib/media";
import { useSiteLanguage } from "@/lib/site-language";

const HERO_VIDEO_SRC = "/hotel-virreynal-fachada-restaurante-celular-optimizado.mp4";
const HERO_VIDEO_POSTER = "/images/hero-video-poster.jpg";
// Mismo corte que el breakpoint `md` de Tailwind que ya separa celular y escritorio en la portada.
const DESKTOP_MEDIA_QUERY = "(min-width: 768px)";
const PHOTO_INTERVAL_MS = 5000;

const heroPhotos = [
  { src: "/images/hero/browser-download-20261223T183512.287669183Z-5-unnamed.png", alt: "Habitación del Hotel Suites Virreynal" },
  { src: "/images/hero/browser-download-20261223T183314.149380203Z-1-unnamed.jpg", alt: "Patio del Hotel Suites Virreynal" },
  { src: "/images/hero/image-d4a40f4f.png", alt: "Restaurante del Hotel Suites Virreynal" },
  { src: "/images/hero/image-46efbe66.png", alt: "Salón del Hotel Suites Virreynal" },
] as const;

// "pending" es el estado del HTML del servidor y de la hidratación: muestra el póster en
// celular y las fotos en escritorio sin montar el video, así no se descarga en computadora.
type HeroViewport = "pending" | "mobile" | "desktop";

function subscribeToViewport(onChange: () => void) {
  const query = window.matchMedia(DESKTOP_MEDIA_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function getViewportSnapshot(): HeroViewport {
  return window.matchMedia(DESKTOP_MEDIA_QUERY).matches ? "desktop" : "mobile";
}

function getServerViewportSnapshot(): HeroViewport {
  return "pending";
}

function HeroPhotoReel() {
  const prefersReducedMotion = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const [activeIndex, setActiveIndex] = useState(0);
  const go = (d: number) => setActiveIndex((i) => (i + d + heroPhotos.length) % heroPhotos.length);
  useEffect(() => {
    if (prefersReducedMotion) return;
    const id = window.setInterval(() => setActiveIndex((i) => (i + 1) % heroPhotos.length), PHOTO_INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [prefersReducedMotion]);
  return (
    <div className="absolute inset-0 hidden overflow-hidden md:block">
      <div className="flex h-full transition-transform duration-[900ms] ease-in-out" style={{ transform: `translateX(-${activeIndex * 100}%)` }}>
        {heroPhotos.map((photo, index) => (
          index === 0 ? (<div key={photo.src} className="relative h-full w-full shrink-0 overflow-hidden bg-navy"><img src={photo.src} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full scale-110 object-cover opacity-60 blur-2xl" /><img src={photo.src} alt={photo.alt} className="relative h-full w-full object-contain" loading="eager" fetchPriority="high" /></div>) : (<img key={photo.src} src={photo.src} alt={photo.alt} className="h-full w-full shrink-0 object-cover" loading="lazy" />)
        ))}
      </div>
      <button type="button" aria-label="Foto anterior" onClick={() => go(-1)} className="absolute left-5 top-1/2 z-20 flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/35 text-white backdrop-blur transition hover:bg-black/60"><span aria-hidden="true" className="text-3xl leading-none">‹</span></button>
      <button type="button" aria-label="Foto siguiente" onClick={() => go(1)} className="absolute right-5 top-1/2 z-20 flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/35 text-white backdrop-blur transition hover:bg-black/60"><span aria-hidden="true" className="text-3xl leading-none">›</span></button>
      <div className="absolute bottom-24 left-1/2 z-20 flex -translate-x-1/2 gap-2">
        {heroPhotos.map((photo, index) => (
          <button key={photo.src} type="button" aria-label={`Ir a la foto ${index + 1}`} onClick={() => setActiveIndex(index)} className={index === activeIndex ? "h-2.5 w-8 rounded-full bg-gold transition-all" : "size-2.5 rounded-full bg-white/60 transition-all hover:bg-white"} />
        ))}
      </div>
    </div>
  );
}

export function HeroCarousel() {
  const { t } = useSiteLanguage();
  const viewport = useSyncExternalStore(
    subscribeToViewport,
    getViewportSnapshot,
    getServerViewportSnapshot,
  );
  const showVideo = viewport !== "desktop";
  const showPhotoReel = viewport !== "mobile";

  return (
    <section
      aria-label={t(
        "Presentación del Hotel Suites Virreynal",
        "Hotel Suites Virreynal introduction",
      )}
      data-hero-video
      className="relative aspect-[9/11] overflow-hidden bg-navy md:aspect-auto md:h-[min(70vh,680px)]"
    >
      {showVideo && (
        <video
          key="hero-video"
          {...(viewport === "mobile" ? { src: HERO_VIDEO_SRC } : {})}
          poster={HERO_VIDEO_POSTER}
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          aria-hidden="true"
          className="hero-reel-video absolute inset-0 size-full object-cover object-center md:hidden"
        />
      )}
      {showPhotoReel && (
        <div key="hero-photos" className="absolute inset-0 hidden md:block">
          <HeroPhotoReel />
        </div>
      )}
      <style>{`@keyframes fadeInDown{from{opacity:0;transform:translateY(-28px)}to{opacity:1;transform:translateY(0)}}.hero-fade-down{animation:fadeInDown .9s ease both}`}</style>
      <div className="absolute inset-0 bg-linear-to-t from-navy/25 via-navy/5 to-transparent" />

      <div className="absolute inset-x-0 bottom-0 mx-auto max-w-7xl px-5 pb-14 pr-16 text-primary-foreground sm:px-8 sm:pb-16 sm:pr-20 md:px-12 md:pb-40">
        <div className="hero-fade-down max-w-2xl">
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
