## Project rules
- Hotel contact data lives in src/lib/hotel.ts; pages read from it so updates happen in one place.
- Reservations go through tel:/mailto: links (no backend yet) until the owner decides the booking channel.
- Shared Header/Footer are rendered in __root.tsx around <Outlet />.
