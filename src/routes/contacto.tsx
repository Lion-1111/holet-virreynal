import { createFileRoute } from "@tanstack/react-router";
import { Check, Clock, Facebook, Info, Instagram, Mail, MapPin, Phone } from "lucide-react";
import { PageHero } from "@/components/site/page-hero";
import { Reveal } from "@/components/site/reveal";
import { BookingBar } from "@/components/site/booking-bar";
import {
  hotel,
  hotelFacilities,
  hotelPolicies,
  hotelRatings,
  hotelRestrictions,
  reservationMailto,
} from "@/lib/hotel";
import { media } from "@/lib/media";

export const Route = createFileRoute("/contacto")({
  head: () => ({
    meta: [
      { title: "Contacto y ubicación · Hotel Suites Virreynal, Teziutlán" },
      {
        name: "description",
        content:
          "Av. Miguel Hidalgo 802, Centro, Teziutlán, Puebla. Teléfono +52 231 312 0174. Reservaciones y cómo llegar.",
      },
      { property: "og:title", content: "Contacto · Hotel Suites Virreynal" },
      { property: "og:description", content: "Reserve o visítenos en el centro de Teziutlán." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Contacto,
});

function Contacto() {
  const items = [
    { icon: MapPin, label: "Dirección", value: hotel.address, href: hotel.maps },
    {
      icon: Phone,
      label: "Teléfono",
      value: hotel.phone,
      href: hotel.phoneHref,
    },
    { icon: Mail, label: "Correo", value: hotel.email, href: `mailto:${hotel.email}` },
    { icon: Clock, label: "Recepción", value: hotel.hours, href: null },
  ];
  return (
    <>
      <PageHero image={media.galeria13} eyebrow="Contacto" title="Le esperamos" />
      <section className="mx-auto grid w-full max-w-7xl grid-cols-[minmax(0,1fr)] gap-16 px-6 py-20 md:grid-cols-2 [&>*]:min-w-0">
        <div>
          <Reveal>
            <h2 className="text-5xl">Reservaciones e informes</h2>
            <div className="mt-4 h-px w-20 bg-gold" />
          </Reveal>
          <ul className="mt-10 space-y-8">
            {items.map(({ icon: Icon, label, value, href }, i) => (
              <li key={label}>
                <Reveal delay={i * 90}>
                  <div className="flex gap-5">
                    <span className="flex size-12 shrink-0 items-center justify-center bg-navy text-gold">
                      <Icon className="size-5" />
                    </span>
                    <div className="min-w-0">
                      <p className="eyebrow text-terracotta">{label}</p>
                      {href ? (
                        <a
                          href={href}
                          target={href.startsWith("http") ? "_blank" : undefined}
                          rel="noreferrer"
                          className="mt-1 block break-words hover:text-terracotta"
                        >
                          {value}
                        </a>
                      ) : (
                        <p className="mt-1">{value}</p>
                      )}
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
          <Reveal delay={120}>
            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href={reservationMailto()}
                className="eyebrow bg-gold px-8 py-4 text-navy hover:bg-navy hover:text-primary-foreground"
              >
                Escribir para reservar
              </a>
              <a
                href={hotel.instagram}
                target="_blank"
                rel="noreferrer"
                className="eyebrow flex items-center gap-2 border border-navy px-6 py-4 hover:bg-navy hover:text-primary-foreground"
              >
                <Instagram className="size-4" />
                {hotel.instagramHandle}
              </a>
              <a
                href={hotel.facebook}
                target="_blank"
                rel="noreferrer"
                className="eyebrow flex items-center gap-2 border border-navy px-6 py-4 hover:bg-navy hover:text-primary-foreground"
              >
                <Facebook className="size-4" />
                Facebook
              </a>
            </div>
          </Reveal>
        </div>
        <div
          className="relative h-[460px] w-full min-w-0 overflow-hidden border-8 border-card bg-muted shadow-xl"
        >
          <iframe
            title="Mapa del Hotel Suites Virreynal"
            src={hotel.mapEmbed}
            className="block h-full w-full max-w-full border-0"
            loading="eager" width="100%" height="100%" style={{ width: "100%", height: "100%", border: 0, display: "block" }}
          />
        </div>
      </section>

      <section className="bg-navy py-24 text-primary-foreground">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal>
            <p className="eyebrow text-gold">El hotel en detalle</p>
            <h2 className="mt-4 text-5xl md:text-6xl">Calificaciones, servicios y políticas</h2>
          </Reveal>
          <Reveal delay={80} className="mt-14 grid gap-6 md:grid-cols-3">
            {hotelRatings.map((r) => (
              <div
                key={r.source}
                className="border border-primary-foreground/15 bg-primary-foreground/5 p-8"
              >
                <p className="font-display text-6xl text-gold">{r.score}</p>
                <p className="eyebrow mt-4">
                  {r.source} · {r.label}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-primary-foreground/70">
                  {r.detail}
                </p>
              </div>
            ))}
          </Reveal>
          <p className="mt-6 max-w-4xl text-sm leading-relaxed text-primary-foreground/70">
            Booking.com por categoría (consulta del 9 de diciembre de 2026): personal 8.9 ·
            instalaciones 8.4 · limpieza 8.6 · confort 8.3 · relación calidad-precio 8.7 · WiFi 6.0.
          </p>
          <div className="mt-16 grid gap-12 border-t border-primary-foreground/10 pt-16 md:grid-cols-2">
            <Reveal>
              <h3 className="text-3xl">Servicios del hotel</h3>
              <ul className="mt-6 space-y-3 text-sm leading-relaxed text-primary-foreground/80">
                {hotelFacilities.map((f) => (
                  <li key={f} className="flex gap-3">
                    <Check className="mt-0.5 size-4 shrink-0 text-gold" />
                    {f}
                  </li>
                ))}
              </ul>
              <p className="mt-6 flex gap-3 text-sm text-primary-foreground/60">
                <Info className="mt-0.5 size-4 shrink-0 text-gold/80" />
                {hotelRestrictions.join(" · ")}
              </p>
            </Reveal>
            <Reveal delay={120}>
              <h3 className="text-3xl">Horarios y políticas</h3>
              <ul className="mt-6 space-y-3 text-sm leading-relaxed text-primary-foreground/80">
                {hotelPolicies.map((p) => (
                  <li key={p} className="flex gap-3">
                    <Check className="mt-0.5 size-4 shrink-0 text-gold" />
                    {p}
                  </li>
                ))}
              </ul>
              <p className="mt-6 flex gap-3 text-sm text-primary-foreground/60">
                <Info className="mt-0.5 size-4 shrink-0 text-gold/80" />
                Entrada de 15:00 a 16:00 y salida de 12:00 a 13:00. Recepción 24 horas.
              </p>
              <p className="mt-4 flex gap-3 text-sm text-primary-foreground/60">
                <MapPin className="mt-0.5 size-4 shrink-0 text-gold/80" />
                {hotel.landmark} · {hotel.airport}
              </p>
            </Reveal>
          </div>
        </div>
      </section>
      <BookingBar />
    </>
  );
}
