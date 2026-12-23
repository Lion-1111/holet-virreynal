import { useEffect, useState, useSyncExternalStore } from "react";
import { useSiteLanguage } from "@/lib/site-language";

const HERO_VIDEO_SRC = "/hotel-virreynal-fachada-restaurante-celular-optimizado.mp4";
const HERO_VIDEO_POSTER = "/images/hero-video-poster.jpg";
// Mismo corte que el breakpoint `md` de Tailwind que ya separa celular y escritorio en la portada.
const DESKTOP_MEDIA_QUERY = "(min-width: 768px)";
// Slider tipo Hoteles Único: cada foto cambia cada 5s y desliza en horizontal en 0.9s.
const PHOTO_INTERVAL_MS = 5000;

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

export function HeroCarousel() {
  const { language, t } = useSiteLanguage();
  const viewport = useSyncExternalStore(
    subscribeToViewport,
    getViewportSnapshot,
    getServerViewportSnapshot,
  );
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (viewport !== "desktop" || isPaused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const interval = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % heroPhotos.length);
    }, PHOTO_INTERVAL_MS);
    return () => window.clearInterval(interval);
  }, [viewport, isPaused, activeIndex]);

  const goToPhoto = (index: number) =>
    setActiveIndex((index + heroPhotos.length) % heroPhotos.length);

  return (
    <section
      className="relative min-h-[92svh] overflow-hidden bg-[#071a33] text-white md:min-h-[100svh]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="absolute inset-0">
        {viewport !== "mobile" && (
          <div className="hero-reel hidden h-full overflow-hidden md:block">
            <div
              className="flex h-full transition-transform duration-[900ms] ease-in-out"
              style={{ transform: `translateX(-${activeIndex * 100}%)` }}
            >
              {heroPhotos.map((photo, index) => (
                <img
                  key={photo.src}
                  src={photo.src}
                  alt={photo.alt}
                  aria-hidden={index !== activeIndex}
                  className="hero-reel-photo h-full w-full shrink-0 object-cover"
                  loading={index === 0 ? "eager" : "lazy"}
                />
              ))}
            </div>
          </div>
        )}
        {viewport === "pending" && (
          <img
            src={HERO_VIDEO_POSTER}
            alt=""
            aria-hidden="true"
            className="h-full w-full object-cover md:hidden"
          />
        )}
        {viewport === "mobile" && (
          <video
            className="h-full w-full object-cover"
            src={HERO_VIDEO_SRC}
            poster={HERO_VIDEO_POSTER}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-label="Video de la fachada y el restaurante del Hotel Suites Virreynal"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-[#071a33]/55 via-[#071a33]/25 to-transparent md:from-[#071a33]/45 md:via-[#071a33]/20" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#071a33]/70 to-transparent" />
      </div>
      <div className="relative z-10 mx-auto flex min-h-[92svh] w-full max-w-7xl flex-col justify-end px-5 pb-36 pt-32 sm:px-8 md:min-h-[100svh] md:items-center md:justify-center md:px-10 md:pb-28 md:pt-32 md:text-center">
        <div key={activeIndex} className="max-w-3xl md:mx-auto">
          <p className="hero-fade-down mb-5 text-xs font-semibold uppercase tracking-[0.32em] text-[#d7b56d] sm:text-sm">
            Teziutlán · Puebla · México
          </p>
          <h1
            className="hero-fade-down font-display text-5xl font-semibold leading-[0.95] tracking-tight text-white drop-shadow-lg sm:text-7xl lg:text-8xl"
            style={{ animationDelay: "0.15s" }}
          >
            {t.heroTitle}
          </h1>
          <p
            className="hero-fade-down mt-6 max-w-2xl text-base leading-7 text-white/90 sm:text-lg md:mx-auto"
            style={{ animationDelay: "0.3s" }}
          >
            {t.heroSubtitle}
          </p>
          <div
            className="hero-fade-up mt-8 hidden items-center justify-center gap-4 md:flex"
            style={{ animationDelay: "0.45s" }}
          >
            <a
              href="#reserva"
              className="rounded-full bg-[#c9a24b] px-7 py-3 text-sm font-semibold uppercase tracking-wider text-[#071a33] transition hover:bg-[#d7b56d]"
            >
              {language === "en" ? "Book now" : "Reservar"}
            </a>
            <a
              href="/habitaciones"
              className="rounded-full border border-white/70 px-7 py-3 text-sm font-semibold uppercase tracking-wider text-white transition hover:bg-white/10"
            >
              {language === "en" ? "View rooms" : "Ver habitaciones"}
            </a>
          </div>
        </div>
      </div>
      {viewport === "desktop" && (
        <>
          <button
            type="button"
            onClick={() => goToPhoto(activeIndex - 1)}
            aria-label={language === "en" ? "Previous photo" : "Foto anterior"}
            className="absolute left-5 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/40 bg-[#071a33]/35 text-2xl leading-none text-white backdrop-blur transition hover:bg-[#071a33]/60 md:flex"
          >
            ‹
          </button>
          <button
            type="button"
            onClick={() => goToPhoto(activeIndex + 1)}
            aria-label={language === "en" ? "Next photo" : "Foto siguiente"}
            className="absolute right-5 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/40 bg-[#071a33]/35 text-2xl leading-none text-white backdrop-blur transition hover:bg-[#071a33]/60 md:flex"
          >
            ›
          </button>
          <div className="absolute bottom-24 left-1/2 z-20 hidden -translate-x-1/2 items-center gap-2.5 md:flex">
            {heroPhotos.map((photo, index) => (
              <button
                key={photo.src}
                type="button"
                onClick={() => goToPhoto(index)}
                aria-label={`${language === "en" ? "Go to photo" : "Ir a la foto"} ${index + 1}`}
                aria-current={index === activeIndex}
                className={`h-2.5 rounded-full transition-all duration-500 ${
                  index === activeIndex
                    ? "w-8 bg-[#d7b56d]"
                    : "w-2.5 bg-white/50 hover:bg-white/80"
                }`}
              />
            ))}
          </div>
        </>
      )}
    </section>
  );
}
