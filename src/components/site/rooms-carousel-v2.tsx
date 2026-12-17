import { useState } from "react";
import { BedDouble, Maximize, Users, X } from "lucide-react";
import { media } from "@/lib/media";
import { useSiteLanguage } from "@/lib/site-language";

const habitaciones = [
  { foto: media.habitacionDobleDosCamas, nombre: "Habitación Doble", personas: "Hasta 2 personas", metros: null as string | null, detalle: "2 camas individuales" },
  { foto: media.habitacionQueen, nombre: "Habitación Queen", personas: "Hasta 2 personas", metros: "25 m²" as string | null, detalle: "1 cama Queen" },
  { foto: media.habitacionKing, nombre: "Habitación King", personas: "Hasta 2 personas", metros: "30 m²" as string | null, detalle: "1 cama King" },
  { foto: media.habitacionDeluxe, nombre: "Habitación Deluxe", personas: "Hasta 2 personas", metros: "60 m²" as string | null, detalle: "1 cama King" },
  { foto: media.galeria11, nombre: "Habitación Triple", personas: "Hasta 3 personas", metros: "30 m²" as string | null, detalle: "1 cama matrimonial y 1 individual" },
  { foto: media.suiteEstandarDosCamas, nombre: "Suite Dúplex Familiar", personas: "Hasta 5 personas", metros: null as string | null, detalle: "Dos niveles" },
];

const amenidades = ["Wi-Fi gratis", "TV de pantalla plana", "Desayuno gratuito", "Estacionamiento gratuito"];
const bookingUrl = "https://www.booking.com/hotel/mx/virreynal-teziutlan.es.html?sb_price_type=total#availability";

function whatsappUrl(nombre: string) {
  return "https://wa.me/522311380551?text=" + encodeURIComponent("Hola, quiero reservar la " + nombre + " en el Hotel Suites Virreynal");
}

export function RoomsCarouselV2() {
  const { t } = useSiteLanguage();
  const [selected, setSelected] = useState<number | null>(null);
  const room = selected === null ? null : habitaciones[selected];
  return (
    <section id="habitaciones" className="scroll-mt-24 bg-navy px-5 py-14 text-primary-foreground md:px-10 md:py-20">
      <div className="mx-auto max-w-6xl">
        <p className="text-center text-xs font-semibold uppercase tracking-[0.35em] text-[#c9a84c]">{t("Habitaciones", "Rooms")}</p>
        <h2 className="mt-3 text-center font-display text-4xl text-white md:text-5xl">{t("Duerme en el centro de Teziutlán", "Sleep in the center of Teziutlán")}</h2>
        <div className="mt-12 space-y-6">
          {habitaciones.map((habitacion, index) => (
            <article key={habitacion.nombre} className="overflow-hidden rounded-2xl bg-white text-left shadow-[0_18px_50px_rgba(0,0,0,0.28)] md:flex">
              <img src={habitacion.foto} alt={habitacion.nombre + " del Hotel Suites Virreynal"} className="h-64 w-full object-cover md:h-auto md:min-h-[320px] md:w-[45%]" />
              <div className="flex flex-1 flex-col p-6 md:p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#c9a84c]">{String(index + 1).padStart(2, "0")}</p>
                <h3 className="mt-2 font-display text-3xl text-[#101c3d] md:text-4xl">{habitacion.nombre}</h3>
                <p className="mt-3 text-sm leading-relaxed text-neutral-600 md:text-base">{habitacion.detalle}. {habitacion.personas}.</p>
                <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium text-[#101c3d]">
                  <span className="inline-flex items-center gap-2"><Users className="h-5 w-5 text-[#c9a84c]" />{habitacion.personas}</span>
                  <span className="inline-flex items-center gap-2"><BedDouble className="h-5 w-5 text-[#c9a84c]" />{habitacion.detalle}</span>
                  {habitacion.metros ? (<span className="inline-flex items-center gap-2"><Maximize className="h-5 w-5 text-[#c9a84c]" />{habitacion.metros}</span>) : null}
                </div>
                <p className="mt-6 text-lg font-semibold text-[#101c3d]">{t("Solicitar tarifa", "Request rate")}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <button type="button" onClick={() => setSelected(index)} className="bg-[#101c3d] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#1a2a57] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a84c]">{t("Ver detalles", "View details")}</button>
                  <a href={whatsappUrl(habitacion.nombre)} target="_blank" rel="noreferrer" className="bg-[#c9a84c] px-6 py-3 text-sm font-semibold text-[#101c3d] transition hover:bg-[#b8973f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">{t("Reservar", "Book")}</a>
                  <a href={bookingUrl} target="_blank" rel="noreferrer" className="border border-[#101c3d] px-6 py-3 text-sm font-semibold text-[#101c3d] transition hover:bg-[#f5efe3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a84c]">{t("Reservar en línea", "Book online")}</a>
                  <a href="tel:+522313120174" className="px-4 py-3 text-sm font-semibold uppercase tracking-wide text-[#101c3d] underline decoration-[#c9a84c] decoration-2 underline-offset-4">{t("O llámenos", "Or call us")}</a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
      {room ? (
        <div className="fixed inset-0 z-[120] flex items-end justify-center bg-black/70 p-3 sm:items-center sm:p-6" onClick={() => setSelected(null)} role="dialog" aria-modal="true" aria-label={room.nombre}>
          <div className="max-h-[calc(100vh-7rem)] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white text-left shadow-2xl" onClick={(event) => event.stopPropagation()}>
            <div className="relative">
              <img src={room.foto} alt={room.nombre + " del Hotel Suites Virreynal"} className="h-64 w-full object-cover sm:h-72" />
              <button type="button" aria-label={t("Cerrar", "Close")} onClick={() => setSelected(null)} className="absolute right-3 top-3 flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#101c3d] shadow-lg transition hover:bg-[#f5efe3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a84c]"><X className="h-6 w-6" /></button>
            </div>
            <div className="p-6 md:p-8">
              <h3 className="font-display text-3xl text-[#101c3d] md:text-4xl">{room.nombre}</h3>
              <p className="mt-3 text-sm leading-relaxed text-neutral-600 md:text-base">{room.detalle}. {room.personas}.</p>
              <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium text-[#101c3d]">
                <span className="inline-flex items-center gap-2"><Users className="h-5 w-5 text-[#c9a84c]" />{room.personas}</span>
                <span className="inline-flex items-center gap-2"><BedDouble className="h-5 w-5 text-[#c9a84c]" />{room.detalle}</span>
                {room.metros ? (<span className="inline-flex items-center gap-2"><Maximize className="h-5 w-5 text-[#c9a84c]" />{room.metros}</span>) : null}
              </div>
              <div className="mt-6 flex flex-wrap gap-2">
                {amenidades.map((amenidad) => (<span key={amenidad} className="rounded-full border border-[#c9a84c]/60 bg-[#f5efe3] px-3 py-1.5 text-xs font-semibold text-[#101c3d]">{amenidad}</span>))}
              </div>
              <p className="mt-6 text-lg font-semibold text-[#101c3d]">{t("Solicitar tarifa", "Request rate")}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <a href={whatsappUrl(room.nombre)} target="_blank" rel="noreferrer" className="bg-[#d97706] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#b45309] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#101c3d]">{t("Reservar", "Book")}</a>
                <a href={bookingUrl} target="_blank" rel="noreferrer" className="bg-[#101c3d] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#1a2a57] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a84c]">{t("Reservar en línea", "Book online")}</a>
                <button type="button" onClick={() => setSelected(null)} className="border border-[#101c3d] px-7 py-3 text-sm font-semibold text-[#101c3d] transition hover:bg-[#f5efe3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a84c]">{t("Cerrar", "Close")}</button>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
