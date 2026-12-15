import { useState } from "react";
import { ChevronDown, PhoneCall } from "lucide-react";
import { hotel } from "@/lib/hotel";
import { useSiteLanguage } from "@/lib/site-language";

export function BookingBar() {
  const { t } = useSiteLanguage();
  const [arrival, setArrival] = useState("");
  const [departure, setDeparture] = useState("");
  const [rooms, setRooms] = useState("1");
  const [adults, setAdults] = useState("2");
  const [children, setChildren] = useState("0");
  const [error, setError] = useState("");
  const [errorField, setErrorField] = useState("");

  function reserveOnline() {
    if (!arrival) {
      setError(t("Por favor rellena el campo Llegada.", "Please fill in the Arrival field."));
      setErrorField("llegada");
      document.getElementById("llegada")?.focus();
      return;
    }
    if (!departure) {
      setError(t("Por favor rellena el campo Salida.", "Please fill in the Departure field."));
      setErrorField("salida");
      document.getElementById("salida")?.focus();
      return;
    }
    if (departure <= arrival) {
      setError(t("La salida debe ser después de la llegada. Por favor corrige el campo Salida.", "Departure must be after arrival. Please correct the Departure field."));
      setErrorField("salida");
      document.getElementById("salida")?.focus();
      return;
    }
    setError("");
    setErrorField("");
    const url =
      "https://secure.booking.com/book.html?hotel_id=11157711&checkin=" +
      arrival +
      "&checkout=" +
      departure +
      "&group_adults=" +
      adults +
      "&group_children=" +
      children +
      "&no_rooms=" +
      rooms;
    window.open(url, "_blank", "noopener,noreferrer");
  }

  const labelClass = "mb-2 block text-sm font-semibold tracking-wide text-muted-foreground";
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
            {t("Elige tus fechas y huéspedes; reserva por teléfono o en línea.", "Choose your dates and guests; book by phone or online.")}
          </p>
        </header>
        <div className="grid grid-cols-2 gap-x-3 gap-y-5 sm:gap-x-6">
          <div className="min-w-0">
            <label htmlFor="llegada" className={labelClass}>{t("Llegada", "Arrival")}</label>
            <div className={fieldClass + (errorField === "llegada" ? " border-red-600" : "")}>
              <input id="llegada" type="date" required value={arrival} onChange={(event) => setArrival(event.target.value)} className={inputClass} />
            </div>
            {errorField === "llegada" ? <p className="mt-2 text-sm font-medium text-red-700">{error}</p> : null}
          </div>
          <div className="min-w-0">
            <label htmlFor="salida" className={labelClass}>{t("Salida", "Departure")}</label>
            <div className={fieldClass + (errorField === "salida" ? " border-red-600" : "")}>
              <input id="salida" type="date" required min={arrival || undefined} value={departure} onChange={(event) => setDeparture(event.target.value)} className={inputClass} />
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
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <a href={hotel.phoneHref} className="flex min-h-16 w-full items-center justify-center gap-3 bg-[#101c3d] px-5 py-3 text-center font-semibold text-white shadow-lg transition hover:bg-[#1a2a57] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a84c] focus-visible:ring-offset-2">
            <PhoneCall className="h-5 w-5 shrink-0" />
            <span>{t("Reservar por teléfono", "Book by phone")}</span>
            <span className="text-sm font-medium opacity-80">{hotel.phone}</span>
          </a>
          <button type="button" onClick={reserveOnline} className="flex min-h-16 w-full items-center justify-center gap-3 bg-[#c9a84c] px-5 py-3 text-center font-semibold text-[#101c3d] shadow-lg transition hover:bg-[#b8973f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#101c3d] focus-visible:ring-offset-2">
            <span>{t("Reservar en línea", "Book online")}</span>
            <span className="text-sm font-medium opacity-80">Booking.com</span>
          </button>
        </div>
      </div>
    </section>
  );
}
