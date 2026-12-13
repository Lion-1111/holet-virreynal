import { media } from "./media";

export interface VirreynalRoom {
  id: string;
  number: string;
  name: string;
  priceMxn: number;
  surfaceM2: number;
  guests: number;
  badge?: string;
  bedType: string;
  shortNote: string;
  description: string;
  img: string;
  amenities: string[];
}

export const virreynalRooms: VirreynalRoom[] = [
  {
    id: "doble",
    number: "Hab. 104",
    name: "Habitación Doble",
    priceMxn: 1290,
    surfaceM2: 24,
    guests: 2,
    bedType: "2 camas matrimoniales",
    shortNote: "Ideal para descansar en el corazón de Teziutlán.",
    description:
      "Dos cómodas camas, luz cálida que entra desde el patio colonial y escritorio de trabajo para viajes familiares o de negocios.",
    img: media.galeria09,
    amenities: ["Wi-Fi de alta velocidad", "TV pantalla plana", "Baño privado", "Climatización"],
  },
  {
    id: "queen-superior",
    number: "Hab. 203",
    name: "Habitación Queen Superior",
    priceMxn: 1420,
    surfaceM2: 26,
    guests: 2,
    bedType: "1 cama Queen size",
    shortNote: "Ambiente sereno con vista al corredor de cantera.",
    description:
      "Cama Queen, ropa de cama de algodón fresco y acabados tradicionales que invitan a un descanso tranquilo tras recorrer la ciudad.",
    img: media.galeria14,
    amenities: [
      "Cama Queen",
      "Cafetera en habitación",
      "Escritorio colonial",
      "Amenidades de baño",
    ],
  },
  {
    id: "king-tradicional",
    number: "Hab. 206",
    name: "Habitación King Tradicional",
    priceMxn: 1590,
    surfaceM2: 30,
    guests: 2,
    bedType: "1 cama King size",
    shortNote: "Amplitud y descanso sin prisas.",
    description:
      "Pensada para escapadas en pareja o estancias ejecutivas: cama King, zona de lectura y detalles en madera y hierro forjado.",
    img: media.galeria10,
    amenities: ["Cama King", "Sala de lectura", "Caja de seguridad", "Desayuno opcional"],
  },
  {
    id: "deluxe-balcon",
    number: "Hab. 208",
    name: "Habitación Deluxe con vista",
    priceMxn: 1850,
    surfaceM2: 42,
    guests: 2,
    badge: "Desayuno incluido",
    bedType: "1 cama King size + estancia",
    shortNote: "Nuestra estancia insignia con desayuno bajo el tragaluz.",
    description:
      "La categoría más espaciosa para dos huéspedes: estancia amplia, grandes ventanales y desayuno tradicional incluido en nuestro patio central.",
    img: media.galeria08,
    amenities: ["Desayuno incluido", "Sala independiente", "Cama King", "Prioridad en check-in"],
  },
  {
    id: "suite-virreynal",
    number: "Suite 101",
    name: "Suite Virreynal",
    priceMxn: 2050,
    surfaceM2: 46,
    guests: 3,
    bedType: "1 cama King + sofá cama",
    shortNote: "Espacio de estar independiente en casona histórica.",
    description:
      "Equilibrio entre amplitud y carácter colonial, con sala privada para recibir visitas o disfrutar de una sobremesa tranquila.",
    img: media.galeria04,
    amenities: ["Sala privada", "Hasta 3 huéspedes", "Mesa de trabajo", "Servicio a habitación"],
  },
  {
    id: "suite-duplex",
    number: "Suite 301",
    name: "Suite Dúplex Familiar",
    priceMxn: 2450,
    surfaceM2: 58,
    guests: 5,
    badge: "Hasta 5 personas",
    bedType: "Dos niveles · 2 recámaras",
    shortNote: "Dos plantas conectadas para viajar en familia.",
    description:
      "Nuestra suite de dos niveles ofrece independencia y confort para familias o grupos de hasta cinco huéspedes en pleno centro de Teziutlán.",
    img: media.galeria11,
    amenities: ["Dos niveles", "Hasta 5 personas", "Doble zona de descanso", "Cuna sin costo"],
  },
];

export const editorialStory = {
  eyebrow: "Hotel · Teziutlán, Puebla",
  title: "El descanso virreinal, desde el corazón de la sierra",
  leadParagraphs: [
    "En el Hotel & Suites Virreynal de Teziutlán le ofrecemos la estancia placentera que requiere su viaje de negocios, familiar o de descanso, dentro de una casona colonial llena de historia.",
    "Un lugar donde la tranquilidad del patio con columnas salomónicas, la talavera poblana y el trato cálido de nuestro equipo se funden para consentir sus sentidos desde el primer café de la mañana.",
  ],
  extraParagraphs: [
    "Ubicados sobre la Avenida Miguel Hidalgo, a pocos pasos del Parque Municipal, la Catedral y los principales cafés del centro histórico, conservamos la arquitectura tradicional con habitaciones cómodas y funcionales para todo tipo de viajero.",
    "Ya sea para una reunión familiar bajo el tragaluz, una escapada de fin de semana a la sierra poblana o un viaje de trabajo, nuestro lema sigue intacto: siempre comprometidos con la calidad en el servicio.",
  ],
  slides: [
    { src: media.patioTragaluz, alt: "Patio central con tragaluz del Hotel Virreynal" },
    { src: media.fachada, alt: "Fachada histórica en el centro de Teziutlán" },
    { src: media.salonCantera, alt: "Salón con chimenea de cantera tallada" },
    { src: media.patioEvento, alt: "Columnas salomónicas en el patio del hotel" },
  ],
};

export const galleryBento = [
  {
    category: "Restaurante",
    filterKey: "Restaurante",
    img: media.mesaTalavera,
    alt: "Mesas montadas con talavera poblana",
  },
  {
    category: "Hotel",
    filterKey: "Hotel",
    img: media.galeria01,
    alt: "Vitral e interiores de la casona Virreynal",
  },
  {
    category: "Habitaciones",
    filterKey: "Habitaciones",
    img: media.galeria09,
    alt: "Habitación colonial del Hotel Virreynal",
  },
  {
    category: "Desayuno",
    filterKey: "Restaurante",
    img: media.cafeManana,
    alt: "Café caliente de la sierra bajo el tragaluz",
  },
] as const;

export const hotelSpaces = [
  {
    id: "atencion",
    tab: "Atención personalizada",
    title: "Hospitalidad cercana en cada detalle",
    text: "Desde su llegada en Avenida Miguel Hidalgo hasta sus recomendaciones para recorrer Teziutlán y sus alrededores, nuestro equipo atiende con la calidez que distingue a nuestra casa.",
    img: media.galeria13,
    alt: "Recepción y acceso del Hotel Virreynal",
  },
  {
    id: "desayuno",
    tab: "Desayuno en el patio",
    title: "Mañanas de café serrano y mesa poblana",
    text: "Comience la jornada bajo la luz natural del tragaluz con café recién hecho, platillos calientes de temporada y vajilla de talavera.",
    img: media.desayuno,
    alt: "Desayuno en el patio del hotel",
  },
  {
    id: "teziutlan",
    tab: "Lo mejor de Teziutlán",
    title: "A pasos del centro histórico",
    text: "Salga caminando hacia el Zócalo, la Catedral, el Teatro Victoria o los mercados tradicionales con la tranquilidad de regresar a una casona serena.",
    img: media.fachada,
    alt: "Fachada colonial del Hotel Virreynal en Avenida Hidalgo",
  },
  {
    id: "salones",
    tab: "Salones de cantera",
    title: "Chimeneas talladas y arte de la casa",
    text: "Espacios interiores cálidos ideales para conversar, leer con calma o resguardarse en las tardes de neblina características de Teziutlán.",
    img: media.salonCantera,
    alt: "Chimenea de cantera tallada en el salón",
  },
  {
    id: "eventos",
    tab: "Patio Virreynal",
    title: "Celebraciones bajo columnas salomónicas",
    text: "El patio cubierto acoge desayunos especiales, comuniones, reuniones familiares y noches musicales en un entorno lleno de memoria local.",
    img: media.patioEvento,
    alt: "Celebración en el patio central del hotel",
  },
] as const;

export const hotelServices = [
  {
    id: "turismo",
    title: "Información turística",
    subtitle: "Pregúntenos y le sugerimos rutas en Teziutlán y la sierra",
  },
  {
    id: "taxi",
    title: "Taxi y traslados",
    subtitle: "Gestionamos su taxi seguro desde recepción",
  },
  {
    id: "room-service",
    title: "Servicio a habitación",
    subtitle: "Comodidad total en su estancia · 08:00 a 21:00 h",
  },
  {
    id: "desayuno",
    title: "Desayuno tradicional",
    subtitle: "Empiece bien el día bajo el tragaluz del patio",
  },
  {
    id: "cuna",
    title: "Cuna sin costo",
    subtitle: "Cuna gratuita bajo disponibilidad para estancias en familia",
  },
  {
    id: "tarjeta",
    title: "Paga con tarjeta",
    subtitle: "Aceptamos tarjetas Visa y Mastercard en recepción",
  },
] as const;

export const socialPhotos = [
  { src: media.nocheCantante, alt: "Noche de música en el Hotel Virreynal" },
  { src: media.galeria06, alt: "Detalles arquitectónicos de cantera" },
  { src: media.cafeManana, alt: "Taza de café matutino en el patio" },
  { src: media.escalera, alt: "Escalinata interior colonial" },
] as const;

export const gastronomySections = [
  {
    title: "El desayuno que transforma cómo empieza el día",
    text: "Bajo el gran tragaluz del patio central, nuestras mesas se visten con talavera para recibir la mañana con tranquilidad. Pan dulce recién horneado, fruta de estación y café aromático de la región serrana.",
    hours: "Lunes a domingo · 08:00 a 12:00 h",
    images: [media.mesaTalavera, media.cafeManana],
  },
  {
    title: "Te sientas. Nosotros nos encargamos",
    text: "En nuestro comedor valoramos la cocina hecha al momento: chilaquiles poblanos, huevos al gusto, enchiladas de la casa, jugos naturales y café caliente preparado para combatir la neblina de Teziutlán.",
    hours: "Desayunos · Atención en mesa y habitaciones",
    images: [media.desayuno, media.galeria07],
  },
  {
    title: "Sobremesas, celebraciones y música en vivo",
    text: "Nuestro patio cubierto con columnas salomónicas se adapta tanto a comidas familiares y desayunos de trabajo como a celebraciones privadas y veladas musicales.",
    hours: "Eventos bajo reservación · Lunes a domingo",
    images: [media.patioEvento, media.nocheCantante],
  },
] as const;

export const barrioPlaces = [
  {
    name: "Centro Histórico y Plaza Cívica",
    text: "A pocos minutos a pie desde nuestra puerta sobre Av. Miguel Hidalgo, el corazón de Teziutlán reúne su quiosco, portales tradicionales y vida cotidiana entre neblina y montaña.",
    img: media.fachada,
  },
  {
    name: "Catedral de Teziutlán",
    text: "Con su imponente fachada de cantera y retablos interiores, es uno de los íconos arquitectónicos y espirituales más queridos de la Perla de la Sierra.",
    img: media.galeria03,
  },
  {
    name: "Teatro Victoria",
    text: "Recinto histórico neoclásico del siglo XIX que conserva la memoria cultural de la ciudad con funciones, música y arquitectura porfiriana.",
    img: media.galeria01,
  },
  {
    name: "Patios y Casonas Coloniales",
    text: "Caminar las calles aledañas revela antiguos portones de madera, herrería artesanal y vitrales que dialogan directamente con el estilo del Hotel Virreynal.",
    img: media.galeria02,
  },
  {
    name: "Gastronomía de la Sierra Nororiental",
    text: "Tlayoyos tradicionales, tamales serranos, chilpozonte y pan artesanal forman parte del sabor cotidiano que rodea al hotel en mercados y fondas.",
    img: media.mesaTalavera,
  },
  {
    name: "Veladas Culturales y Cafés",
    text: "Cafeterías aromáticas de altura y noches de música hacen de Teziutlán un refugio ideal para desconectar del ritmo urbano.",
    img: media.cafeManana,
  },
] as const;
