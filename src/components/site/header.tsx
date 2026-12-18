import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronDown, Facebook, Globe, Instagram, MapPin, Menu, Phone, X } from "lucide-react";
import { hotel } from "@/lib/hotel";
import { useSiteLanguage } from "@/lib/site-language";

const navItems = [
  { to: "/", es: "Inicio", en: "Home" },
  { to: "/", hash: "nosotros", es: "Nosotros", en: "About us" }, { to: "/habitaciones", es: "Habitaciones", en: "Rooms" },
  { to: "/", hash: "experiencias", es: "Experiencias", en: "Experiences" }, { to: "/", hash: "restaurante", es: "Restaurante", en: "Restaurant" }, { to: "/", hash: "eventos", es: "Eventos", en: "Events" }, { to: "/", hash: "eventos", es: "Eventos", en: "Events" },
  { to: "/contacto", es: "Contactos", en: "Contact" },
] as const; const iconLinkClass = "flex size-11 items-center justify-center rounded-full border border-primary-foreground/35 text-primary-foreground transition-colors hover:border-gold hover:text-gold";

export function Header() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const isHome = pathname === "/";
  const { language, setLanguage, t } = useSiteLanguage();
  const isEnglish = language === "en";
  const nav = navItems.map((item) => ({
    to: item.to, hash: "hash" in item ? item.hash : undefined,
    label: isEnglish ? item.en : item.es,
  }));
  const [open, setOpen] = useState(false);
  const [languageOpen, setLanguageOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const languageMenuRef = useRef<HTMLDivElement>(null);
  const languageTriggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const on = () => {
      setScrolled(window.scrollY > 40);
      const hero = document.querySelector<HTMLElement>("[data-hero-video]");
      setPastHero(Boolean(hero && hero.getBoundingClientRect().bottom <= 0));
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, [pathname]);

  useEffect(() => {
    setOpen(false);
    setLanguageOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!languageOpen) return;

    const closeOnOutsidePointer = (event: PointerEvent) => {
      if (!languageMenuRef.current?.contains(event.target as Node)) {
        setLanguageOpen(false);
      }
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setLanguageOpen(false);
        languageTriggerRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", closeOnOutsidePointer);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutsidePointer);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [languageOpen]);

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
          ? `sticky top-0 z-50 border-b border-navy/10 bg-white text-navy transition-shadow duration-300 ${scrolled ? "shadow-md" : ""
          }`
          : `fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${scrolled || open
            ? "bg-[#0e3b2c]/95 shadow-lg backdrop-blur"
            : "bg-linear-to-b from-navy/70 to-transparent"
          }`
      }
    >
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 ${isHome ? "h-[4.25rem]" : "h-14 sm:h-16"
          }`}
      >
        <Link to="/" className={`leading-none ${isHome ? "text-navy" : "text-primary-foreground"}`}>
          <span className="block font-display text-2xl italic sm:text-[1.75rem]">Virreynal</span>
          <span
            className={`eyebrow mt-1 block text-[0.42rem] sm:text-[0.5rem] ${isHome ? "text-terracotta" : "text-gold"
              }`}
          >
            HOTEL SUITES
          </span>
        </Link>

        <div className="flex items-center gap-1 sm:gap-4">
          <div className="relative" ref={languageMenuRef}>
            <button
              ref={languageTriggerRef}
              type="button"
              onClick={() => setLanguageOpen((current) => !current)}
              aria-label={isEnglish ? "Choose language" : "Elegir idioma"}
              aria-expanded={languageOpen}
              aria-controls={languageOpen ? "language-menu" : undefined}
              className={`inline-flex min-h-11 items-center gap-1.5 px-2 text-xs font-semibold tracking-wide transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${isHome
                  ? "text-navy hover:text-terracotta"
                  : "text-primary-foreground hover:text-gold"
                }`}
            >
              <Globe className="size-4" aria-hidden="true" />
              <span>{isEnglish ? "EN" : "ES"}</span>
              <ChevronDown
                className={`size-3.5 transition-transform duration-200 ${languageOpen ? "rotate-180" : ""}`}
                aria-hidden="true"
              />
            </button>
            {languageOpen && (
              <div
                id="language-menu"
                role="group"
                aria-label={isEnglish ? "Choose language" : "Elegir idioma"}
                className="absolute right-0 top-full z-[60] mt-3 w-44 overflow-hidden border-t-2 border-terracotta bg-background py-2 text-navy shadow-xl"
              >
                <button
                  type="button"
                  onClick={() => {
                    setLanguage("es");
                    setLanguageOpen(false);
                    languageTriggerRef.current?.focus();
                  }}
                  aria-pressed={!isEnglish}
                  className="flex min-h-10 w-full items-center gap-3 px-5 text-left text-sm font-semibold uppercase tracking-[0.12em] transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-navy"
                >
                  <span
                    className={`size-2 shrink-0 rounded-full ${!isEnglish ? "bg-gold" : "bg-transparent"}`}
                    aria-hidden="true"
                  />
                  Español
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setLanguage("en");
                    setLanguageOpen(false);
                    languageTriggerRef.current?.focus();
                  }}
                  aria-pressed={isEnglish}
                  className="flex min-h-10 w-full items-center gap-3 px-5 text-left text-sm font-semibold uppercase tracking-[0.12em] transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-navy"
                >
                  <span
                    className={`size-2 shrink-0 rounded-full ${isEnglish ? "bg-gold" : "bg-transparent"}`}
                    aria-hidden="true"
                  />
                  English
                </button>
              </div>
            )}
          </div>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={t(open ? "Cerrar menú" : "Abrir menú", open ? "Close menu" : "Open menu")}
            aria-expanded={open}
            className={`flex size-11 items-center justify-center transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${isHome ? "text-navy hover:text-terracotta" : "text-primary-foreground hover:text-gold"
              }`}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      <div
        className={`overflow-hidden transition-[max-height,opacity] duration-300 ease-out ${open ? "max-h-[85vh] opacity-100" : "max-h-0 opacity-0"
          } bg-[#0e3b2c]`}
      >
        <nav className="mx-auto max-w-7xl px-4 pb-8 sm:px-6 sm:pb-10">
          <p className="pb-3 font-display text-3xl text-primary-foreground">{language === "es" ? "Menú" : "Menu"}</p><ul className="border-t border-primary-foreground/15">
            {nav.map((n, i) => (
              <li key={n.label}>
                <Link
                  to={n.to} hash={n.hash}
                  activeOptions={{ exact: true }}
                  tabIndex={open ? 0 : -1}
                  style={{ transitionDelay: open ? `${60 + i * 50}ms` : "0ms" }}
                  className={`group flex items-center justify-between border-b border-primary-foreground/10 py-4 transition-all duration-300 data-[status=active]:text-gold ${open ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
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
            <div className="flex items-center gap-3">
              <a href={hotel.facebook} aria-label="Facebook" target="_blank" rel="noreferrer" className="flex size-11 items-center justify-center rounded-full border border-primary-foreground/35 text-primary-foreground transition-colors hover:border-gold hover:text-gold"><Facebook className="size-5" /></a><a href={hotel.instagram} aria-label="Instagram" target="_blank" rel="noreferrer" className="flex size-11 items-center justify-center rounded-full border border-primary-foreground/35 text-primary-foreground transition-colors hover:border-gold hover:text-gold"><Instagram className="size-5" /></a><a href={hotel.phoneHref} className="flex size-11 items-center justify-center rounded-full border border-primary-foreground/35 text-primary-foreground transition-colors hover:border-gold hover:text-gold">
                <Facebook className="size-5" />
                {""}
              </a>
              <a
                href={hotel.instagram} aria-label="Instagram" target="_blank" rel="noreferrer" className={iconLinkClass}><Instagram className="size-5" /></a><a href={hotel.maps}
                  aria-label={isEnglish ? "Directions" : "Cómo llegar"}
                  target="_blank"
                  rel="noreferrer"
                  className="flex size-11 items-center justify-center rounded-full border border-primary-foreground/35 text-primary-foreground transition-colors hover:border-gold hover:text-gold"
                >
                <MapPin className="size-5" /></a><a href={hotel.phoneHref} aria-label="Llamar" className={iconLinkClass}><Phone className="size-5" />
                {""}
              </a>
            </div>
            <a
              href={hotel.reservationWhatsAppHref} target="_blank" rel="noreferrer"
              className="bg-gold font-display text-lg px-7 py-3.5 text-center text-navy transition-colors duration-300 hover:bg-primary-foreground"
            >
              {isEnglish ? "Book my stay" : "Reservar mi estancia"}
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
