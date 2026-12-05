import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { hotel } from "@/lib/hotel";

const nav = [
  { to: "/", label: "Inicio" },
  { to: "/habitaciones", label: "Habitaciones" },
  { to: "/galeria", label: "Galería" },
  { to: "/contacto", label: "Contacto" },
] as const;

export function Header() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const isHomePage = pathname === "/";
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    if (isHomePage) setOpen(false);
  }, [isHomePage]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${scrolled || open ? "bg-navy/95 shadow-lg backdrop-blur" : "bg-linear-to-b from-navy/70 to-transparent"}`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        <Link to="/" className="leading-none text-primary-foreground">
          <span className="block font-display text-3xl italic">Virreynal</span>
          <span className="eyebrow block text-[0.55rem] text-gold">Hotel & Suites · Teziutlán</span>
        </Link>
        {!isHomePage && (
          <>
            <nav className="hidden items-center gap-9 md:flex">
              {nav.map((n) => (
                <Link
                  key={n.to}
                  to={n.to}
                  activeOptions={{ exact: true }}
                  className="eyebrow text-primary-foreground/85 transition-colors hover:text-gold data-[status=active]:text-gold"
                >
                  {n.label}
                </Link>
              ))}
              <a
                href={hotel.phoneHref}
                className="eyebrow border border-gold bg-gold px-5 py-3 text-navy transition-colors hover:bg-transparent hover:text-gold"
              >
                Reservar
              </a>
            </nav>
            <button
              className="text-primary-foreground md:hidden"
              onClick={() => setOpen(!open)}
              aria-label="Menú"
            >
              {open ? <X /> : <Menu />}
            </button>
          </>
        )}
      </div>
      {!isHomePage && open && (
        <nav className="flex flex-col gap-5 border-t border-gold/30 px-6 py-6 md:hidden">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              onClick={() => setOpen(false)}
              className="eyebrow text-primary-foreground"
            >
              {n.label}
            </Link>
          ))}
          <a href={hotel.phoneHref} className="eyebrow bg-gold px-5 py-3 text-center text-navy">
            Reservar
          </a>
        </nav>
      )}
    </header>
  );
}
