import { useEffect, useState, useSyncExternalStore } from "react";
import { useSiteLanguage } from "@/lib/site-language";

const HERO_VIDEO_SRC = "/hotel-virreynal-fachada-restaurante-celular-optimizado.mp4";
const HERO_VIDEO_POSTER = "/images/hero-video-poster.jpg";
// Mismo corte que el breakpoint `md` de Tailwind que ya separa celular y escritorio en la portada.
const DESKTOP_MEDIA_QUERY = "(min-width: 768px)";
const PHOTO_INTERVAL_MS = 6000;

const heroPhotos = [
  {
    src: "/images/hero-restaurante.png",
    alt: "Restaurante del Hotel Suites Virreynal con mesas vestidas y barra de madera",
  },
  {
    src: "/images/hero-salon.png",
    alt: "Salón del Hotel Suites Virreynal con sillones, mesa de centro y columnas de cantera",
  },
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
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % heroPhotos.length);
    }, PHOTO_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="absolute inset-0">
      {heroPhotos.map((photo, index) => (
        <img
          key={photo.src}
          src={photo.src}
          alt={photo.alt}
          loading={index === 0 ? "eager" : "lazy"}
          fetchPriority={index === 0 ? "high" : "low"}
          decoding="async"
          data-active={index === activeIndex}
          className="hero-reel-photo absolute inset-0 size-full object-cover object-center"
        />
      ))}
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
