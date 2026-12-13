import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { hotel, reservationMailto } from "@/lib/hotel";
import { useSiteLanguage } from "@/lib/site-language";

export function BookingBar() {
  const { isEnglish, t } = useSiteLanguage();
  const [arrival, setArrival] = useState("");
  const [departure, setDeparture] = useState("");
  const [adults, setAdults] = useState("2");
  const [children, setChildren] = useState("0");

  const reservationDetails = [
    `${t("Llegada", "Arrival")}: ${arrival || t("Por confirmar", "To be confirmed")}`,
    `${t("Salida", "Departure")}: ${departure || t("Por confirmar", "To be confirmed")}`,
    `${t("Adultos", "Adults")}: ${adults}`,
    `${t("Niños", "Children")}: ${children}`,
  ].join("\n");
  const reservationHref = reservationMailto(
    reservationDetails,
    t("Solicitud de reservación - Hotel Virreynal", "Reservation request - Hotel Virreynal"),
  );

  return (
    <div className="bg-white shadow-2xl">
      <div className="mx-auto max-w-[680px] px-4 py-7 sm:px-8">
        <h2 className="mb-2.5 font-serif text-[22px] font-normal text-[#3d5a73]">
          {t("Reserva tu estancia", "Where would you like to go?")}
        </h2>
        <p className="mb-6.5 border-b border-[#999] pb-3.5 text-[15px] text-[#555] whitespace-nowrap overflow-hidden text-ellipsis">
          Hotel & Suites Virreynal Teziutlán...
        </p>

        <div className="mb-6.5 grid grid-cols-2 gap-4 sm:gap-8">
          <div>
            <label htmlFor="llegada" className="mb-3 block text-[17px] uppercase text-[#5b7d99]">
              {t("Llegada", "Arrival")}
            </label>
            <div className="flex items-center justify-between border-b border-[#777] pb-2">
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
                className="w-full border-0 bg-transparent text-[17px] text-[#444] outline-none"
              />
              <span className="pointer-events-none text-[20px] text-[#5b7d99]">▦</span>
            </div>
          </div>

          <div>
            <label htmlFor="salida" className="mb-3 block text-[17px] uppercase text-[#5b7d99]">
              {t("Salida", "Departure")}
            </label>
            <div className="flex items-center justify-between border-b border-[#777] pb-2">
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
                className="w-full border-0 bg-transparent text-[17px] text-[#444] outline-none"
              />
              <span className="pointer-events-none text-[20px] text-[#5b7d99]">▦</span>
            </div>
          </div>
        </div>

        <div className="mb-6.5 grid grid-cols-2 gap-4 sm:gap-8">
          <div>
            <label htmlFor="adultos" className="mb-3 block text-[17px] uppercase text-[#5b7d99]">
              {t("Adultos", "Adults")}
            </label>
            <div className="flex items-center justify-between border-b border-[#777] pb-2">
              <select
                id="adultos"
                name="adultos"
                value={adults}
                onChange={(e) => setAdults(e.target.value)}
                className="w-full cursor-pointer appearance-none border-0 bg-transparent text-center text-[17px] text-[#444] outline-none"
              >
                <option value="1">01</option>
                <option value="2">02</option>
                <option value="3">03</option>
                <option value="4">04</option>
                <option value="5">05</option>
                <option value="6">06</option>
              </select>
              <span className="pointer-events-none text-[20px] text-[#5b7d99]">⌄</span>
            </div>
          </div>

          <div>
            <label htmlFor="ninos" className="mb-3 block text-[17px] uppercase text-[#5b7d99]">
              {t("Niños*", "Children*")}
            </label>
            <div className="flex items-center justify-between border-b border-[#777] pb-2">
              <select
                id="ninos"
                name="ninos"
                value={children}
                onChange={(e) => setChildren(e.target.value)}
                className="w-full cursor-pointer appearance-none border-0 bg-transparent text-center text-[17px] text-[#444] outline-none"
              >
                <option value="0">00</option>
                <option value="1">01</option>
                <option value="2">02</option>
                <option value="3">03</option>
                <option value="4">04</option>
              </select>
              <span className="pointer-events-none text-[20px] text-[#5b7d99]">⌄</span>
            </div>
          </div>
        </div>

        <div className="mx-auto mt-1.5 grid w-full grid-cols-2 items-center gap-2 sm:grid-cols-[2.3fr_1fr] sm:gap-4">
          <a
            href={reservationHref}
            className="block w-full bg-[#55748f] px-3 py-4 text-center text-[18px] tracking-[3px] text-white transition-colors hover:bg-[#46647c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#55748f] sm:px-5"
          >
            {t("Reservar", "Book now")}
          </a>
          <Link
            to="/habitaciones"
            className="group flex min-h-12 flex-col items-start justify-center gap-2 py-1 text-navy focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy"
          >
            <span
              aria-hidden="true"
              className="h-px w-10 bg-gold transition-all duration-300 group-hover:w-full"
            />
            <span className="whitespace-nowrap text-sm font-semibold tracking-wide transition-colors duration-300 group-hover:text-navy">
              {t("Ver habitaciones", "View rooms")}
            </span>
          </Link>
        </div>
        <p className="mt-5 text-center text-sm text-[#555]">
          {t("¿Prefiere llamar?", "Prefer to call?")}
          <a
            href={hotel.phoneHref}
            className="font-medium text-[#3d5a73] underline underline-offset-4"
          >
            {hotel.phone}
          </a>
        </p>
      </div>
    </div>
  );
}
