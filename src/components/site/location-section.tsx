import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import { hotel } from "@/lib/hotel";
import { useSiteLanguage } from "@/lib/site-language";

export function LocationSection() {
  const { t } = useSiteLanguage();

  return (
    <section id="ubicacion" className="bg-background py-12 sm:py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid items-center gap-8 md:grid-cols-[0.8fr_1.2fr] md:gap-12 lg:gap-16">
          <div className="flex flex-col">
            <p className="eyebrow text-muted-foreground">
              {t("Ubicación · Teziutlán, Puebla", "Location · Teziutlán, Puebla")}
            </p>
            <h2 className="mt-3 max-w-md text-balance font-display text-4xl leading-tight sm:text-5xl">
              {t("Le esperamos en Teziutlán", "We look forward to welcoming you in Teziutlán")}
            </h2>
            <div className="mt-5 flex items-start gap-3">
              <MapPin className="mt-1 size-5 shrink-0 text-gold" aria-hidden="true" />
              <div className="min-w-0">
                <p className="text-sm font-medium leading-relaxed sm:text-base">{hotel.address}</p>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  {t(hotel.landmark, "A one-minute walk from Teziutlán Cathedral.")}
                </p>
              </div>
            </div>
            <div className="mt-6 flex flex-col gap-2 sm:flex-row md:flex-col lg:flex-row">
              <a
                href={hotel.phoneHref}
                className="inline-flex min-h-11 items-center justify-center gap-2 bg-primary px-4 py-3 text-center text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
              >
                <Phone className="size-4 shrink-0" aria-hidden="true" />
                <span>
                  {t("Llamar", "Call")} {hotel.phone}
                </span>
              </a>
              <a
                href={hotel.maps}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center justify-center gap-2 border border-border px-4 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-muted"
              >
                {t("Ver en Google Maps", "View on Google Maps")}
                <ArrowUpRight className="size-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="w-full min-w-0 overflow-hidden border border-border bg-card p-2 shadow-sm sm:p-3">
            <div className="relative h-60 w-full min-w-0 overflow-hidden bg-muted sm:h-72 md:h-[22rem]">
              <iframe
                title={t(
                  "Mapa interactivo del Hotel Suites Virreynal en Teziutlán",
                  "Interactive map of Hotel Suites Virreynal in Teziutlán",
                )}
                src={hotel.mapEmbed}
                className="absolute inset-0 block h-full w-full max-w-full border-0"
                loading="eager" width="100%" height="100%" style={{ width: "100%", height: "100%", border: 0, display: "block" }}
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
            <div className="flex flex-col gap-1 px-2 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-3">
              <p className="text-sm leading-relaxed text-muted-foreground">{hotel.landmark}</p>
              <a
                href={hotel.maps}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center gap-2 self-start text-sm font-semibold text-primary transition-colors hover:text-muted-foreground sm:self-auto"
              >
                {t("Ver ubicación", "View location")}
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
