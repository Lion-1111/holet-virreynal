import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, BedDouble, CalendarDays, ChevronDown, Facebook, Globe, Home, Instagram, Mail, MapPin, Menu, Phone, Sparkles, Users, UtensilsCrossed, X } from "lucide-react";
import { hotel } from "@/lib/hotel";
import { useSiteLanguage } from "@/lib/site-language";

const navItems = [
  { to: "/", icon: Home, es: "Inicio", en: "Home" },
  { to: "/nosotros", icon: Users, es: "Nosotros", en: "About us" }, { to: "/habitaciones", icon: BedDouble, es: "Habitaciones", en: "Rooms" },
  { to: "/experiencias", icon: Sparkles, es: "Experiencias", en: "Experiences" }, { to: "/restaurante", icon: UtensilsCrossed, es: "Restaurante", en: "Restaurant" }, { to: "/eventos", icon: CalendarDays, es: "Eventos", en: "Events" },
  { to: "/contacto", icon: Mail, es: "Contactos", en: "Contact" },
] as const; const iconLinkClass = "flex size-9 items-center justify-center rounded-full border sm:size-11 border-primary-foreground/35 text-primary-foreground transition-colors hover:border-gold hover:text-gold";

export function Header() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const isHome = pathname === "/";
  const { language, setLanguage, t } = useSiteLanguage();
  const isEnglish = language === "en";
  const nav = navItems.map((item) => ({
    to: item.to, hash: "hash" in item ? item.hash : undefined,
    icon: item.icon, label: isEnglish ? item.en : item.es,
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

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1280px)");
    const closeOnDesktop = () => {
      if (desktop.matches) setOpen(false);
    };
    closeOnDesktop();
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  return (
    <header
      className={`${isHome ? "sticky" : "fixed inset-x-0"} top-0 z-50 h-16 border-b border-primary-foreground/10 bg-navy text-primary-foreground transition-shadow duration-300 sm:h-[4.5rem] ${scrolled ? "shadow-lg" : ""}`}
    >
      <div className="relative mx-auto flex h-full max-w-7xl items-center justify-between gap-3 px-4 sm:gap-6 sm:px-6">
        <Link to="/" className="block shrink-0 leading-none">
          <img
            src="/images/logo-virreynal-hotel-suites.png"
            alt="Hotel Suites Virreynal"
            width={2752}
            height={726}
            className="block h-9 w-auto object-contain sm:h-11"
          />
        </Link>

        <nav
          aria-label={t("Navegación principal", "Main navigation")}
          className="absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 items-center gap-5 xl:flex 2xl:gap-7"
        >
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              hash={n.hash}
              activeOptions={{ exact: true }}
              className="whitespace-nowrap text-[0.78rem] font-semibold uppercase tracking-[0.08em] text-primary-foreground transition-colors hover:text-gold data-[status=active]:text-gold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2 sm:gap-4">
          <div className="relative" ref={languageMenuRef}>
            <button
              ref={languageTriggerRef}
              type="button"
              onClick={() => setLanguageOpen((current) => !current)}
              aria-label={isEnglish ? "Choose language" : "Elegir idioma"}
              aria-expanded={languageOpen}
              aria-controls={languageOpen ? "language-menu" : undefined}
              className="inline-flex min-h-11 items-center gap-1.5 px-2 text-xs font-semibold tracking-wide text-primary-foreground transition-colors hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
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
            className="flex size-11 items-center justify-center text-primary-foreground transition-colors duration-300 hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold xl:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      <button type="button" aria-hidden="true" tabIndex={-1} onClick={() => setOpen(false)} className={open ? "fixed left-0 top-0 z-40 h-dvh w-screen cursor-default bg-navy/60 opacity-100 transition-opacity duration-300" : "pointer-events-none fixed left-0 top-0 z-40 h-dvh w-screen cursor-default bg-navy/60 opacity-0 transition-opacity duration-300"} /><div className={`fixed right-0 top-0 z-50 flex h-dvh w-1/2 flex-col overflow-y-auto border-l border-primary-foreground/15 shadow-2xl transition-transform duration-300 ease-out sm:w-96 ${open ? "translate-x-0" : "invisible translate-x-full"
          } bg-navy`}
      >
        <nav className="flex flex-1 flex-col px-4 pb-6 pt-4 sm:px-6 sm:pb-8 sm:pt-5">
          <div className="flex items-center justify-between gap-2 pb-4"><p className="text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-gold sm:text-xs">{language === "es" ? "Menú" : "Menu"}</p><button type="button" onClick={() => setOpen(false)} tabIndex={open ? 0 : -1} aria-label={t("Cerrar menú", "Close menu")} className="flex size-9 shrink-0 items-center justify-center rounded-full border border-primary-foreground/40 text-primary-foreground transition-colors hover:border-gold hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"><X className="size-4" aria-hidden="true" /></button></div><ul className="border-t border-primary-foreground/15">
            {nav.map((n, i) => { const Icon = n.icon; return (
              <li key={n.label}>
                <Link
                  to={n.to} hash={n.hash}
                  activeOptions={{ exact: true }}
                  tabIndex={open ? 0 : -1}
                  style={{ transitionDelay: open ? `${60 + i * 50}ms` : "0ms" }}
                  className={`group flex items-center gap-2.5 border-b border-primary-foreground/10 py-3.5 text-[0.8rem] font-semibold uppercase tracking-[0.08em] text-primary-foreground transition-all duration-300 hover:text-gold data-[status=active]:text-gold sm:gap-3 sm:py-4 sm:text-sm sm:tracking-[0.14em] ${open ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
                    }`}
                >
                  <Icon className="size-5 shrink-0 text-gold" aria-hidden="true" /><span className="min-w-0">
                    {n.label}
                  </span>
                  <ArrowUpRight className="ml-auto hidden size-4 shrink-0 text-gold opacity-0 transition-opacity duration-300 group-hover:opacity-100 sm:block" />
                </Link>
              </li> ); })}
          </ul>

          <div className="mt-auto flex flex-col gap-4 pt-6">
            <div className="flex flex-wrap items-center gap-2 sm:gap-3">
              <a href={hotel.facebook} aria-label="Facebook" target="_blank" rel="noreferrer" className={iconLinkClass}>
                <Facebook className="size-5" />
                {""}
              </a>
              <a
                href={hotel.instagram} aria-label="Instagram" target="_blank" rel="noreferrer" className={iconLinkClass}><Instagram className="size-5" /></a><a href={hotel.maps}
                  aria-label={isEnglish ? "Directions" : "Cómo llegar"}
                  target="_blank"
                  rel="noreferrer"
                  className="flex size-9 items-center justify-center rounded-full border sm:size-11 border-primary-foreground/35 text-primary-foreground transition-colors hover:border-gold hover:text-gold"
                >
                <MapPin className="size-5" /></a><a href={hotel.phoneHref} aria-label="Llamar" className={iconLinkClass}><Phone className="size-5" />
                {""}
              </a>
            </div>
            <a
              href={hotel.reservationWhatsAppHref} target="_blank" rel="noreferrer"
              className="bg-gold px-4 py-3 text-[0.8rem] font-semibold uppercase tracking-[0.12em] sm:px-6 sm:text-sm text-center text-navy transition-colors duration-300 hover:bg-primary-foreground"
            >
              {isEnglish ? "Book my stay" : "Reservar mi estancia"}
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
