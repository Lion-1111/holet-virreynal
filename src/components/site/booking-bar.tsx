import { useState } from "react";
import { ArrowUpRight, ChevronDown, PhoneCall } from "lucide-react";
import { Link } from "@tanstack/react-router";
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
              "Elige tus fechas y huéspedes; confirma por teléfono.",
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

        <div className="mt-6 flex flex-col gap-3">
          <a
            href={hotel.reservationPhoneHref}
            className="flex min-h-16 items-center justify-center gap-3 bg-primary px-4 py-3 text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            <PhoneCall className="size-4 shrink-0" aria-hidden="true" />
            <span className="flex flex-col items-start leading-snug">
              <span className="text-sm font-semibold tracking-wide">
                {t("Reservar por teléfono", "Reserve by phone")}
              </span>
              <span className="text-sm text-primary-foreground/80">{hotel.reservationPhone}</span>
            </span>
          </a>
          <Link
            to="/habitaciones"
            className="flex min-h-11 items-center justify-center gap-2 text-sm font-semibold text-foreground transition-colors hover:text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            {t("Ver habitaciones", "View rooms")}
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
        </div>

        <p className="mt-5 flex flex-col items-center gap-1 border-t border-border pt-4 text-center text-sm leading-relaxed text-muted-foreground sm:flex-row sm:justify-center sm:gap-1">
          <span>{t("¿Prefiere llamar a recepción?", "Prefer to call the front desk?")}</span>
          <a
            href={hotel.phoneHref}
            className="whitespace-nowrap font-semibold text-foreground underline decoration-gold underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            {hotel.phone}
          </a>
        </p>
      </div>
    </section>
  );
}
