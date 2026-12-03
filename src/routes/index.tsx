import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type CSSProperties } from "react";
import { MapPin, Star, Users } from "lucide-react";
import { hotel, reservationMailto } from "@/lib/hotel";
import { media } from "@/lib/media";
import { ExperiencesTimeline } from "@/components/site/experiences-timeline";
import { Reveal } from "@/components/site/reveal";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Hotel & Suites Virreynal · Hotel colonial en Teziutlán, Puebla" },
      { name: "description", content: "Descanso, tranquilidad y servicio cálido en una casona colonial en el centro de Teziutlán. Habitaciones, suites, desayuno y eventos." },
      { property: "og:title", content: "Hotel & Suites Virreynal · Teziutlán" },
      { property: "og:description", content: "Hotel colonial en el corazón de Teziutlán, Puebla." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const quotes = [
  { text: "Un almuerzo que se convirtió en una celebración de mi cumpleaños, en este bello hotel colonial.", who: "Huésped en Instagram" },
  { text: "Un agradable despertar, bendecida y con un delicioso café.", who: "Irene G." },
  { text: "Teziutlán… súper recomendado para un buen descanso.", who: "Claudia S." },
];

const rooms = [
  { img: media.galeria09, name: "Habitación Doble", cap: "Hasta 2 personas" },
  { img: media.galeria14, name: "Habitación King", cap: "Hasta 2 personas" },
  { img: media.galeria11, name: "Suite Dúplex", cap: "Hasta 5 personas" },
];

function heroDelay(delay: number) {
  return { "--hero-delay": `${delay}ms` } as CSSProperties;
}

function BookingBar() {
  const [inDate, setIn] = useState("");
  const [outDate, setOut] = useState("");
  const [guests, setGuests] = useState("2");
  const href = reservationMailto(
    `Hola, me gustaría reservar.\nLlegada: ${inDate || "-"}\nSalida: ${outDate || "-"}\nHuéspedes: ${guests}`,
  );
  const field = "w-full border-0 border-b border-gold/60 bg-transparent py-2 text-sm text-primary-foreground outline-hidden [color-scheme:dark]";
  return (
    <div className="grid gap-6 bg-navy/90 p-6 backdrop-blur md:grid-cols-[1fr_1fr_1fr_auto] md:items-end md:p-8">
      <label className="block">
        <span className="eyebrow text-gold">Llegada</span>
        <input type="date" value={inDate} onChange={(e) => setIn(e.target.value)} className={field} />
      </label>
      <label className="block">
        <span className="eyebrow text-gold">Salida</span>
        <input type="date" value={outDate} onChange={(e) => setOut(e.target.value)} className={field} />
      </label>
      <label className="block">
        <span className="eyebrow text-gold">Huéspedes</span>
        <select value={guests} onChange={(e) => setGuests(e.target.value)} className={field}>
          {["1", "2", "3", "4", "5"].map((g) => (
            <option key={g} value={g} className="text-navy">{g}</option>
          ))}
        </select>
      </label>
      <a href={href} className="eyebrow bg-gold px-8 py-4 text-center text-navy transition-colors duration-300 hover:bg-terracotta hover:text-primary-foreground">
        Consultar disponibilidad
      </a>
    </div>
  );
}

function Index() {
  return (
    <>
      <section className="relative flex min-h-screen flex-col justify-end overflow-hidden">
        <img src={media.patioTragaluz} alt="Patio central del hotel con tragaluz y arcos coloniales" fetchPriority="high" className="hero-image absolute inset-0 size-full object-cover" />
        <div className="bg-overlay absolute inset-0" />
        <div className="relative mx-auto w-full max-w-7xl px-6 pb-10 pt-40 text-primary-foreground">
          <p className="hero-enter eyebrow text-gold" style={heroDelay(180)}>Teziutlán · Puebla · México</p>
          <h1 className="hero-enter mt-6 max-w-4xl text-6xl leading-[0.95] md:text-8xl" style={heroDelay(320)}>
            Donde el descanso <em className="text-gold">se vuelve</em> tradición
          </h1>
          <p className="hero-enter mt-6 max-w-xl text-base font-light text-primary-foreground/85" style={heroDelay(480)}>
            Una casona virreinal en el centro de Teziutlán, con la calidez que distingue a nuestro personal.
          </p>
          <div className="hero-enter mt-12" style={heroDelay(640)}><BookingBar /></div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-16 px-6 py-28 md:grid-cols-2 md:items-center">
        <Reveal>
          <p className="eyebrow text-terracotta">Bienvenido</p>
          <h2 className="mt-4 text-5xl md:text-6xl">Una estancia placentera, a pasos del centro</h2>
          <div className="mt-6 h-px w-20 origin-left bg-gold" />
          <p className="mt-8 leading-relaxed text-muted-foreground">
            En el Hotel Virreynal de Teziutlán le ofrecemos la estancia placentera que requiere su viaje de negocios,
            familiar o de descanso. Un lugar donde el descanso, la tranquilidad y el servicio se funden para consentir
            sus sentidos. Es para nosotros un placer atenderle, siempre comprometidos con la calidad en el servicio.
          </p>
          <div className="mt-10 flex flex-wrap gap-10">
            <div>
              <p className="flex items-center gap-2 font-display text-5xl">{hotel.rating}<Star className="size-6 fill-gold text-gold" /></p>
              <p className="eyebrow mt-1 text-muted-foreground">{hotel.reviews} reseñas en Google</p>
            </div>
            <div>
              <p className="font-display text-5xl">1 min</p>
              <p className="eyebrow mt-1 text-muted-foreground">del centro histórico</p>
            </div>
          </div>
        </Reveal>
        <Reveal variant="media" delay={140} className="relative">
          <div className="overflow-hidden">
            <img src={media.fachada} alt="Fachada del Hotel Virreynal" loading="lazy" className="aspect-[4/5] w-full object-cover" />
          </div>
          <img src={media.galeria01} alt="Vitral del hotel" loading="lazy" className="absolute -bottom-10 -left-10 hidden w-56 border-8 border-cream object-cover shadow-2xl md:block" />
        </Reveal>
      </section>

      <section className="bg-navy py-28 text-primary-foreground">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="eyebrow text-gold">Habitaciones & Suites</p>
              <h2 className="mt-4 text-5xl md:text-6xl">Descanse con estilo colonial</h2>
            </div>
            <Link to="/habitaciones" className="eyebrow border-b border-gold pb-1 text-gold transition-colors duration-300 hover:text-primary-foreground">Ver todas</Link>
          </Reveal>
          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {rooms.map((room, index) => (
              <Reveal key={room.name} delay={index * 120} variant="media">
                <Link to="/habitaciones" className="group block">
                  <div className="overflow-hidden">
                    <img src={room.img} alt={room.name} loading="lazy" className="aspect-[4/5] w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.035]" />
                  </div>
                  <h3 className="mt-5 text-3xl transition-colors duration-300 group-hover:text-gold">{room.name}</h3>
                  <p className="eyebrow mt-2 flex items-center gap-2 text-gold"><Users className="size-3.5" />{room.cap}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ExperiencesTimeline />

      <section className="bg-muted py-28">
        <div className="mx-auto max-w-5xl px-6 text-center">
          <Reveal>
            <p className="eyebrow text-terracotta">Lo que dicen nuestros huéspedes</p>
          </Reveal>
          <div className="mt-12 grid gap-12 md:grid-cols-3">
            {quotes.map((quote, index) => (
              <Reveal key={quote.who} delay={index * 120}>
                <figure>
                  <span className="font-display text-6xl leading-none text-gold">“</span>
                  <blockquote className="font-display text-2xl italic leading-snug">{quote.text}</blockquote>
                  <figcaption className="eyebrow mt-5 text-muted-foreground">{quote.who}</figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-terracotta py-24 text-accent-foreground">
        <Reveal className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-6 md:flex-row md:items-center">
          <div>
            <p className="eyebrow flex items-center gap-2"><MapPin className="size-4" />{hotel.address}</p>
            <h2 className="mt-4 text-5xl">Le esperamos en Teziutlán</h2>
          </div>
          <div className="flex flex-wrap gap-4">
            <a href={hotel.phoneHref} className="eyebrow bg-navy px-8 py-4 text-primary-foreground transition-colors duration-300 hover:bg-gold hover:text-navy">Llamar {hotel.phone}</a>
            <Link to="/contacto" className="eyebrow border border-accent-foreground px-8 py-4 transition-colors duration-300 hover:bg-accent-foreground hover:text-terracotta">Cómo llegar</Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
