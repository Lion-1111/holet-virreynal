import { useEffect, useState } from "react";
import { CalendarDays, ChevronDown, MessageCircle, Moon } from "lucide-react";

import { useSiteLanguage } from "@/lib/site-language";

const WHATSAPP_NUMBER = "522311380551";

function nightsBetween(arrival: string, departure: string) {
  if (!arrival || !departure) return 0;
  const start = new Date(arrival + "T12:00:00").getTime();
  const end = new Date(departure + "T12:00:00").getTime();
  return Math.round((end - start) / 86400000);
}

export function MobileBookingBar() {
  const { t } = useSiteLanguage();
  const message = t(
    "Hola, quiero reservar una habitación en Hotel & Suites Virreynal. ¿Me confirman disponibilidad?",
    "Hello, I would like to book a room at Hotel & Suites Virreynal. Could you confirm availability?",
  );
  return (
    <nav
      aria-label={t("Reserva rápida", "Quick booking")}
      className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-2 gap-2 border-t border-[#c9a84c]/60 bg-[#101c3d]/95 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-[0_-8px_24px_rgba(16,28,61,0.35)] backdrop-blur md:hidden"
    >
      <a
        href="#reserva"
        className="flex min-h-12 items-center justify-center gap-2 rounded-md bg-[#c9a84c] px-3 text-center text-sm font-bold text-[#101c3d] transition hover:bg-[#b8973f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
      >
        <CalendarDays className="h-5 w-5 shrink-0" aria-hidden="true" />
        <span>{t("Reservar", "Book")}</span>
      </a>
      <a
        href={"https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(message)}
        target="_blank"
        rel="noopener noreferrer"
        className="flex min-h-12 items-center justify-center gap-2 rounded-md border border-[#c9a84c] px-3 text-center text-sm font-bold text-[#c9a84c] transition hover:bg-[#c9a84c]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
      >
        <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
        <span>WhatsApp</span>
      </a>
    </nav>
  );
}

export function BookingBar() {
  const { t } = useSiteLanguage();
  const [arrival, setArrival] = useState("");
  const [departure, setDeparture] = useState("");
  const [rooms, setRooms] = useState("1");
  const [adults, setAdults] = useState("2");
  const [children, setChildren] = useState("0");
  const [childAges, setChildAges] = useState<string[]>([]);  const [error, setError] = useState("");
  const [errorField, setErrorField] = useState(""); const today = new Date().toLocaleDateString("en-CA"); function addDays(value: string, days: number) { const date = new Date(value + "T12:00:00"); date.setDate(date.getDate() + days); return date.toLocaleDateString("en-CA"); } const departureMin = arrival ? addDays(arrival, 1) : addDays(today, 1); function handleArrival(value: string) { setArrival(value); if (value) { setDeparture(addDays(value, 1)); } if (errorField === "llegada") { setError(""); setErrorField(""); } }

  useEffect(() => {
    const now = new Date().toLocaleDateString("en-CA");
    setArrival((prev) => prev || now);
    setDeparture((prev) => prev || addDays(now, 1));
  }, []);

  const nights = nightsBetween(arrival, departure);

  function handleChildren(value: string) {
    setChildren(value);
    const count = Number(value);
    setChildAges((prev) => Array.from({ length: count }, (_, i) => prev[i] ?? ""));
    if (errorField.startsWith("edad-nino")) {
      setError("");
      setErrorField("");
    }
  }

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
    const missingAge = childAges.findIndex((age) => age === "");
    if (Number(children) > 0 && (childAges.length < Number(children) || missingAge !== -1)) {
      const index = missingAge === -1 ? childAges.length : missingAge;
      setError(
        t(
          "Selecciona la edad de cada niño para que Booking.com mantenga el número de niños.",
          "Select each child's age so Booking.com keeps the number of children.",
        ),
      );
      setErrorField("edad-nino-" + index);
      document.getElementById("edad-nino-" + index)?.focus();
      return false;
    }
    setError("");
    setErrorField("");
    return true; } function reserveOnline() { if (!validateDates()) return; const url =
      "https://www.booking.com/hotel/mx/virreynal-teziutlan.es.html?checkin=" +
      arrival +
      "&checkout=" +
      departure +
      "&group_adults=" +
      adults +
      "&group_children=" +
      children +
      childAges.map((age) => "&age=" + age).join("") +      "&no_rooms=" +
      rooms + "&sb_price_type=total#availability";
    window.open(url, "_blank", "noopener,noreferrer");
  }

  function reserveWhatsApp() { if (!validateDates()) return; const message = "Hola, quiero reservar. Llegada: " + arrival + ", Salida: " + departure + ", Habitaciones: " + rooms + ", Adultos: " + adults + ", Niños: " + children +
      (Number(children) > 0 ? ", Edades de los niños: " + childAges.join(", ") : "") +
      ", Noches: " +
      nights +
      "."; window.open("https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(message), "_blank", "noopener,noreferrer"); } const labelClass = "mb-2 block text-sm font-semibold tracking-wide text-muted-foreground";
  const fieldClass = "flex min-h-12 items-center border-b border-border bg-background px-3 transition-colors focus-within:border-gold";
  const inputClass = "h-12 w-full min-w-0 bg-transparent text-base text-foreground outline-none";
  const selectClass = "h-12 w-full min-w-0 appearance-none bg-transparent pr-8 text-base text-foreground outline-none";

  return (
    <section id="reserva" aria-labelledby="booking-title" className="relative z-20 mx-auto -mt-8 w-full max-w-7xl scroll-mt-6 px-4 text-card-foreground sm:px-8 md:-mt-28 md:px-12">
      <div className="rounded-2xl border-t-4 border-gold bg-card px-4 py-4 shadow-2xl ring-1 ring-border sm:px-6 sm:py-5">
        <header className="mb-3 flex flex-wrap items-start justify-between gap-3 border-b border-border pb-3">
          <div>          <h2 id="booking-title" className="font-serif text-2xl font-medium sm:text-3xl leading-tight text-foreground text-balance">
            {t("Reserva tu estancia", "Reserve your stay")}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            {t("Elige tus fechas y huéspedes; reserva por WhatsApp o en línea.", "Choose your dates and guests; book by phone or online.")}
          </p>
        </div>
          <p aria-live="polite" className="inline-flex items-center gap-1.5 rounded-full bg-primary px-3 py-1.5 text-xs font-semibold text-gold">
            <Moon className="h-3.5 w-3.5" aria-hidden="true" />
            {nights > 0
              ? t(nights === 1 ? "1 noche" : nights + " noches", nights === 1 ? "1 night" : nights + " nights")
              : t("Selecciona fechas", "Select dates")}
          </p>
        </header>
        <div className="grid grid-cols-2 gap-x-3 gap-y-4 sm:gap-x-4 lg:grid-cols-5">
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
                <select id="ninos" value={children} onChange={(event) => handleChildren(event.target.value)} className={selectClass}>
                  <option value="0">00</option><option value="1">01</option><option value="2">02</option><option value="3">03</option><option value="4">04</option>
                </select>
              </div>
              <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            </div>
          </div>
        </div>
        {Number(children) > 0 && (
          <fieldset className="mt-5 rounded-xl border border-gold/60 bg-gold/10 p-4">
            <legend className="px-1 text-sm font-semibold text-primary">
              {t("Edad de cada niño", "Each child's age")}
            </legend>
            <p className="mb-3 text-xs leading-relaxed text-muted-foreground">
              {t(
                "Booking.com necesita la edad de cada niño; si falta, puede cambiar el número de niños.",
                "Booking.com needs each child's age; without it, it may change the number of children.",
              )}
            </p>
            <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
              {childAges.map((age, index) => (
                <div key={index} className="min-w-0">
                  <label htmlFor={"edad-nino-" + index} className={labelClass}>
                    {t("Edad del niño " + (index + 1), "Age of child " + (index + 1))}
                  </label>
                  <div className="relative">
                    <div className={fieldClass + (errorField === "edad-nino-" + index ? " border-red-600 ring-2 ring-red-600/20" : "")}>
                      <select
                        id={"edad-nino-" + index}
                        value={age}
                        aria-required="true"
                        aria-invalid={errorField === "edad-nino-" + index}
                        onChange={(event) => {
                          const next = [...childAges];
                          next[index] = event.target.value;
                          setChildAges(next);
                          if (errorField === "edad-nino-" + index) {
                            setError("");
                            setErrorField("");
                          }
                        }}
                        className={selectClass}
                      >
                        <option value="">{t("Selecciona", "Select")}</option>
                        {Array.from({ length: 18 }, (_, value) => (
                          <option key={value} value={value}>
                            {value === 0
                              ? t("Menos de 1 año", "Under 1 year old")
                              : value === 1
                                ? t("1 año", "1 year old")
                                : t(value + " años", value + " years old")}
                          </option>
                        ))}
                      </select>
                    </div>
                    <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  </div>
                </div>
              ))}
            </div>
          </fieldset>
        )}
        {Number(rooms) > 3 && (<p className="text-sm font-medium text-[#7a5a12]" role="note">{t("Para grupos de más de 3 habitaciones aplican condiciones especiales; consúltanos antes de reservar.", "Special conditions apply to groups of more than 3 rooms; please ask us before booking.")}</p>)}
          <div className="mt-4 grid gap-3 sm:grid-cols-2"><button type="button" onClick={reserveWhatsApp} className="flex min-h-12 w-full items-center justify-center gap-3 bg-[#101c3d] px-5 py-3 text-center font-semibold text-white shadow-lg transition hover:bg-[#1a2a57] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a84c] focus-visible:ring-offset-2">
            <MessageCircle className="h-5 w-5 shrink-0" />
            <span>{t("Reservar por WhatsApp", "Book by WhatsApp")}</span>
            
          </button>
          <button type="button" onClick={reserveOnline} className="flex min-h-12 w-full items-center justify-center gap-3 bg-[#c9a84c] px-5 py-3 text-center font-semibold text-[#101c3d] shadow-lg transition hover:bg-[#b8973f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#101c3d] focus-visible:ring-offset-2">
            <span>{t("Reservar en línea", "Book online")}</span>
            <span className="text-sm font-medium opacity-80">Booking.com</span>
          </button>
        </div>
      </div>
    </section>
  );
}
