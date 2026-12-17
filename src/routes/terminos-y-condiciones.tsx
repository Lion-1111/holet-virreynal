import { createFileRoute } from "@tanstack/react-router";
import { LegalPage, type LegalSection } from "@/components/site/legal-page";
import { media } from "@/lib/media";

const sections: LegalSection[] = [
  {
    title: "Objeto y aceptación",
    paragraphs: [
      "Estos términos y condiciones regulan el uso de este sitio web y la reserva y estancia en Hotel Suites Virreynal, con domicilio en Av. Miguel Hidalgo 802, Centro, Teziutlán, Puebla, C.P. 73800. Puede contactarnos en hotelsuitesvirreynal@hotmail.com, al teléfono +52 231 312 0174 o por WhatsApp al +52 231 138 0551.",
      "Al utilizar este sitio o realizar una reserva acepta estos términos. Si reserva a través de Booking.com u otra plataforma, también serán aplicables las condiciones de esa plataforma y las condiciones particulares de la tarifa que elija, que le mostraremos o confirmaremos durante el proceso de reserva.",
    ],
  },
  {
    title: "Reservas y confirmación",
    bullets: [
      "Una reserva solo se considera confirmada cuando reciba la confirmación correspondiente, con su número o referencia de reserva. El envío de una solicitud, por sí solo, no garantiza la habitación.",
      "Todas las reservas están sujetas a disponibilidad en el momento de confirmarse.",
      "Usted es responsable de que los datos de la reserva sean correctos y completos, incluidas las fechas, el número de huéspedes y sus datos de contacto.",
      "Las solicitudes especiales están sujetas a disponibilidad y solo se consideran garantizadas si se confirman expresamente por escrito.",
        "Para grupos de más de 3 habitaciones aplican condiciones especiales, que se informarán y acordarán antes de confirmar la reserva.",
    ],
  },
  {
    title: "Precios e impuestos",
    bullets: [
      "Los precios publicados en este sitio son de referencia, se expresan en pesos mexicanos (MXN) y no incluyen impuestos, salvo que la tarifa indique expresamente otra cosa.",
      "A los precios se les añade el 16 % de IVA y el 3 % de impuesto municipal, conforme a la normativa aplicable.",
      "Las tarifas pueden variar según la fecha, la ocupación, el tipo de habitación y la disponibilidad. El precio y las condiciones aplicables a su reserva serán los que consten en su confirmación.",
      "El desayuno americano está incluido; su horario se informa en recepción.",
    ],
  },
  {
    title: "Cancelación y no presentación",
    paragraphs: [
      "En las tarifas flexibles reservadas a través de Booking.com rigen las siguientes condiciones:",
    ],
    bullets: [
      "Cancelación gratuita hasta las 18:00 (hora local de Teziutlán) del día de llegada.",
      "Si cancela después de esa hora, se cargará el importe total de la estancia.",
      "Si no se presenta (no show), se cargará el importe total de la estancia.",
    ],
  },
  {
    title: "Otras tarifas y modificaciones",
    paragraphs: [
      "Las tarifas distintas de las flexibles de Booking.com se rigen por las condiciones de cancelación, modificación y pago mostradas al reservar y recogidas en su confirmación. Cualquier modificación de una reserva está sujeta a disponibilidad y a las condiciones de la tarifa contratada, y puede implicar un ajuste de precio.",
    ],
  },
  {
    title: "Pago",
    bullets: [
      "En las tarifas flexibles de Booking.com no se requiere pago por adelantado.",
      "El pago de la estancia se realiza en el alojamiento. Aceptamos American Express, Visa, Mastercard y efectivo.",
      "Al registrarse deberá presentar una identificación oficial con foto y una tarjeta de crédito.",
    ],
  },
  {
    title: "Entrada, salida y recepción",
    bullets: [
      "La entrada (check-in) es de 15:00 a 16:00. Le pedimos que nos avise de su hora de llegada para preparar su registro.",
      "La salida (check-out) es de 12:00 a 13:00.",
      "La recepción está abierta las 24 horas.",
    ],
  },
  {
    title: "Niños y menores de edad",
    bullets: [
      "Los niños de cualquier edad son bienvenidos.",
      "No disponemos de cunas ni de camas supletorias.",
      "Los menores de 18 años solo pueden alojarse acompañados por su padre, madre o tutor.",
    ],
  },
  {
    title: "Normas de convivencia",
    bullets: [
      "No se admiten mascotas, salvo animales de asistencia conforme a la legislación aplicable.",
      "No se permiten despedidas de soltero/a ni fiestas similares. Los eventos se realizan en el salón del hotel, con reserva previa y conforme a las condiciones acordadas.",
      "No se permite fumar dentro del alojamiento, salvo en la zona destinada a ello.",
      "Le pedimos respetar el descanso de los demás huéspedes y las indicaciones del personal del hotel.",
    ],
  },
  {
    title: "Estacionamiento y WiFi",
    paragraphs: [
      "Disponemos de estacionamiento privado gratuito, sin necesidad de reservar, sujeto a disponibilidad. El WiFi es gratuito en todo el hotel y en las habitaciones.",
    ],
  },
  {
    title: "Daños y conducta",
    paragraphs: [
      "El huésped es responsable de los daños que él o sus acompañantes causen a la habitación, al mobiliario o a las instalaciones, y podrá tener que asumir el coste de su reparación o reposición. Ante conductas que pongan en riesgo la seguridad o el descanso de otras personas, o que incumplan estos términos, el hotel podrá pedir al huésped que abandone el alojamiento, sin perjuicio de los cargos que procedan por la estancia y por los daños ocasionados.",
    ],
  },
  {
    title: "Objetos olvidados",
    paragraphs: [
      "Si olvida algún objeto en el hotel, contacte con recepción, por correo electrónico o por teléfono lo antes posible. Para entregarle un objeto olvidado podremos pedirle que se identifique y que describa el objeto. Los objetos se resguardarán durante un tiempo razonable según su naturaleza y conforme a la normativa aplicable.",
    ],
  },
  {
    title: "Enlaces y plataformas externas",
    paragraphs: [
      "Este sitio puede contener enlaces a sitios y plataformas de terceros, como Booking.com, WhatsApp o servicios de mapas. No controlamos esos sitios ni somos responsables de su contenido, disponibilidad o condiciones; su uso se rige por los términos y avisos de privacidad de cada tercero.",
    ],
  },
  {
    title: "Propiedad intelectual",
    paragraphs: [
      "Los textos, imágenes, logotipos, el diseño y demás contenidos de este sitio pertenecen a Hotel Suites Virreynal o a sus licenciantes y están protegidos por la normativa de propiedad intelectual. Solo puede utilizarlos para su uso personal y no comercial; cualquier reproducción o uso distinto requiere autorización previa por escrito.",
    ],
  },
  {
    title: "Cambios a estos términos",
    paragraphs: [
      "Podemos actualizar estos términos y condiciones publicando la nueva versión en esta página. Los cambios se aplicarán al uso posterior del sitio y a las reservas realizadas después de su publicación, sin afectar las condiciones ya confirmadas en una reserva, salvo que una norma aplicable exija otra cosa.",
    ],
  },
  {
    title: "Ley aplicable y jurisdicción",
    paragraphs: [
      "Estos términos se rigen por las leyes de los Estados Unidos Mexicanos. Para cualquier controversia derivada de su interpretación o cumplimiento, las partes se someten a los tribunales competentes de Teziutlán, Puebla, salvo que en materia de consumo corresponda una competencia distinta conforme a la normativa aplicable, en cuyo caso se respetarán los derechos irrenunciables del consumidor.",
    ],
  },
];

export const Route = createFileRoute("/terminos-y-condiciones")({
  head: () => ({
    meta: [
      { title: "Términos y condiciones | Hotel Suites Virreynal" },
      {
        name: "description",
        content:
          "Términos y condiciones de Hotel Suites Virreynal en Teziutlán, Puebla: reservas, precios e impuestos, cancelación, pago, entrada y salida, y normas de estancia.",
      },
      { property: "og:title", content: "Términos y condiciones | Hotel Suites Virreynal" },
      {
        property: "og:description",
        content:
          "Consulte las condiciones de reserva y estancia de Hotel Suites Virreynal: cancelación gratuita en tarifas flexibles, pago en el alojamiento y normas del hotel.",
      },
    ],
  }),
  component: TerminosYCondicionesPage,
});

function TerminosYCondicionesPage() {
  return (
    <LegalPage
      eyebrow="Información legal"
      title="Términos y condiciones"
      lead="Condiciones de reserva y estancia en Hotel Suites Virreynal, en Teziutlán, Puebla."
      image={media.fachada}
      imageAlt="Fachada de Hotel Suites Virreynal"
      sections={sections}
      relatedHref="/aviso-de-privacidad"
      relatedLabel="Ver aviso de privacidad"
    />
  );
}
