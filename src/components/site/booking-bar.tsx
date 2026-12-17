import { useState } from "react";
import { ChevronDown, MessageCircle } from "lucide-react"; import { LegalAcceptance } from "@/components/site/legal-acceptance";

import { useSiteLanguage } from "@/lib/site-language";

export function BookingBar() {
  const { t } = useSiteLanguage();
  const [arrival, setArrival] = useState("");
  const [departure, setDeparture] = useState("");
  const [rooms, setRooms] = useState("1");
  const [adults, setAdults] = useState("2");
  const [children, setChildren] = useState("0");
  const [error, setError] = useState("");
  const [errorField, setErrorField] = useState(""); const [legalAccepted, setLegalAccepted] = useState(false); const [legalError, setLegalError] = useState(false); const today = new Date().toLocaleDateString("en-CA"); function addDays(value: string, days: number) { const date = new Date(value + "T12:00:00"); date.setDate(date.getDate() + days); return date.toLocaleDateString("en-CA"); } const departureMin = arrival ? addDays(arrival, 1) : addDays(today, 1); function handleArrival(value: string) { setArrival(value); if (value) { setDeparture(addDays(value, 1)); } if (errorField === "llegada") { setError(""); setErrorField(""); } }

  function validateDates() {
    if (!arrival) {
      setError(t("Por favor rellena el campo Llegada.", "Please fill in the Arrival field."));
      setErrorField("llegada");
      document.getElementById("llegada")?.focus();
      return false;
    }
    if (arrival < today) { setError(t("La llegada no puede ser una fecha pasada. Por favor corrige el campo Llegada.", "Arrival cannot be a past date. Please correct the Arrival field.")); setErrorField("llegada"); document.getElementById("llegada")?.focus(); return false; } if (!departure) {
      setError(t("Por favor rellena el campo Salida.", "Please fill in the Departure field."));
      setErrorField("salida");
      document.getElementById("salida")?.focus();
      return false;
    }
    if (departure <= arrival) {
      setError(t("La salida debe ser después de la llegada. Por favor corrige el campo Salida.", "Departure must be after arrival. Please correct the Departure field."));
      setErrorField("salida");
      document.getElementById("salida")?.focus();
      return false;
    }
    setError("");
    setErrorField("");
    return true; } function reserveOnline() { if (!legalAccepted) { setLegalError(true); document.getElementById("booking-legal")?.focus(); return; } if (!validateDates()) return; const url =
      "https://www.booking.com/hotel/mx/virreynal-teziutlan.es.html?checkin=" +
      arrival +
      "&checkout=" +
      departure +
      "&group_adults=" +
      adults +
      "&group_children=" +
      children +
      "&no_rooms=" +
      rooms + "&sb_price_type=total#availability";
    window.open(url, "_blank", "noopener,noreferrer");
  }

  function reserveWhatsApp() { if (!legalAccepted) { setLegalError(true); document.getElementById("booking-legal")?.focus(); return; } if (!validateDates()) return; const message = "Hola, quiero reservar. Llegada: " + arrival + ", Salida: " + departure + ", Habitaciones: " + rooms + ", Adultos: " + adults + ", Niños: " + children + "."; window.open("https://wa.me/522311380551?text=" + encodeURIComponent(message), "_blank", "noopener,noreferrer"); } const labelClass = "mb-2 block text-sm font-semibold tracking-wide text-muted-foreground";
  const fieldClass = "flex min-h-12 items-center border-b border-border bg-background px-3 transition-colors focus-within:border-gold";
  const inputClass = "h-12 w-full min-w-0 bg-transparent text-base text-foreground outline-none";
  const selectClass = "h-12 w-full min-w-0 appearance-none bg-transparent pr-8 text-base text-foreground outline-none";

  return (
    <section aria-labelledby="booking-title" className="border-t-2 border-gold bg-card text-card-foreground shadow-xl">
      <div className="mx-auto max-w-[680px] px-4 py-7 sm:px-8 sm:py-9">
        <header className="mb-6 border-b border-border pb-5">
          <h2 id="booking-title" className="font-serif text-3xl font-medium leading-tight text-foreground text-balance">
            {t("Reserva tu estancia", "Reserve your stay")}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            {t("Elige tus fechas y huéspedes; reserva por WhatsApp o en línea.", "Choose your dates and guests; book by phone or online.")}
          </p>
        </header>
        <div className="grid grid-cols-2 gap-x-3 gap-y-5 sm:gap-x-6">
          <div className="min-w-0">
            <label htmlFor="llegada" className={labelClass}>{t("Llegada", "Arrival")}</label>
            <div className={fieldClass + (errorField === "llegada" ? " border-red-600" : "")}>
              <input id="llegada" type="date" required value={arrival} min={today} onClick={(event) => event.currentTarget.showPicker?.()} onChange={(event) => handleArrival(event.target.value)} className={inputClass} />
            </div>
            {errorField === "llegada" ? <p className="mt-2 text-sm font-medium text-red-700">{error}</p> : null}
          </div>
          <div className="min-w-0">
            <label htmlFor="salida" className={labelClass}>{t("Salida", "Departure")}</label>
            <div className={fieldClass + (errorField === "salida" ? " border-red-600" : "")}>
              <input id="salida" type="date" required min={departureMin} onClick={(event) => event.currentTarget.showPicker?.()} value={departure} onChange={(event) => setDeparture(event.target.value)} className={inputClass} />
            </div>
            {errorField === "salida" ? <p className="mt-2 text-sm font-medium text-red-700">{error}</p> : null}
          </div>
          <div className="min-w-0">
            <label htmlFor="habitaciones-reserva" className={labelClass}>{t("Habitaciones", "Rooms")}</label>
            <div className="relative">
              <div className={fieldClass}>
                <select id="habitaciones-reserva" value={rooms} onChange={(event) => setRooms(event.target.value)} className={selectClass}>
                  <option value="1">01</option><option value="2">02</option><option value="3">03</option><option value="4">04</option>
                </select>
              </div>
              <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            </div>
          </div>
          <div className="min-w-0">
            <label htmlFor="adultos" className={labelClass}>{t("Adultos", "Adults")}</label>
            <div className="relative">
              <div className={fieldClass}>
                <select id="adultos" value={adults} onChange={(event) => setAdults(event.target.value)} className={selectClass}>
                  <option value="1">01</option><option value="2">02</option><option value="3">03</option><option value="4">04</option><option value="5">05</option><option value="6">06</option>
                </select>
              </div>
              <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            </div>
          </div>
          <div className="min-w-0">
            <label htmlFor="ninos" className={labelClass}>{t("Niños", "Children")}</label>
            <div className="relative">
              <div className={fieldClass}>
                <select id="ninos" value={children} onChange={(event) => setChildren(event.target.value)} className={selectClass}>
                  <option value="0">00</option><option value="1">01</option><option value="2">02</option><option value="3">03</option><option value="4">04</option>
                </select>
              </div>
              <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            </div>
          </div>
        </div>
        {Number(rooms) > 3 && (<p className="text-sm font-medium text-[#7a5a12]" role="note">{t("Para grupos de más de 3 habitaciones aplican condiciones especiales; consúltanos antes de reservar.", "Special conditions apply to groups of more than 3 rooms; please ask us before booking.")}</p>)}
        <LegalAcceptance id="booking-legal" checked={legalAccepted} onChange={(value) => { setLegalAccepted(value); if (value) setLegalError(false); }} error={legalError} className="mt-6" /><div className="mt-4 grid gap-3 sm:grid-cols-2">
          <button type="button" onClick={reserveWhatsApp} className="flex min-h-16 w-full items-center justify-center gap-3 bg-[#101c3d] px-5 py-3 text-center font-semibold text-white shadow-lg transition hover:bg-[#1a2a57] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a84c] focus-visible:ring-offset-2">
            <MessageCircle className="h-5 w-5 shrink-0" />
            <span>{t("Reservar por WhatsApp", "Book by WhatsApp")}</span>
            
          </button>
          <button type="button" onClick={reserveOnline} className="flex min-h-16 w-full items-center justify-center gap-3 bg-[#c9a84c] px-5 py-3 text-center font-semibold text-[#101c3d] shadow-lg transition hover:bg-[#b8973f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#101c3d] focus-visible:ring-offset-2">
            <span>{t("Reservar en línea", "Book online")}</span>
            <span className="text-sm font-medium opacity-80">Booking.com</span>
          </button>
        </div>
      </div>
    </section>
  );
}
