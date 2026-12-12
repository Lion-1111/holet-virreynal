import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowUpRight, Globe, MapPin, Menu, Phone, X } from "lucide-react";
import { hotel } from "@/lib/hotel";
import { useSiteLanguage } from "@/lib/site-language";

const navItems = [
  { to: "/", es: "Inicio", en: "Home" },
  { to: "/habitaciones", es: "Habitaciones", en: "Rooms" },
  { to: "/galeria", es: "Galería", en: "Gallery" },
  { to: "/contacto", es: "Contacto", en: "Contact" },
] as const;

export function Header() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const isHome = pathname === "/";
  const { language, setLanguage } = useSiteLanguage();
  const isEnglish = language === "en";
  const nav = navItems.map((item) => ({
    to: item.to,
    label: isEnglish ? item.en : item.es,
  }));
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={
        isHome
          ? "relative z-50 border-b border-navy/10 bg-white text-navy"
          : `fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
              scrolled || open
                ? "bg-navy/95 shadow-lg backdrop-blur"
                : "bg-linear-to-b from-navy/70 to-transparent"
            }`
      }
    >
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 ${
          isHome ? "h-[4.25rem]" : "h-14 sm:h-16"
        }`}
      >
        <Link to="/" className={`leading-none ${isHome ? "text-navy" : "text-primary-foreground"}`}>
          <span className="block font-display text-2xl italic sm:text-[1.75rem]">Virreynal</span>
          <span
            className={`eyebrow mt-1 block text-[0.42rem] sm:text-[0.5rem] ${
              isHome ? "text-terracotta" : "text-gold"
            }`}
          >
            HOTEL & SUITES
          </span>
        </Link>

        <div className="flex items-center gap-2 sm:gap-4">
          <div
            className="flex items-center gap-1 text-xs"
            role="group"
            aria-label={isEnglish ? "Choose language" : "Elegir idioma"}
          >
            <Globe
              className={`mr-1 size-4 ${isHome ? "text-navy/80" : "text-primary-foreground/80"}`}
              aria-hidden="true"
            />
            <button
              type="button"
              onClick={() => setLanguage("es")}
              aria-pressed={!isEnglish}
              className={`flex min-h-10 min-w-9 items-center justify-center px-1.5 font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${
                !isEnglish
                  ? isHome
                    ? "text-terracotta"
                    : "text-gold"
                  : isHome
                    ? "text-navy/65 hover:text-navy"
                    : "text-primary-foreground/70 hover:text-primary-foreground"
              }`}
            >
              ES
            </button>
            <span
              className={`h-3 w-px ${isHome ? "bg-navy/25" : "bg-primary-foreground/30"}`}
              aria-hidden="true"
            />
            <button
              type="button"
              onClick={() => setLanguage("en")}
              aria-pressed={isEnglish}
              className={`flex min-h-10 min-w-9 items-center justify-center px-1.5 font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${
                isEnglish
                  ? isHome
                    ? "text-terracotta"
                    : "text-gold"
                  : isHome
                    ? "text-navy/65 hover:text-navy"
                    : "text-primary-foreground/70 hover:text-primary-foreground"
              }`}
            >
              EN
            </button>
          </div>
          <span className="hidden text-right text-[0.65rem] leading-relaxed text-muted-foreground md:block">
            {isEnglish ? "Heritage and comfort" : "Tradición y descanso"}
            <br />
            {isEnglish ? "in the historic center" : "en el centro histórico"}
          </span>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={open}
            className={`flex size-11 items-center justify-center transition-colors duration-300 ${
              isHome
                ? "border border-navy/20 text-navy hover:border-terracotta hover:text-terracotta"
                : "border border-primary-foreground/25 text-primary-foreground hover:border-gold hover:text-gold"
            }`}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      <div
        className={`overflow-hidden transition-[max-height,opacity] duration-300 ease-out ${
          open ? "max-h-[85vh] opacity-100" : "max-h-0 opacity-0"
        } ${isHome ? "bg-navy" : ""}`}
      >
        <nav className="mx-auto max-w-7xl px-4 pb-8 sm:px-6 sm:pb-10">
          <ul className="border-t border-primary-foreground/15">
            {nav.map((n, i) => (
              <li key={n.to}>
                <Link
                  to={n.to}
                  activeOptions={{ exact: true }}
                  tabIndex={open ? 0 : -1}
                  style={{ transitionDelay: open ? `${60 + i * 50}ms` : "0ms" }}
                  className={`group flex items-center justify-between border-b border-primary-foreground/10 py-4 transition-all duration-300 data-[status=active]:text-gold ${
                    open ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
                  }`}
                >
                  <span className="font-display text-3xl text-primary-foreground group-hover:text-gold sm:text-4xl">
                    {n.label}
                  </span>
                  <ArrowUpRight className="size-5 shrink-0 text-gold opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-col gap-2 text-sm text-primary-foreground/75">
              <a href={hotel.phoneHref} className="flex items-center gap-2 hover:text-gold">
                <Phone className="size-4 text-gold" />
                {hotel.phone}
              </a>
              <a
                href={hotel.maps}
                aria-label={isEnglish ? "Directions" : "Cómo llegar"}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 hover:text-gold"
              >
                <MapPin className="size-4 text-gold" />
                {hotel.address}
              </a>
            </div>
            <a
              href={hotel.phoneHref}
              className="eyebrow bg-gold px-7 py-3.5 text-center text-navy transition-colors duration-300 hover:bg-primary-foreground"
            >
              {isEnglish ? "Reserve your stay" : "Reservar ahora"}
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
