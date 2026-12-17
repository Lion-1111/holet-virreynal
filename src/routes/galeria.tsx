import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { PageHero } from "@/components/site/page-hero";
import { Reveal } from "@/components/site/reveal";
import { BookingBar } from "@/components/site/booking-bar";
import { media } from "@/lib/media";

export const Route = createFileRoute("/galeria")({
  head: () => ({
    meta: [
      { title: "Galería · Hotel Suites Virreynal" },
      {
        name: "description",
        content:
          "Recorra en fotos el patio, las habitaciones, el restaurante y los eventos del Hotel Suites Virreynal en Teziutlán.",
      },
      { property: "og:title", content: "Galería · Hotel Suites Virreynal" },
      { property: "og:description", content: "Fotos del hotel colonial en Teziutlán, Puebla." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Galeria,
});

type Cat = "Todo" | "Hotel" | "Habitaciones" | "Restaurante" | "Eventos";
const photos: { src: string; cat: Exclude<Cat, "Todo">; alt: string }[] = [
  { src: media.patioTragaluz, cat: "Hotel", alt: "Patio con tragaluz" },
  { src: media.galeria01, cat: "Hotel", alt: "Vitral" },
  { src: media.mesaTalavera, cat: "Restaurante", alt: "Mesa con talavera" },
  { src: media.galeria09, cat: "Habitaciones", alt: "Habitación doble" },
  { src: media.fachada, cat: "Hotel", alt: "Fachada" },
  { src: media.patioEvento, cat: "Eventos", alt: "Evento en el patio" },
  { src: media.galeria05, cat: "Hotel", alt: "Patio interior" },
  { src: media.galeria14, cat: "Habitaciones", alt: "Habitación" },
  { src: media.cafeManana, cat: "Restaurante", alt: "Café" },
  { src: media.galeria08, cat: "Hotel", alt: "Chimenea de cantera" },
  { src: media.galeria10, cat: "Habitaciones", alt: "Salón virreinal" },
  { src: media.galeria07, cat: "Restaurante", alt: "Restaurante" },
  { src: media.galeria02, cat: "Hotel", alt: "Ventana" },
  { src: media.desayuno, cat: "Restaurante", alt: "Desayuno" },
  { src: media.galeria11, cat: "Habitaciones", alt: "Suite" },
  { src: media.escalera, cat: "Eventos", alt: "Escalera" },
  { src: media.galeria06, cat: "Hotel", alt: "Escudo" },
  { src: media.nocheCantante, cat: "Eventos", alt: "Noche de música" },
  { src: media.galeria03, cat: "Hotel", alt: "Cúpula" },
  { src: media.galeria04, cat: "Hotel", alt: "Pintura" },
  { src: media.galeria13, cat: "Hotel", alt: "Entrada" },
];
const cats: Cat[] = ["Todo", "Hotel", "Habitaciones", "Restaurante", "Eventos"];

function Galeria() {
  const [cat, setCat] = useState<Cat>("Todo");
  const [open, setOpen] = useState<string | null>(null);
  const list = cat === "Todo" ? photos : photos.filter((p) => p.cat === cat);
  return (
    <>
      <PageHero image={media.galeria12} eyebrow="Galería" title="Historia en cada rincón" />
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20">
        <Reveal>
          <div className="flex flex-wrap justify-center gap-3">
            {cats.map((c) => (
              <button
                key={c}
                onClick={() => setCat(c)}
                className={`eyebrow border px-5 py-3 transition-colors ${cat === c ? "border-navy bg-navy text-primary-foreground" : "border-border hover:border-gold"}`}
              >
                {c}
              </button>
            ))}
          </div>
        </Reveal>
        <div className="mt-12 columns-1 gap-4 sm:columns-2 lg:columns-3">
          {list.map((p, i) => (
            <Reveal
              key={p.src}
              delay={(i % 3) * 90}
              variant="media"
              className="mb-4 break-inside-avoid"
            >
              <button onClick={() => setOpen(p.src)} className="block w-full overflow-hidden">
                <img
                  src={p.src}
                  alt={p.alt}
                  loading="lazy"
                  className="w-full transition-transform duration-500 hover:scale-105"
                />
              </button>
            </Reveal>
          ))}
        </div>
      </section>
      <BookingBar />
      {open &&
        createPortal(
          <div
            className="lightbox-in fixed inset-0 z-[60] flex items-center justify-center bg-navy p-6"
            onClick={() => setOpen(null)}
          >
            <button className="absolute right-6 top-6 z-10 text-gold" aria-label="Cerrar foto">
              <X className="size-8" />
            </button>
            <img src={open} alt="" className="lightbox-img max-h-full max-w-full object-contain" />
          </div>,
          document.body,
        )}
    </>
  );
}
