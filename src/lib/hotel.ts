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
};

export function reservationMailto(details?: string) {
  const subject = encodeURIComponent("Solicitud de reservación - Hotel Virreynal");
  const body = encodeURIComponent(details ?? "Hola, me gustaría consultar disponibilidad y tarifas.");
  return `mailto:${hotel.email}?subject=${subject}&body=${body}`;
}
