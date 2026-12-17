import { createFileRoute } from "@tanstack/react-router";
import { LegalPage, type LegalSection } from "@/components/site/legal-page";
import { media } from "@/lib/media";

const sections: LegalSection[] = [
  {
    title: "Responsable del tratamiento",
    paragraphs: [
      "Hotel Suites Virreynal, con domicilio en Av. Miguel Hidalgo 802, Centro, Teziutlán, Puebla, C.P. 73800, es responsable del tratamiento de los datos personales que recaba de sus huéspedes, visitantes y usuarios de este sitio web, conforme a la Ley Federal de Protección de Datos Personales en Posesión de los Particulares (LFPDPPP) y demás normativa mexicana aplicable.",
      "Para cualquier asunto relacionado con este aviso o con sus datos personales puede escribir a hotelsuitesvirreynal@hotmail.com, llamar al +52 231 312 0174 o contactarnos por WhatsApp al +52 231 138 0551.",
    ],
  },
  {
    title: "Datos personales que tratamos",
    paragraphs: [
      "Según el canal que utilice y el servicio que solicite, podemos tratar las siguientes categorías de datos:",
    ],
    bullets: [
      "Datos de contacto e identificación: nombre, correo electrónico, teléfono y los datos de la identificación oficial que presente al registrarse.",
      "Datos de reserva y estancia: fechas de llegada y salida, tipo de habitación, número de huéspedes, solicitudes especiales y comunicaciones relacionadas con su reserva.",
      "Datos de pago: los datos de su tarjeta de crédito o débito y de la operación que nos proporcione al registrarse, garantizar o pagar su reserva o estancia, tratados a través de los proveedores de pago correspondientes.",
      "Datos de facturación: los datos fiscales y de contacto que usted nos proporcione cuando solicite una factura.",
      "Preferencias: preferencias de estancia y de comunicación que usted nos indique voluntariamente.",
      "Datos de navegación necesarios: dirección IP, tipo de dispositivo y navegador, páginas visitadas en este sitio y la información técnica necesaria para su funcionamiento y seguridad.",
      "Imágenes de videovigilancia: imágenes captadas por cámaras de seguridad ubicadas fuera del alojamiento y en zonas comunes, con fines de seguridad de las personas y de los bienes.",
    ],
  },
  {
    title: "Datos sensibles",
    paragraphs: [
      "No solicitamos datos personales sensibles a través de este sitio web. Le pedimos que no nos envíe por la web información sobre su salud, creencias, origen étnico, opiniones políticas u otros datos sensibles. Si alguna necesidad de su estancia requiere comunicarnos información de este tipo, hágalo directamente con recepción para que podamos atenderla con el cuidado debido.",
    ],
  },
  {
    title: "Finalidades primarias",
    paragraphs: [
      "Tratamos sus datos personales para las finalidades necesarias para prestarle el servicio:",
    ],
    bullets: [
      "Gestionar, confirmar, modificar o cancelar su reserva y prestarle el servicio de alojamiento.",
      "Realizar su registro de entrada y salida, verificar su identidad y atender sus solicitudes durante la estancia.",
      "Procesar pagos, cargos por cancelación o no presentación cuando procedan, y emitir facturas.",
      "Comunicarnos con usted sobre su reserva, su estancia o cualquier incidencia relacionada.",
      "Proteger la seguridad de huéspedes, visitantes, personal e instalaciones, y prevenir fraudes o usos indebidos.",
      "Cumplir obligaciones legales, fiscales y de seguridad que nos sean aplicables.",
    ],
  },
  {
    title: "Finalidades promocionales",
    paragraphs: [
      "Solo con su consentimiento utilizaremos sus datos de contacto para enviarle promociones, ofertas o novedades de Hotel Suites Virreynal. Negarse a recibir comunicaciones promocionales, o retirar su consentimiento, no afectará en modo alguno su reserva ni la prestación del servicio.",
    ],
  },
  {
    title: "Transferencias de datos",
    paragraphs: [
      "Podemos compartir sus datos únicamente cuando sea necesario para las finalidades descritas en este aviso:",
    ],
    bullets: [
      "Con Booking.com y otras plataformas de reserva que usted utilice para reservar con nosotros, en la medida necesaria para gestionar su reserva; dichas plataformas tratan sus datos también conforme a sus propios avisos de privacidad.",
      "Con proveedores que nos apoyan en la operación, como servicios tecnológicos, de pago, facturación o seguridad, obligados a proteger sus datos y a usarlos solo para el servicio que nos prestan.",
      "Con WhatsApp (Meta), cuando usted elige contactarnos o reservar por ese canal: se comparten los datos que usted envíe en la conversación y los necesarios para atender su solicitud, conforme a las políticas de Meta.",
      "Con Google Maps, cuando usted utiliza el mapa o la opción de cómo llegar: Google puede tratar datos como su ubicación, dirección IP y datos del dispositivo, conforme a sus propias políticas.",
      "Con autoridades competentes cuando una ley o un requerimiento válido así lo exija.",
    ],
  },
  {
    title: "No venta de datos",
    paragraphs: [
      "Hotel Suites Virreynal no vende ni alquila sus datos personales a terceros con fines comerciales.",
    ],
  },
  {
    title: "Cookies",
    paragraphs: [
      "Este sitio utiliza cookies y tecnologías similares necesarias para su funcionamiento, su seguridad y para recordar preferencias básicas, como el idioma. Puede configurar su navegador para bloquear o eliminar cookies; tenga en cuenta que hacerlo puede afectar el funcionamiento de algunas partes del sitio.",
    ],
  },
  {
    title: "Derechos ARCO y revocación del consentimiento",
    paragraphs: [
      "Usted tiene derecho a acceder a sus datos personales, rectificarlos cuando sean inexactos o incompletos, cancelarlos cuando considere que no se requieren para alguna finalidad de este aviso, y oponerse a su tratamiento para fines específicos (derechos ARCO). También puede revocar el consentimiento que nos haya otorgado, en los casos en que la ley lo permita.",
      "Para ejercer estos derechos, envíe su solicitud al correo hotelsuitesvirreynal@hotmail.com indicando en el asunto que se trata de una solicitud ARCO. Su solicitud debe incluir:",
    ],
    bullets: [
      "Su nombre completo y un correo electrónico u otro medio para comunicarle la respuesta.",
      "Copia de una identificación oficial vigente; si actúa mediante representante, también el documento que acredite la representación y la identificación del representante.",
      "La descripción clara y precisa del derecho que desea ejercer y de los datos personales respecto de los cuales busca ejercerlo.",
      "En solicitudes de rectificación, las modificaciones a realizar y la documentación que sustente su petición.",
      "Cualquier otro elemento que facilite localizar sus datos, como las fechas de su reserva o estancia.",
    ],
  },
  {
    title: "Plazos y respuesta",
    paragraphs: [
      "Responderemos su solicitud en los plazos previstos por la LFPDPPP y, cuando resulte procedente, la haremos efectiva en los términos de la misma ley. El ejercicio de los derechos ARCO es gratuito, salvo los gastos de envío o reproducción que la ley permita cobrar.",
    ],
  },
  {
    title: "Limitación del uso promocional",
    paragraphs: [
      "Si no desea recibir promociones u ofertas, puede solicitarlo en cualquier momento escribiendo a hotelsuitesvirreynal@hotmail.com, respondiendo a cualquiera de nuestros mensajes promocionales o contactándonos por teléfono o WhatsApp. Atenderemos su solicitud y dejaremos de usar sus datos con fines promocionales.",
    ],
  },
  {
    title: "Seguridad y conservación",
    paragraphs: [
      "Aplicamos medidas de seguridad administrativas, técnicas y físicas razonables para proteger sus datos personales contra daño, pérdida, alteración, destrucción o uso no autorizado. Conservamos los datos solo durante el tiempo necesario para cumplir las finalidades de este aviso y las obligaciones legales aplicables.",
    ],
  },
  {
    title: "Cambios a este aviso",
    paragraphs: [
      "Podemos actualizar este aviso de privacidad cuando cambien nuestros servicios, nuestros procesos o la normativa aplicable. Publicaremos la versión vigente en esta misma página, por lo que le recomendamos revisarla periódicamente.",
    ],
  },
];

export const Route = createFileRoute("/aviso-de-privacidad")({
  head: () => ({
    meta: [
      { title: "Aviso de privacidad | Hotel Suites Virreynal" },
      {
        name: "description",
        content:
          "Aviso de privacidad de Hotel Suites Virreynal en Teziutlán, Puebla: datos que tratamos, finalidades, transferencias, cookies y derechos ARCO conforme a la LFPDPPP.",
      },
      { property: "og:title", content: "Aviso de privacidad | Hotel Suites Virreynal" },
      {
        property: "og:description",
        content:
          "Conozca cómo Hotel Suites Virreynal trata y protege sus datos personales y cómo ejercer sus derechos ARCO.",
      },
    ],
  }),
  component: AvisoDePrivacidadPage,
});

function AvisoDePrivacidadPage() {
  return (
    <LegalPage
      eyebrow="Privacidad"
      title="Aviso de privacidad"
      lead="Cómo tratamos y protegemos sus datos personales en Hotel Suites Virreynal, conforme a la LFPDPPP."
      image={media.fachada}
      imageAlt="Fachada de Hotel Suites Virreynal"
      sections={sections}
      relatedHref="/terminos-y-condiciones"
      relatedLabel="Ver términos y condiciones"
    />
  );
}
