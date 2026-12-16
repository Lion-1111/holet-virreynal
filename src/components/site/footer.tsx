import { Link } from "@tanstack/react-router";
import { Instagram, Facebook, MapPin, Phone, Mail } from "lucide-react";
import { hotel } from "@/lib/hotel";
import { useSiteLanguage } from "@/lib/site-language";

export function Footer() {
  const { t } = useSiteLanguage();
  return (
    <footer className="bg-navy text-primary-foreground">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 md:grid-cols-4">
        <div className="md:col-span-2">
          <p className="font-display text-5xl italic">Virreynal</p>
          <p className="eyebrow mt-2 text-gold">Hotel & Suites</p>
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-primary-foreground/70">
            {t(
              "Un lugar donde el descanso, la tranquilidad y el servicio se funden para consentir sus sentidos.",
              "A place where comfort, tranquility, and thoughtful service come together for a memorable stay.",
            )}
          </p>
          <div className="mt-6 flex gap-4">
            <a
              href={hotel.instagram}
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="text-gold hover:text-primary-foreground"
            >
              <Instagram />
            </a>
            <a
              href={hotel.facebook}
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="text-gold hover:text-primary-foreground"
            >
              <Facebook />
            </a>
          </div>
        </div>
        <div>
          <p className="eyebrow text-gold">{t("Explorar", "Explore")}</p>
          <ul className="mt-5 space-y-3 text-sm text-primary-foreground/80">
            <li>
              <Link to="/habitaciones" className="hover:text-gold">
                {t("Habitaciones", "Rooms")}
              </Link>
            </li>
            <li>
              <Link to="/galeria" className="hover:text-gold">
                {t("Galería", "Gallery")}
              </Link>
            </li>
            <li>
              <Link to="/contacto" className="hover:text-gold">
                {t("Contacto", "Contact")}
              </Link>
            </li>
            <li>
              <a
                href={hotel.tripadvisor}
                target="_blank"
                rel="noreferrer"
                className="hover:text-gold"
              >
                TripAdvisor
              </a>
            </li>
          </ul>
        </div>
        <div>
          <p className="eyebrow text-gold">{t("Contacto", "Contact")}</p>
          <ul className="mt-5 space-y-3 text-sm text-primary-foreground/80">
            <li className="flex gap-2">
              <MapPin className="size-4 shrink-0 text-gold" />
              {hotel.address}
            </li>
            <li className="flex gap-2">
              <Phone className="size-4 shrink-0 text-gold" />
              <a href={hotel.phoneHref}>{hotel.phone}</a>
            </li>
            <li className="flex gap-2">
              <Mail className="size-4 shrink-0 text-gold" />
              <a href={`mailto:${hotel.email}`} className="break-all">
                {hotel.email}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-primary-foreground/10 py-6 text-center text-xs text-primary-foreground/50">
        © {new Date().getFullYear()} {hotel.name} · {hotel.city}
        <nav className="mt-3 flex flex-wrap justify-center gap-x-6 gap-y-2" aria-label={t("Información legal", "Legal information")}>
          <Link to="/aviso-de-privacidad" className="hover:text-gold">
            {t("Aviso de privacidad", "Privacy notice")}
          </Link>
          <Link to="/terminos-y-condiciones" className="hover:text-gold">
            {t("Términos y condiciones", "Terms and conditions")}
          </Link>
        </nav>
      </div>
    </footer>
  );
}
