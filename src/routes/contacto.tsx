import { createFileRoute } from "@tanstack/react-router";
import { Clock, Facebook, Instagram, Mail, MapPin, Phone } from "lucide-react";
import { PageHero } from "@/components/site/page-hero";
import { Reveal } from "@/components/site/reveal";
import { hotel, reservationMailto } from "@/lib/hotel";
import { media } from "@/lib/media";

export const Route = createFileRoute("/contacto")({
  head: () => ({
    meta: [
      { title: "Contacto y ubicación · Hotel Virreynal Teziutlán" },
      { name: "description", content: "Av. Miguel Hidalgo 802, Centro, Teziutlán, Puebla. Teléfono +52 231 312 0174. Reservaciones y cómo llegar." },
      { property: "og:title", content: "Contacto · Hotel Virreynal" },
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
    { icon: Phone, label: "Teléfonos", value: `${hotel.phone} · ${hotel.phone2}`, href: hotel.phoneHref },
    { icon: Mail, label: "Correo", value: hotel.email, href: `mailto:${hotel.email}` },
    { icon: Clock, label: "Horario", value: hotel.hours, href: null },
  ];
  return (
    <>
      <PageHero image={media.galeria13} eyebrow="Contacto" title="Le esperamos" />
      <section className="mx-auto grid max-w-7xl gap-16 px-6 py-20 md:grid-cols-2">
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
                    <span className="flex size-12 shrink-0 items-center justify-center bg-navy text-gold"><Icon className="size-5" /></span>
                    <div className="min-w-0">
                      <p className="eyebrow text-terracotta">{label}</p>
                      {href ? (
                        <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="mt-1 block break-words hover:text-terracotta">{value}</a>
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
              <a href={reservationMailto()} className="eyebrow bg-gold px-8 py-4 text-navy hover:bg-navy hover:text-primary-foreground">Escribir para reservar</a>
              <a href={hotel.instagram} target="_blank" rel="noreferrer" className="eyebrow flex items-center gap-2 border border-navy px-6 py-4 hover:bg-navy hover:text-primary-foreground"><Instagram className="size-4" />{hotel.instagramHandle}</a>
              <a href={hotel.facebook} target="_blank" rel="noreferrer" className="eyebrow flex items-center gap-2 border border-navy px-6 py-4 hover:bg-navy hover:text-primary-foreground"><Facebook className="size-4" />Facebook</a>
            </div>
          </Reveal>
        </div>
        <Reveal variant="media" delay={160} className="min-h-[460px] border-8 border-card shadow-xl">
          <iframe title="Mapa del Hotel Virreynal" src={hotel.mapEmbed} className="size-full min-h-[460px]" loading="lazy" />
        </Reveal>
      </section>
    </>
  );
}
