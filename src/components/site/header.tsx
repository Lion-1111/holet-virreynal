import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, MapPin, Phone, X } from "lucide-react";
import { hotel } from "@/lib/hotel";

const nav = [
  { to: "/", label: "Inicio" },
  { to: "/habitaciones", label: "Habitaciones" },
  { to: "/galeria", label: "Galería" },
  { to: "/contacto", label: "Contacto" },
] as const;

export function Header() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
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
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open
          ? "bg-navy/95 shadow-lg backdrop-blur"
          : "bg-linear-to-b from-navy/70 to-transparent"
      }`}
    >
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:h-16 sm:px-6">
        <Link to="/" className="leading-none text-primary-foreground">
          <span className="block font-display text-xl italic sm:text-2xl">Virreynal</span>
          <span className="eyebrow block text-[0.42rem] text-gold sm:text-[0.5rem]">
            Hotel & Suites · Teziutlán
          </span>
        </Link>

        <div className="flex items-center gap-2 sm:gap-4">
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={open}
            className="flex size-10 items-center justify-center border border-primary-foreground/25 text-primary-foreground transition-colors duration-300 hover:border-gold hover:text-gold"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {/* Menú desplegable */}
      <div
        className={`overflow-hidden transition-[max-height,opacity] duration-300 ease-out ${
          open ? "max-h-[85vh] opacity-100" : "max-h-0 opacity-0"
        }`}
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
              Reservar ahora
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
