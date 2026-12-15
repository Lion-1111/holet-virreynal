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

const bano = ["Baño privado", "Artículos de aseo gratis", "Ducha", "Toallas", "Papel higiénico"];
const base = ["WiFi gratis", "TV de pantalla plana", "Canales por cable", "Ropa de cama", "Enchufe cerca de la cama", "Escritorio", "Teléfono", "Plancha", "Armario", "No se puede fumar"];
const conVentilador = [...bano, ...base, "Ventilador", "Zona de estar"];
const conAire = [...bano, ...base, "Aire acondicionado", "Zona de estar"];

export const virreynalRooms: VirreynalRoom[] = [
  { id: "doble", number: "01", name: "Habitación Doble", priceMxn: 0, surfaceM2: 30, guests: 2, bedType: "2 camas individuales", shortNote: "Amplia, con zona de estar y baño privado con ducha.", description: "Habitación doble amplia con zona de estar y armario, además de baño privado con ducha. Cuenta con 2 camas individuales.", img: media.habitacionDobleDosCamas, amenities: conVentilador },
  { id: "triple-deluxe", number: "02", name: "Habitación Triple Deluxe", priceMxn: 0, surfaceM2: 50, guests: 3, bedType: "1 cama doble y 1 cama doble grande", shortNote: "Con balcón, zona de estar y baño privado con ducha.", description: "Habitación triple amplia con balcón, zona de estar y armario, además de baño privado con ducha. Cuenta con 1 cama doble y 1 cama doble grande.", img: media.habitacionDeluxe, amenities: [...conVentilador, "Balcón"] },
  { id: "cuadruple-deluxe", number: "03", name: "Habitación Cuádruple Deluxe", priceMxn: 0, surfaceM2: 50, guests: 4, bedType: "1 cama doble y 1 cama doble grande", shortNote: "Con balcón y terraza, ideal para familias.", description: "Habitación cuádruple amplia con balcón y terraza, zona de estar y armario, además de baño privado con ducha. Cuenta con 1 cama doble y 1 cama doble grande.", img: media.galeria11, amenities: [...conVentilador, "Balcón", "Terraza"] },
  { id: "individual", number: "04", name: "Habitación Individual", priceMxn: 0, surfaceM2: 25, guests: 1, bedType: "1 cama individual", shortNote: "Con zona de estar, escritorio y baño privado con ducha.", description: "Habitación individual con zona de estar y armario, además de baño privado con ducha. Cuenta con 1 cama individual.", img: media.habitacionQueen, amenities: conVentilador },
  { id: "triple-basica", number: "05", name: "Habitación Triple Básica", priceMxn: 0, surfaceM2: 30, guests: 3, bedType: "1 cama doble y 1 cama doble grande", shortNote: "Con zona de estar y baño privado con ducha.", description: "Habitación triple con zona de estar y armario, además de baño privado con ducha. Cuenta con 1 cama doble y 1 cama doble grande.", img: media.galeria09, amenities: conVentilador },
  { id: "doble-deluxe", number: "06", name: "Habitación Doble Deluxe - 1 o 2 camas", priceMxn: 0, surfaceM2: 60, guests: 2, bedType: "1 cama doble y 1 cama doble grande", shortNote: "Amplia, con zona de estar y baño privado con ducha.", description: "Habitación doble deluxe amplia con zona de estar y armario, además de baño privado con ducha. Cuenta con 1 cama doble y 1 cama doble grande.", img: media.habitacionQueen, amenities: conVentilador },
  { id: "deluxe", number: "07", name: "Habitación Deluxe", priceMxn: 0, surfaceM2: 60, guests: 1, bedType: "1 cama individual y 1 cama doble", shortNote: "Con balcón, zona de estar y baño privado con ducha.", description: "Habitación deluxe amplia con balcón, zona de estar y armario, además de baño privado con ducha. Cuenta con 1 cama individual y 1 cama doble.", img: media.habitacionKing, amenities: [...conVentilador, "Balcón"] },
  { id: "suite-estandar", number: "08", name: "Suite Estándar", priceMxn: 0, surfaceM2: 60, guests: 1, bedType: "1 cama doble grande", shortNote: "Con aire acondicionado, zona de estar y baño privado.", description: "Suite amplia con aire acondicionado, zona de estar y armario, además de baño privado con ducha. Cuenta con 1 cama doble grande.", img: media.suiteEstandarDosCamas, amenities: conAire },
  { id: "suite-doble-estandar", number: "09", name: "Suite Doble Estándar", priceMxn: 0, surfaceM2: 60, guests: 2, bedType: "2 camas dobles", shortNote: "Con balcón, aire acondicionado y zona de estar.", description: "Suite doble amplia con balcón, aire acondicionado, zona de estar y armario, además de baño privado con ducha. Cuenta con 2 camas dobles.", img: media.habitacionDobleDosCamas, amenities: [...conAire, "Balcón"] },
  { id: "suite-estandar-3", number: "10", name: "Suite Estándar", priceMxn: 0, surfaceM2: 60, guests: 3, bedType: "2 camas dobles y 1 cama doble grande", shortNote: "Con aire acondicionado, zona de estar y baño privado.", description: "Suite amplia con aire acondicionado, zona de estar y armario, además de baño privado con ducha. Cuenta con 2 camas dobles y 1 cama doble grande.", img: media.galeria11, amenities: conAire },
  { id: "suite-duplex", number: "11", name: "Suite Dúplex", priceMxn: 0, surfaceM2: 60, guests: 5, bedType: "2 camas dobles y 1 cama doble grande", shortNote: "Dos niveles, con aire acondicionado y zona de estar.", description: "Suite dúplex amplia en dos niveles, con aire acondicionado, zona de estar y armario, además de baño privado con ducha. Cuenta con 2 camas dobles y 1 cama doble grande.", img: media.suiteEstandarDosCamas, amenities: conAire },
];
