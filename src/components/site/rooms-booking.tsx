import { useEffect, useState } from "react";
import { BedDouble, ChevronLeft, ChevronRight, Maximize, Users, X } from "lucide-react";
import { roomPriceLabel, virreynalRooms, type VirreynalRoom } from "@/lib/virreynal-catalog"; import { LegalAcceptance } from "@/components/site/legal-acceptance";

export const bookingUrl = "https://www.booking.com/hotel/mx/virreynal-teziutlan.es.html?sb_price_type=total#availability";
export const waUrl = (room: VirreynalRoom) => `https://wa.me/522311380551?text=${encodeURIComponent(`Hola, quiero reservar la ${room.name} (${room.guests} ${room.guests === 1 ? "persona" : "personas"} · ${room.bedType}). ¿Me confirman disponibilidad y tarifa?`)}`;

export function RoomDetailsModal({ room, onClose }: { room: VirreynalRoom; onClose: () => void }) { const [photo, setPhoto] = useState(0); const [legalAccepted, setLegalAccepted] = useState(false); const [legalError, setLegalError] = useState(false); const guardLegal = (event: { preventDefault: () => void }, href: string) => { event.preventDefault(); if (!legalAccepted) { setLegalError(true); return; } window.open(href, "_blank", "noopener,noreferrer"); }; const photos = [room.img, ...(room.gallery ?? [])].filter((src): src is string => Boolean(src)); useEffect(() => { setPhoto(0); setLegalAccepted(false); setLegalError(false); }, [room.id]); const active = Math.min(photo, Math.max(photos.length - 1, 0)); const current = photos[active];
  return (
    <div className="fixed inset-0 z-[90] flex items-start justify-center overflow-y-auto bg-navy/80 px-4 pb-6 pt-24" onClick={onClose} role="dialog" aria-modal="true" aria-label={room.name}>
      <div className="w-full max-w-2xl overflow-hidden rounded-2xl bg-white text-[#1d2733] shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="relative">
          {current ? <img src={current} alt={room.name} className="h-64 w-full object-cover md:h-80" /> : <div className="flex h-64 w-full items-center justify-center bg-navy font-serif text-2xl text-gold md:h-80">Sin foto</div>}
          <button type="button" onClick={onClose} aria-label="Cerrar" className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-navy/80 text-white"><X className="h-5 w-5" /></button>
        </div>
        {photos.length > 1 && (<div className="flex items-center gap-2 bg-navy px-4 py-3"><button type="button" aria-label="Foto anterior" onClick={() => setPhoto((active - 1 + photos.length) % photos.length)} className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/10 text-white"><ChevronLeft className="h-5 w-5" /></button>{photos.map((src, i) => (<button key={src} type="button" aria-label={i === 0 ? "Foto de las camas" : "Foto extra " + i} onClick={() => setPhoto(i)} className={"overflow-hidden rounded-lg border-2 " + (i === active ? "border-gold" : "border-transparent opacity-70")}><img src={src} alt="" className="h-14 w-20 object-cover" /></button>))}<button type="button" aria-label="Foto siguiente" onClick={() => setPhoto((active + 1) % photos.length)} className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/10 text-white"><ChevronRight className="h-5 w-5" /></button><span className="ml-auto text-xs text-white/80">{active + 1} / {photos.length}</span></div>)}<div className="p-5 md:p-7">
          <p className="eyebrow text-gold">{room.number} · {room.surfaceM2} m²</p>
          <h3 className="mt-1 font-serif text-3xl">{room.name}</h3>
          <p className="mt-3 text-sm leading-relaxed text-[#1d2733]/75">{room.description}</p>
          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
            <span className="inline-flex items-center gap-2"><Users className="h-4 w-4 text-gold" />{room.guests} {room.guests === 1 ? "persona" : "personas"}</span>
            <span className="inline-flex items-center gap-2"><BedDouble className="h-4 w-4 text-gold" />{room.bedType}</span>
            <span className="inline-flex items-center gap-2"><Maximize className="h-4 w-4 text-gold" />{room.surfaceM2} m²</span>
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            {room.amenities.map((a) => (<span key={a} className="rounded-full border border-gold/50 px-3 py-1 text-xs">{a}</span>))}
          </div>
          <p className="mt-5 border-t border-gold/50 pt-4 font-serif text-2xl text-navy">{roomPriceLabel(room)}</p><LegalAcceptance id={`legal-modal-${room.id}`} checked={legalAccepted} onChange={(value) => { setLegalAccepted(value); if (value) setLegalError(false); }} error={legalError} compact className="mt-5" />
                  <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a href={waUrl(room)} onClick={(event) => guardLegal(event, waUrl(room))} target="_blank" rel="noreferrer" className="eyebrow bg-gold px-6 py-3.5 text-center text-navy">Reservar por WhatsApp</a>
            <a href={bookingUrl} onClick={(event) => guardLegal(event, bookingUrl)} target="_blank" rel="noreferrer" className="eyebrow border border-navy/40 px-6 py-3.5 text-center text-navy">Reservar en línea</a>
            <a href="tel:+522313120174" className="eyebrow px-6 py-3.5 text-center text-[#1d2733]/70">O LLÁMENOS +52 231 312 0174</a><button type="button" onClick={onClose} className="eyebrow px-6 py-3.5 text-center text-[#1d2733]/70">Cerrar</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function RoomsBookingList() {
  const [selected, setSelected] = useState<VirreynalRoom | null>(null); const [legalAccepted, setLegalAccepted] = useState(false); const [legalErrorRoom, setLegalErrorRoom] = useState<string | null>(null); const guardLegal = (roomId: string) => (event: { preventDefault: () => void }) => { if (!legalAccepted) { event.preventDefault(); setLegalErrorRoom(roomId); } };
  return (
    <section className="bg-navy px-5 py-14 text-primary-foreground md:px-10 md:py-20">
      <div className="mx-auto max-w-5xl">
        <p className="eyebrow text-center text-gold">Habitaciones</p>
        <h2 className="mt-2 text-center font-serif text-4xl md:text-5xl">Duerme en el centro de Teziutlán</h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-sm leading-relaxed text-primary-foreground/75">
            Precios de referencia por noche, sin impuestos (16% IVA + 3% impuesto municipal); pueden variar según fecha y ocupación. Desayuno americano incluido.
          </p>
          <div className="mt-10 flex flex-col gap-8">
          {virreynalRooms.map((room) => (
            <article key={room.id} className="overflow-hidden rounded-2xl bg-white/5 ring-1 ring-white/10 md:grid md:grid-cols-2">
              {room.img ? <img src={room.img} alt={room.name} className="h-64 w-full object-cover md:h-full md:min-h-[320px]" loading="lazy" /> : <div className="flex h-64 w-full items-center justify-center bg-white/10 font-serif text-2xl text-gold md:h-full md:min-h-[320px]">Sin foto</div>}
              <div className="p-6 md:p-8">
                <p className="eyebrow text-gold">{room.number}</p>
                <h3 className="mt-1 font-serif text-3xl">{room.name}</h3>
                <p className="mt-3 text-sm leading-relaxed text-primary-foreground/75">{room.shortNote}</p>
                <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
                  <span className="inline-flex items-center gap-2"><Users className="h-4 w-4 text-gold" />{room.guests} {room.guests === 1 ? "persona" : "personas"}</span>
                  <span className="inline-flex items-center gap-2"><BedDouble className="h-4 w-4 text-gold" />{room.bedType}</span>
                  <span className="inline-flex items-center gap-2"><Maximize className="h-4 w-4 text-gold" />{room.surfaceM2} m²</span>
                </div>
                <p className="mt-5 border-t border-gold/30 pt-4 font-serif text-2xl text-gold">{roomPriceLabel(room)}</p><LegalAcceptance id={`legal-room-${room.id}`} dark compact checked={legalAccepted} onChange={(value) => { setLegalAccepted(value); if (value) setLegalErrorRoom(null); }} error={legalErrorRoom === room.id} className="mt-5" />
                  <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <button type="button" onClick={() => setSelected(room)} className="eyebrow bg-gold px-6 py-3.5 text-center text-navy">Ver detalles</button>
                  <a href={waUrl(room)} onClick={guardLegal(room.id)} target="_blank" rel="noreferrer" className="eyebrow border border-gold/60 px-6 py-3.5 text-center text-gold">Reservar por WhatsApp</a>
                  <a href={bookingUrl} onClick={guardLegal(room.id)} target="_blank" rel="noreferrer" className="eyebrow border border-gold/60 px-6 py-3.5 text-center text-gold">Reservar en línea</a>
                  <a href="tel:+522313120174" className="eyebrow px-2 py-3.5 text-center text-primary-foreground/80">O LLÁMENOS +52 231 312 0174</a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
      {selected ? <RoomDetailsModal room={selected} onClose={() => setSelected(null)} /> : null}
    </section>
  );
}
