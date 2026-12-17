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
  img: string | null; gallery?: string[];
  amenities: string[];
}

// Precios de referencia por noche (Booking, enero de 2027): sin impuestos
// (16% IVA + 3% municipal), desayuno incluido y cancelación gratis hasta
// las 18:00 del día de llegada.
export const roomPriceLabel = (room: VirreynalRoom) =>
  "desde $" + room.priceMxn.toLocaleString("es-MX") + " MXN / noche + impuestos (16% IVA + 3% impuesto municipal)";

const bano = ["Baño privado", "Artículos de aseo gratis", "Ducha", "Toallas", "Papel higiénico"];
const base = ["WiFi gratis", "TV de pantalla plana", "Canales por cable", "Ropa de cama", "Enchufe cerca de la cama", "Escritorio", "Teléfono", "Plancha", "Armario", "No se puede fumar"];
const conVentilador = [...bano, ...base, "Ventilador", "Zona de estar"];
const conAire = [...bano, ...base, "Aire acondicionado", "Zona de estar"];
const foto = (id: string, k: string) => `https://cf.bstatic.com/xdata/images/hotel/max1024x768/${id}.jpg?k=${k}&o=`;

export const virreynalRooms: VirreynalRoom[] = [
  { id: "doble", number: "01", name: "Habitación Doble", priceMxn: 705, surfaceM2: 30, guests: 2, bedType: "2 camas individuales", shortNote: "Amplia, con zona de estar y baño privado con ducha.", description: "Habitación doble amplia con zona de estar y armario, además de baño privado con ducha. Cuenta con 2 camas individuales.", img: foto("511359120", "f9cd48efe56acd85b820500c86c06bf07b2894120f1f804108164ebf8d739845"), amenities: conVentilador },
  { id: "triple-deluxe", number: "02", name: "Habitación Triple Deluxe", priceMxn: 975, surfaceM2: 50, guests: 3, bedType: "1 cama doble y 1 cama doble grande", shortNote: "Con balcón, zona de estar y baño privado con ducha.", description: "Habitación triple amplia con balcón, zona de estar y armario, además de baño privado con ducha. Cuenta con 1 cama doble y 1 cama doble grande.", img: foto("511358457", "2c960847cc16b082c79c2c1093cc5387978206185af80b73112d523a00cbd4e5"), amenities: [...conVentilador, "Balcón"] },
  { id: "cuadruple-deluxe", number: "03", name: "Habitación Cuádruple Deluxe", priceMxn: 1155, surfaceM2: 50, guests: 4, bedType: "1 cama doble y 1 cama doble grande", shortNote: "Con balcón y terraza, ideal para familias.", description: "Habitación cuádruple amplia con balcón y terraza, zona de estar y armario, además de baño privado con ducha. Cuenta con 1 cama doble y 1 cama doble grande.", img: "/images/habitacion-cuadruple-deluxe.png", amenities: [...conVentilador, "Balcón", "Terraza"] },
  { id: "individual", number: "04", name: "Habitación Individual", priceMxn: 535, surfaceM2: 25, guests: 1, bedType: "1 cama individual", shortNote: "Con zona de estar, escritorio y baño privado con ducha.", description: "Habitación individual con zona de estar y armario, además de baño privado con ducha. Cuenta con 1 cama individual.", img: foto("511358836", "53f6feea55873404d7b79e28505c2f592cc262f23094ac3ccf5b81bf9db97350"), amenities: conVentilador },
  { id: "triple-basica", number: "05", name: "Habitación Triple Básica", priceMxn: 875, surfaceM2: 50, guests: 3, bedType: "1 cama doble y 1 cama doble grande", shortNote: "Con zona de estar y baño privado con ducha.", description: "Habitación triple con zona de estar y armario, además de baño privado con ducha. Cuenta con 1 cama doble y 1 cama doble grande.", img: "/images/habitacion-triple-basica.png", amenities: conVentilador },
  { id: "doble-deluxe", number: "06", name: "Habitación Doble Deluxe - 1 o 2 camas", priceMxn: 795, surfaceM2: 60, guests: 2, bedType: "1 cama doble y 1 cama doble grande", shortNote: "Amplia, con armario y baño privado con ducha.", description: "Habitación doble deluxe amplia con armario y baño privado con ducha. Cuenta con 1 cama doble y 1 cama doble grande.", img: "/images/habitacion-doble-deluxe.png", amenities: [...bano, ...base] },
  { id: "deluxe", number: "07", name: "Habitación Deluxe", priceMxn: 615, surfaceM2: 60, guests: 1, bedType: "1 cama individual y 1 cama doble", shortNote: "Amplia, con armario y baño privado con ducha.", description: "Habitación deluxe amplia con armario y baño privado con ducha. Cuenta con 1 cama individual y 1 cama doble.", img: foto("511359184", "14d3e0340bf83b422a2670db28c7c9ed11ef5b9adeea1d6a1d7ea9f71eb274f9"), amenities: [...bano, ...base] },
  { id: "suite-estandar", number: "08", name: "Suite Estándar", priceMxn: 825, surfaceM2: 60, guests: 1, bedType: "1 cama doble grande", shortNote: "Para 1 persona · 1 cama doble grande. Con aire acondicionado, zona de estar y baño privado.", description: "Suite amplia con aire acondicionado, zona de estar y armario, además de baño privado con ducha. Cuenta con 1 cama doble grande.", img: foto("511360167", "fd262f0bf00539e53e479bf0c77ecd5318ff3f7c48ed9505aa4c089196abb313"), amenities: conAire },
  { id: "suite-doble-estandar", number: "09", name: "Suite Doble Estándar", priceMxn: 1095, surfaceM2: 60, guests: 2, bedType: "2 camas dobles", shortNote: "Con balcón, aire acondicionado y zona de estar.", description: "Suite doble amplia con balcón, aire acondicionado, zona de estar y armario, además de baño privado con ducha. Cuenta con 2 camas dobles.", img: foto("511358996", "39fd30f94a53bbe9d1ed1bb3fa256547e16d069120985465f66cda81a8871014"), amenities: [...conAire, "Balcón"] },
  { id: "suite-estandar-3", number: "10", name: "Suite Estándar", priceMxn: 825, surfaceM2: 60, guests: 3, bedType: "2 camas dobles y 1 cama doble grande", shortNote: "Para 3 personas · 2 camas dobles + 1 cama doble grande. Con aire acondicionado, zona de estar y baño privado.", description: "Suite amplia con aire acondicionado, zona de estar y armario, además de baño privado con ducha. Cuenta con 2 camas dobles y 1 cama doble grande.", img: foto("511358996", "39fd30f94a53bbe9d1ed1bb3fa256547e16d069120985465f66cda81a8871014"), amenities: conAire },
  { id: "suite-duplex", number: "11", name: "Suite Dúplex", priceMxn: 1489, surfaceM2: 60, guests: 5, bedType: "2 camas dobles y 1 cama doble grande", shortNote: "Dos niveles, con aire acondicionado y zona de estar.", description: "Suite dúplex amplia en dos niveles, con aire acondicionado, zona de estar y armario, además de baño privado con ducha. Cuenta con 2 camas dobles y 1 cama doble grande.", img: foto("511360711", "84689df1fe9ef597f26221df5fac5c54715b94ad69400e9cd086c5cc51ea238d"), gallery: ["/images/suite-duplex-sala.png"], amenities: conAire },
];
