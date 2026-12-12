export const hotel = {
  name: "Hotel & Suites Virreynal",
  city: "Teziutlán, Puebla",
  address: "Av. Miguel Hidalgo 802, Centro, Teziutlán, Puebla, C.P. 73800",
  phone: "+52 231 312 0174",
  phoneHref: "tel:+522313120174",
  phone2: "(231) 312 24 84",
  phone2Href: "tel:+522313122484",
  email: "hotelsuitesvirreynal@hotmail.com",
  hours: "Lunes a domingo, 8:00 a 21:00",
  instagram: "https://www.instagram.com/hotelvirreynal_amaranto",
  instagramHandle: "@hotelvirreynal_amaranto",
  facebook: "https://www.facebook.com/1962436987406198",
  tripadvisor: "https://www.tripadvisor.com/4398617",
  maps: "https://www.google.com/maps/place/Hotel+%26+Suites+Virreynal/@19.8162114,-97.3604926,17z",
  mapEmbed: "https://www.google.com/maps?q=19.81621768,-97.36053181&z=17&output=embed",
  rating: "4.1",
  reviews: 158,
  checkIn: "15:00",
  checkOut: "13:00",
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
  "Estacionamiento gratis",
  "WiFi gratis en todo el hotel",
  "Recepción y seguridad 24 horas",
  "Servicio a la habitación",
  "Guardaequipaje y cuarto familiar",
  "Salón de eventos y banquetes",
  "Tours y club nocturno",
  "Idiomas: español e inglés",
];

export const hotelRestrictions = ["Sin elevador", "No acepta mascotas"];

export const hotelPolicies = [
  "Entrada (check-in) desde las 15:00 h",
  "Salida (check-out) hasta las 13:00 h",
  "Se requiere identificación con foto y tarjeta al registrarse",
  "Menores de 18 años solo acompañados de padre o tutor",
  "No se permiten fiestas tipo despedida de soltero/a",
  "Cancelación y prepago varían según la tarifa contratada",
];

export const extraRoomTypes = [
  {
    name: "Habitación Individual",
    beds: "1 cama individual",
    features: "Baño privado · TV pantalla plana · WiFi gratis",
  },
  {
    name: "Habitación Triple Básica",
    beds: "1 cama matrimonial + 1 cama queen",
    features: "50 m² · Hasta 3 adultos · Baño privado · TV · WiFi",
  },
  {
    name: "Habitación Doble / Twin Deluxe",
    beds: "1 cama matrimonial + 1 cama queen",
    features: "Baño privado · TV pantalla plana · WiFi gratis",
  },
  {
    name: "Habitación Triple Deluxe",
    beds: "1 cama matrimonial + 1 cama queen",
    features: "Balcón · Baño privado · TV · WiFi gratis",
  },
  {
    name: "Habitación Cuádruple Deluxe",
    beds: "1 cama matrimonial + 1 cama queen",
    features: "Balcón y terraza · Baño privado · TV · WiFi gratis",
  },
  {
    name: "Suite Doble Estándar",
    beds: "2 camas dobles",
    features: "Balcón · Aire acondicionado · Baño privado · TV · WiFi gratis",
  },
];

export function reservationMailto(
  details?: string,
  subjectText = "Solicitud de reservación - Hotel Virreynal",
) {
  const subject = encodeURIComponent(subjectText);
  const body = encodeURIComponent(
    details ?? "Hola, me gustaría consultar disponibilidad y tarifas.",
  );
  return `mailto:${hotel.email}?subject=${subject}&body=${body}`;
}
