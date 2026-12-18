export const hotel = {
  name: "Hotel Suites Virreynal",
  city: "Teziutlán, Puebla",
  address: "Av. Miguel Hidalgo 802, Centro, Teziutlán, Puebla, C.P. 73800",
  phone: "+52 231 312 0174",
  phoneHref: "tel:+522313120174",
  reservationPhone: "+52 231 138 0551",
  reservationPhoneHref: "tel:+522311380551", reservationWhatsAppHref: "https://wa.me/522311380551?text=Hola%2C%20quiero%20reservar%20una%20habitaci%C3%B3n%20en%20Hotel%20%26%20Suites%20Virreynal.%20%C2%BFMe%20confirman%20disponibilidad%20y%20tarifa%3F",
  email: "hotelsuitesvirreynal@hotmail.com",
  hours: "24 horas",
  instagram: "https://www.instagram.com/hotelvirreynal_amaranto",
  instagramHandle: "@hotelvirreynal_amaranto",
  facebook: "https://www.facebook.com/1962436987406198",
  tripadvisor: "https://www.tripadvisor.com/4398617",
  maps: "https://maps.app.goo.gl/zmz4Ctq3EAkpYUaT8",
  mapEmbed: "https://www.google.com/maps?q=Av.%20Miguel%20Hidalgo%20802%2C%20Centro%2C%20Teziutl%C3%A1n%2C%20Puebla%2073800&z=17&hl=es&output=embed",
  rating: "4.1",
  reviews: 158,
  checkIn: "15:00 a 16:00",
  checkOut: "12:00 a 13:00",
  landmark: "A 1 minuto a pie de la Catedral de Teziutlán",
  airport: "Aeropuerto Hermanos Serdán (Puebla), a 128.8 km",
};

export const hotelRatings = [
  {
    source: "Agoda",
    score: "10.0",
    label: "Excepcional",
    detail: "1 reseña verificada · consulta del 9 dic. 2026",
  },
  {
    source: "Booking.com",
    score: "8.7",
    label: "Fabuloso",
    detail: "284 reseñas · parejas 9.5 · consulta del 9 dic. 2026",
  },
  {
    source: "Priceline",
    score: "8.8",
    label: "Muy bueno",
    detail: "4 opiniones · consulta del 9 dic. 2026",
  },
  {
    source: "Trip.com",
    score: "8.6",
    label: "Muy bueno",
    detail: "4 reseñas · consulta del 9 dic. 2026",
  },
  {
    source: "Ubicación",
    score: "9.6",
    label: "Sobre 10",
    detail: "La mejor nota del hotel en Booking.com · consulta del 9 dic. 2026",
  },
];

export const hotelFacilities = [
  "Restaurante, bar y cafetería",
  "Estacionamiento privado gratuito, sin necesidad de reservar",
  "WiFi gratis en todo el hotel y en las habitaciones",
  "Desayuno americano incluido",
  "Recepción y seguridad 24 horas",
  "Servicio a la habitación",
  "Guardaequipaje y cuarto familiar",
  "Salón de eventos y banquetes",
  "Tours y club nocturno",
  "Idiomas: español e inglés",
];

export const hotelRestrictions = ["Sin elevador", "No acepta mascotas"];

export const hotelPolicies = [
  "Entrada (check-in) de 15:00 a 16:00 h",
  "Salida (check-out) de 12:00 a 13:00 h",
  "Se requiere identificación con foto y tarjeta al registrarse",
  "Niños de cualquier edad bienvenidos; sin cunas ni camas supletorias",
  "Menores de 18 años solo acompañados de padre, madre o tutor",
  "No se permiten despedidas de soltero/a ni fiestas similares; los eventos se realizan en el salón con reserva previa",
  "Grupos de más de 3 habitaciones: condiciones especiales",
  "Cancelación y prepago varían según la tarifa contratada",
];

export function reservationMailto(
  details?: string,
  subjectText = "Solicitud de reservación - Hotel Suites Virreynal",
) {
  const subject = encodeURIComponent(subjectText);
  const body = encodeURIComponent(
    details ?? "Hola, me gustaría consultar disponibilidad y tarifas.",
  );
  return `mailto:${hotel.email}?subject=${subject}&body=${body}`;
}
