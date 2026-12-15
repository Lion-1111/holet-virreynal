import { useState } from "react";
import { ChevronDown, PhoneCall } from "lucide-react";
 
import { hotel } from "@/lib/hotel";
import { useSiteLanguage } from "@/lib/site-language";

export function BookingBar() {
  const { isEnglish, t } = useSiteLanguage();
  const [arrival, setArrival] = useState("");
  const [departure, setDeparture] = useState("");
  const [adults, setAdults] = useState("2");
  const [children, setChildren] = useState("0");

  return (
    <section aria-labelledby="booking-title" className="border-t-2 border-gold bg-card text-card-foreground shadow-xl">
      <div className="mx-auto max-w-[680px] px-4 py-7 sm:px-8 sm:py-9">
        <header className="mb-6 border-b border-border pb-5">
          <h2 id="booking-title" className="font-serif text-3xl font-medium leading-tight text-foreground text-balance">
            {t("Reserva tu estancia", "Reserve your stay")}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            {t(
              "Elige tus fechas y huéspedes; reserva por teléfono o en línea.",
              "Choose your dates and guests, then confirm by phone.",
            )}
          </p>
        </header>

        <div className="grid grid-cols-2 gap-x-3 gap-y-5 sm:gap-x-6">
          <div className="min-w-0">
            <label htmlFor="llegada" className="mb-2 block text-sm font-semibold tracking-wide text-muted-foreground">
              {t("Llegada", "Arrival")}
            </label>
            <div className="flex min-h-12 items-center border-b border-border bg-background px-3 transition-colors focus-within:border-navy">
              <input
                id="llegada"
                name="llegada"
                type="text"
                value={arrival}
                onChange={(e) => setArrival(e.target.value)}
                placeholder={isEnglish ? "MM/DD/YYYY" : "DD/MM/AAAA"}
                onFocus={(e) => (e.target.type = "date")}
                onBlur={(e) => {
                  if (!e.target.value) e.target.type = "text";
                }}
                required
                className="w-full min-w-0 border-0 bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
              />
            </div>
          </div>

          <div className="min-w-0">
            <label htmlFor="salida" className="mb-2 block text-sm font-semibold tracking-wide text-muted-foreground">
              {t("Salida", "Departure")}
            </label>
            <div className="flex min-h-12 items-center border-b border-border bg-background px-3 transition-colors focus-within:border-navy">
              <input
                id="salida"
                name="salida"
                type="text"
                value={departure}
                onChange={(e) => setDeparture(e.target.value)}
                placeholder={isEnglish ? "MM/DD/YYYY" : "DD/MM/AAAA"}
                onFocus={(e) => (e.target.type = "date")}
                onBlur={(e) => {
                  if (!e.target.value) e.target.type = "text";
                }}
                required
                className="w-full min-w-0 border-0 bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
              />
            </div>
          </div>

          <div className="min-w-0">
            <label htmlFor="adultos" className="mb-2 block text-sm font-semibold tracking-wide text-muted-foreground">
              {t("Adultos", "Adults")}
            </label>
            <div className="flex min-h-12 items-center border-b border-border bg-background px-3 transition-colors focus-within:border-navy">
              <select
                id="adultos"
                name="adultos"
                value={adults}
                onChange={(e) => setAdults(e.target.value)}
                className="w-full cursor-pointer appearance-none border-0 bg-transparent text-center text-base text-foreground outline-none"
              >
                <option value="1">01</option>
                <option value="2">02</option>
                <option value="3">03</option>
                <option value="4">04</option>
                <option value="5">05</option>
                <option value="6">06</option>
              </select>
              <ChevronDown className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
            </div>
          </div>

          <div className="min-w-0">
            <label htmlFor="ninos" className="mb-2 block text-sm font-semibold tracking-wide text-muted-foreground">
              {t("Niños", "Children")}
            </label>
            <div className="flex min-h-12 items-center border-b border-border bg-background px-3 transition-colors focus-within:border-navy">
              <select
                id="ninos"
                name="ninos"
                value={children}
                onChange={(e) => setChildren(e.target.value)}
                className="w-full cursor-pointer appearance-none border-0 bg-transparent text-center text-base text-foreground outline-none"
              >
                <option value="0">00</option>
                <option value="1">01</option>
                <option value="2">02</option>
                <option value="3">03</option>
                <option value="4">04</option>
              </select>
              <ChevronDown className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
            </div>
          </div>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <a
            href={hotel.reservationPhoneHref}
            className="flex min-h-16 items-center justify-center gap-3 bg-primary px-4 py-3 text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            <PhoneCall className="size-4 shrink-0" aria-hidden="true" />
            <span className="flex flex-col items-start leading-snug">
              <span className="text-sm font-semibold tracking-wide">
                {t("Reservar por teléfono", "Reserve by phone")}
              </span>
            </span>
          </a>
          <a href={"https://www.booking.com/hotel/mx/virreynal-teziutlan.es.html" + (arrival && departure ? "?checkin=" + arrival + "&checkout=" + departure + "&group_adults=" + adults + "&group_children=" + children + "&no_rooms=1" : "")} target="_blank" rel="noreferrer" className="flex min-h-16 w-full items-center justify-center gap-3 bg-[#c9a84c] px-5 py-3 text-center font-semibold text-[#101c3d] shadow-lg transition hover:bg-[#b8973f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#101c3d] focus-visible:ring-offset-2"><span>{t("Reservar en línea", "Book online")}</span><span className="text-sm font-medium opacity-80">Booking.com</span></a>{null}
        </div>

      </div>
    </section>
  );
}
