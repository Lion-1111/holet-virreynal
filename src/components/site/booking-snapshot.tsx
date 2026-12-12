import { AlertTriangle, BedDouble, CalendarDays, Clock3, Info, Phone, Users } from "lucide-react";
import { hotel, reservationMailto } from "@/lib/hotel";
import { useSiteLanguage } from "@/lib/site-language";

const platformPrices = [
  {
    name: "Tripening Hotels",
    total: "$1,149",
    detail: "Cancelación gratuita hasta el 22 de diciembre.",
    best: true,
  },
  {
    name: "Agoda",
    total: "$1,153",
    detail: "Desayuno incluido · cancelación gratuita hasta el 22 de diciembre.",
  },
  {
    name: "Booking.com",
    total: "$1,153",
    detail: "Desayuno y WiFi gratis · cancelación hasta las 18:00 del 23 de diciembre.",
  },
  {
    name: "Priceline",
    total: "$1,153",
    detail: "Desayuno, WiFi y estacionamiento gratis · reembolsable hasta el 23 a las 17:59.",
  },
];

export function BookingSnapshot() {
  const { t } = useSiteLanguage();

  return (
    <section
      className="border-y border-border bg-card py-16 sm:py-20"
      aria-labelledby="booking-snapshot-title"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <div className="max-w-3xl">
          <p className="eyebrow text-terracotta">
            {t("Consulta de plataformas", "Booking platform snapshot")}
          </p>
          <h2 id="booking-snapshot-title" className="mt-4 text-balance text-4xl sm:text-5xl">
            {t(
              "Tarifas observadas para el 23–24 de diciembre",
              "Rates observed for December 23–24",
            )}
          </h2>
          <p className="mt-5 max-w-2xl leading-relaxed text-muted-foreground">
            {t(
              "Comparativa consultada el 9 de diciembre de 2026 para una noche, una habitación y dos adultos. Son precios de referencia, no disponibilidad en vivo; pueden cambiar al reservar.",
              "Checked on December 9, 2026 for one night, one room, and two adults. These are reference prices, not live availability; they may change at booking.",
            )}
          </p>
        </div>

        <div className="mt-9 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {platformPrices.map((platform) => (
            <article
              key={platform.name}
              className={`border p-5 ${platform.best ? "border-gold bg-navy text-primary-foreground" : "border-border bg-background"}`}
            >
              {platform.best && (
                <span className="eyebrow text-gold">
                  {t("Total más bajo visto", "Lowest observed total")}
                </span>
              )}
              <h3
                className={`mt-1 text-lg font-medium ${platform.best ? "text-primary-foreground" : "text-foreground"}`}
              >
                {platform.name}
              </h3>
              <p
                className={`mt-3 font-serif text-4xl ${platform.best ? "text-gold" : "text-navy"}`}
              >
                {platform.total} <span className="font-sans text-sm">MXN</span>
              </p>
              <p
                className={`mt-2 text-sm leading-relaxed ${platform.best ? "text-primary-foreground/75" : "text-muted-foreground"}`}
              >
                {t(
                  platform.detail,
                  platform.name === "Tripening Hotels"
                    ? "Free cancellation through December 22."
                    : platform.name === "Agoda"
                      ? "Breakfast included · free cancellation through December 22."
                      : platform.name === "Booking.com"
                        ? "Free breakfast and WiFi · cancellation through December 23."
                        : "Breakfast, WiFi, and parking included · refundable through December 23 at 17:59.",
                )}
              </p>
              <p
                className={`mt-3 border-t pt-3 text-xs ${platform.best ? "border-primary-foreground/20 text-primary-foreground/60" : "border-border text-muted-foreground"}`}
              >
                {t("Total de la noche · MXN", "One-night total · MXN")}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          <article className="border border-border bg-background p-5 sm:p-7">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="eyebrow text-terracotta">
                  {t(
                    "Disponible en las fichas consultadas",
                    "Listed as available in the checked listings",
                  )}
                </p>
                <h3 className="mt-2 text-3xl">
                  {t("Habitación Triple Básica", "Basic Triple Room")}
                </h3>
              </div>
              <BedDouble className="size-6 text-gold" aria-hidden="true" />
            </div>
            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">
              <span className="flex items-center gap-2">
                <Users className="size-4 text-gold" aria-hidden="true" />
                {t(
                  "Hasta 3 personas en Agoda/Priceline; Booking la limita a 2",
                  "Up to 3 guests on Agoda/Priceline; Booking limits it to 2",
                )}
              </span>
              <span className="flex items-center gap-2">
                <BedDouble className="size-4 text-gold" aria-hidden="true" />
                {t("1 cama matrimonial + 1 cama Queen", "1 double bed + 1 Queen bed")}
              </span>
              <span className="flex items-center gap-2">
                <Info className="size-4 text-gold" aria-hidden="true" />
                50 m²
              </span>
            </div>
            <ul className="mt-5 space-y-3 border-t border-border pt-5 text-sm leading-relaxed text-muted-foreground">
              <li>
                <b className="text-foreground">Agoda:</b>{" "}
                {t(
                  "$969 MXN/noche para 2 adultos o $989 para 3, antes de impuestos. Desayuno incluido; pago en el hotel.",
                  "$969 MXN/night for 2 adults or $989 for 3, before taxes. Breakfast included; pay at the hotel.",
                )}
              </li>
              <li>
                <b className="text-foreground">Booking.com:</b>{" "}
                {t(
                  "$1,153 MXN total ($969 + $184 de impuestos y cargos); máximo 2 personas.",
                  "$1,153 MXN total ($969 + $184 taxes and fees); maximum 2 guests.",
                )}
              </li>
              <li>
                <b className="text-foreground">Priceline:</b>{" "}
                {t(
                  "$1,153 MXN total con impuestos; hasta 3 personas.",
                  "$1,153 MXN total including taxes; up to 3 guests.",
                )}
              </li>
              <li>
                <b className="text-foreground">Tripening:</b>{" "}
                {t(
                  "$1,149 MXN total, el precio menor observado.",
                  "$1,149 MXN total, the lowest observed price.",
                )}
              </li>
            </ul>
            <details className="mt-5 border-t border-border pt-4 text-sm leading-relaxed text-muted-foreground">
              <summary className="cursor-pointer font-medium text-foreground">
                {t(
                  "Condiciones, servicios y fotos de las fichas",
                  "Listing terms, amenities, and photos",
                )}
              </summary>
              <ul className="mt-3 space-y-2">
                <li>
                  {t(
                    "Agoda: cancelación gratis antes del 23 de diciembre; cancelar el día de llegada o no presentarse puede generar un cargo del 100%. El hotel cobra al llegar.",
                    "Agoda: free cancellation before December 23; cancelling on arrival day or not showing up may incur a 100% charge. Pay at the hotel on arrival.",
                  )}
                </li>
                <li>
                  {t(
                    "Booking.com: cancelación gratis antes de las 18:00 del 23; sin prepago y sin tarjeta de crédito para reservar.",
                    "Booking.com: free cancellation before 18:00 on December 23; no prepayment or credit card required to book.",
                  )}
                </li>
                <li>
                  {t(
                    "Priceline: reembolso completo hasta las 17:59 del 23; reserva ahora y paga después. Su ficha menciona 3 camas, pero solo enumera 2.",
                    "Priceline: fully refundable through 17:59 on December 23; reserve now, pay later. Its listing mentions 3 beds but only lists 2.",
                  )}
                </li>
                <li>
                  {t(
                    "Servicios atribuidos a esta habitación: baño privado con ducha, aire acondicionado, TV con cable/satélite, teléfono, clóset, vista a la ciudad, agua embotellada, plancha y artículos de aseo.",
                    "Amenities listed for this room: private bathroom with shower, air conditioning, cable/satellite TV, telephone, closet, city view, bottled water, iron, and toiletries.",
                  )}
                </li>
                <li>
                  {t(
                    "Las fotos de las plataformas no son específicas: Agoda muestra la recepción y Booking/Priceline repiten una misma foto de habitación.",
                    "Platform photos are not room-specific: Agoda shows the reception, while Booking/Priceline reuse the same room photo.",
                  )}
                </li>
              </ul>
            </details>
            <p className="mt-5 flex items-start gap-2 border-t border-border pt-4 text-sm leading-relaxed text-muted-foreground">
              <Info className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" />
              {t(
                "Agoda, Booking y Priceline indicaban una habitación disponible al consultar. Trip.com no mostraba habitaciones ni precios para esas fechas. Las condiciones de cancelación dependen de la tarifa; verifica el total final antes de pagar.",
                "Agoda, Booking, and Priceline showed one room available when checked. Trip.com showed no rooms or rates for these dates. Cancellation terms depend on the rate; confirm the final total before payment.",
              )}
            </p>
          </article>

          <article className="border border-border bg-background p-5 sm:p-7">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="eyebrow text-terracotta">
                  {t("La ocupación no coincide entre fuentes", "Occupancy differs by source")}
                </p>
                <h3 className="mt-2 text-3xl">{t("Habitación Deluxe", "Deluxe Room")}</h3>
              </div>
              <AlertTriangle className="size-6 text-terracotta" aria-hidden="true" />
            </div>
            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">
              <span className="flex items-center gap-2">
                <Users className="size-4 text-gold" aria-hidden="true" />
                60 m² · 1 cama individual + 1 matrimonial
              </span>
            </div>
            <ul className="mt-5 space-y-3 border-t border-border pt-5 text-sm leading-relaxed text-muted-foreground">
              <li>
                <b className="text-foreground">Booking.com:</b>{" "}
                {t(
                  "$821 MXN total, pero la tarifa consultada era solo para 1 persona aunque la búsqueda fuera para 2.",
                  "$821 MXN total, but the checked rate was for 1 guest even though the search was for 2.",
                )}
              </li>
              <li>
                <b className="text-foreground">Agoda:</b>{" "}
                {t(
                  "No aparecía a la venta para estas fechas.",
                  "Not listed for sale on these dates.",
                )}
              </li>
              <li>
                <b className="text-foreground">Priceline:</b>{" "}
                {t("Agotada al momento de la consulta.", "Sold out when checked.")}
              </li>
              <li>
                <b className="text-foreground">Sitio oficial:</b>{" "}
                {t(
                  "La describe para hasta 2 personas, pero la tarifa se solicita por teléfono.",
                  "Described for up to 2 guests, but the rate must be requested by phone.",
                )}
              </li>
            </ul>
            <p className="mt-5 flex items-start gap-2 border-t border-border pt-4 text-sm leading-relaxed text-muted-foreground">
              <AlertTriangle
                className="mt-0.5 size-4 shrink-0 text-terracotta"
                aria-hidden="true"
              />
              {t(
                "No compares la tarifa de Booking como si cubriera a dos huéspedes: confirma la ocupación directamente con el hotel.",
                "Do not assume the Booking rate covers two guests: confirm occupancy directly with the hotel.",
              )}
            </p>
          </article>
        </div>

        <div className="mt-6 flex flex-col gap-4 border border-gold/40 bg-background p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div className="flex items-start gap-3">
            <CalendarDays className="mt-1 size-5 shrink-0 text-gold" aria-hidden="true" />
            <div>
              <h3 className="font-medium">{t("Antes de reservar", "Before booking")}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                {t(
                  "Trip.com muestra horarios distintos (entrada desde 14:00 y salida antes de 12:00) y otro teléfono (+52 231 138 0551). El contacto oficial indica 15:00, 13:00 y +52 231 312 0174. Confirma horario, ocupación y tarifa vigente con el hotel.",
                  "Trip.com lists different hours (check-in from 14:00 and check-out before 12:00) and another phone number (+52 231 138 0551). The official contact lists 15:00, 13:00, and +52 231 312 0174. Confirm hours, occupancy, and current rates with the hotel.",
                )}
              </p>
            </div>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3 sm:justify-end">
            <a
              href={reservationMailto()}
              className="inline-flex min-h-11 items-center justify-center gap-2 bg-navy px-4 py-3 text-sm text-primary-foreground transition-colors hover:bg-gold hover:text-navy"
            >
              {t("Pedir tarifa actual", "Request current rate")}
            </a>
            <a
              href={hotel.phoneHref}
              className="inline-flex min-h-11 items-center justify-center gap-2 border border-border px-4 py-3 text-sm text-foreground transition-colors hover:border-gold"
            >
              <Phone className="size-4" aria-hidden="true" />
              {t("Llamar", "Call")}
            </a>
          </div>
        </div>
        <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-muted-foreground">
          <Clock3 className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
          {t(
            "Fuente: Agoda, Booking.com, Priceline, Trip.com y Google Hoteles (Tripening). Consulta del 9 de diciembre de 2026. El hotel no publica tarifas en su sitio oficial.",
            "Sources: Agoda, Booking.com, Priceline, Trip.com, and Google Hotels (Tripening). Checked December 9, 2026. The hotel's official site does not publish rates.",
          )}
        </p>
        <nav
          aria-label={t("Fuentes consultadas", "Sources checked")}
          className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm"
        >
          <a
            href="https://www.agoda.com/es-es/hotel-virreynal-h47949513/hotel/all/teziutlan-mx.html"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-4"
          >
            Agoda
          </a>
          <a
            href="https://www.booking.com/hotel/mx/virreynal-teziutlan.es.html"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-4"
          >
            Booking.com
          </a>
          <a
            href="https://www.priceline.com/relax/at/243487804/from/20261223/to/20261224/rooms/1"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-4"
          >
            Priceline
          </a>
          <a
            href="https://www.trip.com/hotels/detail/?cityEnName=Teziutlan&cityId=76030&hotelId=28792141"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-4"
          >
            Trip.com
          </a>
          <a
            href="https://www.hotelsuitesvirreynal.com.mx/habitaciones"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-4"
          >
            {t("Sitio oficial", "Official site")}
          </a>
        </nav>
      </div>
    </section>
  );
}
