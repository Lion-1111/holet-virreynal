# Hotel & Suites Virreynal

Sitio web oficial de **Hotel & Suites Virreynal** en Teziutlán, Puebla.

## Tecnologías

- React 19 + TypeScript
- TanStack Start / TanStack Router
- Vite + Tailwind CSS v4
- Vitest + Testing Library

## Rutas principales

- `/` — Inicio, presentación del hotel, habitaciones destacadas, experiencias y barra de consulta.
- `/habitaciones` — Catálogo completo de habitaciones y suites con amenidades.
- `/galeria` — Galería fotográfica con filtros por categoría y vista ampliada.
- `/contacto` — Dirección, teléfonos, horarios, correo electrónico y mapa de ubicación.

## Desarrollo local

Requisitos: Node.js 20+ y npm.

```sh
npm install
npm run dev
```

## Scripts disponibles

- `npm run dev` — Inicia el servidor de desarrollo en `http://localhost:8080`.
- `npm run build` — Genera la compilación de producción.
- `npm run preview` — Previsualiza la compilación de producción.
- `npm run lint` — Ejecuta ESLint sobre el proyecto.
- `npm test` — Ejecuta las pruebas con Vitest.

## Imágenes locales

Las fotografías del sitio se cargan desde `public/images/` (referenciadas en [src/lib/media.ts](src/lib/media.ts)):
`cafe-manana.jpg`, `desayuno.jpg`, `escalera.jpg`, `fachada.jpg`, `galeria-01.jpg` a `galeria-14.jpg`, `mesa-talavera.jpg`, `noche-cantante.jpg`, `patio-evento.jpg`, `patio-tragaluz.jpg` y `salon-cantera.jpg`.

