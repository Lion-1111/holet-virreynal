import { createFileRoute, Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { Coffee, Landmark, MapPin, Star, Users, Utensils } from "lucide-react";
import { hotel } from "@/lib/hotel";
import { media } from "@/lib/media";
import { HeroCarousel } from "@/components/site/hero-carousel";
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

function Index() {
  return (
    <>
      <HeroCarousel />

      <section className="mx-auto grid max-w-7xl gap-16 px-6 py-28 md:grid-cols-2 md:items-center">
        <Reveal>
          <p className="eyebrow text-terracotta">Bienvenido</p>
          <h2 className="mt-4 text-5xl md:text-6xl">Una estancia placentera, a pasos del centro</h2>
          <div className="mt-6 h-px w-20 origin-left bg-gold" />
          <div className="mt-8 space-y-4 leading-relaxed text-muted-foreground">
            <p>
              En el Hotel Virreynal de Teziutlán le ofrecemos la estancia placentera que requiere su viaje de negocios,
              familiar o descanso.
            </p>
            <p>
              Un lugar donde el descanso, la tranquilidad y el servicio se funden para consentir sus sentidos. Es para
              nosotros un placer atenderle con la calidez que distingue a nuestro personal.
            </p>
            <p className="font-display text-2xl italic text-navy">
              Siempre comprometidos con la calidad en el servicio
            </p>
          </div>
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

      <section className="mx-auto max-w-7xl px-6 py-28">
        <Reveal className="text-center">
          <p className="eyebrow text-terracotta">Experiencias</p>
          <h2 className="mx-auto mt-4 max-w-3xl text-5xl md:text-6xl">Sabores, patios y celebraciones</h2>
        </Reveal>
        <div className="mt-16 grid gap-6 md:grid-cols-12">
          <Feature className="md:col-span-7" img={media.mesaTalavera} icon={<Utensils className="size-4" />} title="Restaurante" text="Mesas vestidas con talavera poblana para desayunos, comidas y sobremesas largas." />
          <Feature className="md:col-span-5" delay={100} img={media.cafeManana} icon={<Coffee className="size-4" />} title="Desayuno y café" text="Empiece el día con un buen café bajo el tragaluz del patio." />
          <Feature className="md:col-span-5" img={media.salonCantera} icon={<Landmark className="size-4" />} title="Salones coloniales" text="Chimeneas de cantera tallada y arte que cuenta la historia de la casa." />
          <Feature className="md:col-span-7" delay={100} img={media.patioEvento} icon={<Users className="size-4" />} title="Eventos" text="Cumpleaños, comuniones y reuniones en un patio con columnas salomónicas." />
        </div>
      </section>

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

function Feature({ img, title, text, icon, className, delay = 0 }: { img: string; title: string; text: string; icon: ReactNode; className: string; delay?: number }) {
  return (
    <Reveal className={`h-[460px] ${className}`} delay={delay} variant="media">
      <article className="group relative size-full overflow-hidden">
        <img src={img} alt={title} loading="lazy" className="absolute inset-0 size-full object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.035]" />
        <div className="absolute inset-0 bg-linear-to-t from-navy/90 via-navy/20 to-transparent" />
        <div className="absolute bottom-0 p-8 text-primary-foreground transition-transform duration-500 ease-out group-hover:-translate-y-1">
          <p className="eyebrow flex items-center gap-2 text-gold">{icon}{title}</p>
          <p className="mt-3 max-w-md font-display text-2xl leading-snug">{text}</p>
        </div>
      </article>
    </Reveal>
  );
}
