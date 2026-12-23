import { useEffect, useRef } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/site/page-hero";
import { FaqSection } from "@/components/site/faq-section";
import { BookingBar } from "@/components/site/booking-bar";
import { media } from "@/lib/media";
import { hotel } from "@/lib/hotel";
import { useSiteLanguage } from "@/lib/site-language";

const fotosReales = Object.values(import.meta.glob("../assets/eventos-reales/*.jpg", { eager: true, query: "?url", import: "default" })) as string[];

export const Route = createFileRoute("/eventos")({
  head: () => ({
    meta: [
      { title: "Eventos · Hotel Suites Virreynal" },
      {
        name: "description",
        content: "Eventos en Hotel Suites Virreynal, Teziutlán: salón de eventos, patio colonial y noche de cantantes. Solicite su cotización.",
      },
    ],
  }),
  component: EventosPage,
});

function EventosPage() {
  const { t } = useSiteLanguage();
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    let inView = false;
    let gestureSeen = Boolean(navigator.userActivation?.hasBeenActive);
    const events = ["pointerdown", "touchend", "click", "keydown", "wheel", "scroll"] as const;
    function playWithSound() {
      if (!video || !inView) return;
      video.muted = false;
      video.volume = 1;
      video
        .play()
        .then(() => {
          gestureSeen = true;
        })
        .catch(() => {
          if (!inView) return;
          video.muted = true;
          void video.play().catch(() => undefined);
        });
    }
    function onGesture() {
      gestureSeen = true;
      if (inView) playWithSound();
    }
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry || !video) return;
        inView = entry.isIntersecting;
        if (inView) {
          if (gestureSeen || navigator.userActivation?.hasBeenActive) {
            playWithSound();
          } else {
            video.muted = true;
            void video.play().catch(() => undefined);
          }
        } else {
          video.pause();
          video.muted = true;
        }
      },
      { threshold: 0.35 },
    );
    observer.observe(video);
    events.forEach((event) =>
      window.addEventListener(event, onGesture, { passive: true }),
    );
    return () => {
      observer.disconnect();
      events.forEach((event) => window.removeEventListener(event, onGesture));
    };  }, []);

  const cards = [
    { image: media.galeria10, title: t("Salón de eventos", "Events hall"), text: t("Nuestro salón de eventos es el escenario ideal para bodas, XV años, bautizos y reuniones con el encanto colonial del Virreynal.", "Our events hall is the ideal setting for weddings, quinceañeras, baptisms and gatherings with Virreynal's colonial charm.") },
    { image: media.patioEvento, title: t("Patio colonial", "Colonial courtyard"), text: t("Celebre bajo los arcos de cantera de nuestro patio central, con la luz natural de la sierra poblana.", "Celebrate beneath the stone arches of our central courtyard, in the natural light of the Puebla highlands.") },
    { image: media.nocheCantante, title: t("Noche de cantantes", "Singers' night"), text: t("Cada viernes el patio se llena de música en vivo con talentos locales. Pregunte por la programación de su visita.", "Every Friday the courtyard fills with live music from local talent. Ask about the programme during your visit.") },
  ];
  return (
    <>
      <PageHero image={media.patioEvento} eyebrow="Hotel Suites Virreynal" title={t("Eventos", "Events")} />
      <section className="bg-navy px-5 pt-12 text-center text-white sm:px-8">
        <h2 className="font-display text-3xl text-gold sm:text-4xl">{t("Posadas y eventos navideños", "Christmas posadas and events")}</h2>
        <p className="mx-auto mt-3 max-w-xl text-white/85">{t("Celebre su posada o evento navideño en el Virreynal. Escríbanos por WhatsApp para cotizar su fecha.", "Celebrate your Christmas posada or event at Virreynal. Message us on WhatsApp for a quote for your date.")}</p>
        <video ref={videoRef} className="mx-auto mt-6 aspect-[9/16] max-h-[72svh] w-full max-w-[min(22rem,calc(72svh*9/16))] rounded-2xl object-cover shadow-2xl" src="/videos/posadas-virreynal.mp4" poster={media.patioEvento} autoPlay muted loop playsInline controls preload="metadata" aria-label={t("Video de posadas y eventos navideños", "Video of Christmas posadas and events")} />
        <a href={hotel.reservationWhatsAppHref} target="_blank" rel="noreferrer" className="mt-6 inline-block rounded-full bg-gold px-6 py-3 text-sm font-semibold uppercase tracking-wide text-navy transition hover:brightness-110">{t("Cotizar por WhatsApp", "Get a quote on WhatsApp")}</a>
      </section>
      <section className="bg-navy px-5 py-14 text-white sm:px-8">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">{t("Celebre en el Virreynal", "Celebrate at Virreynal")}</p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl">{t("Salón de eventos y patio colonial", "Events hall and colonial courtyard")}</h2>
          <p className="mt-4 max-w-3xl text-white/85">{t("Bodas, XV años, bautizos y reuniones con el encanto colonial del Virreynal, en el centro de Teziutlán.", "Weddings, quinceañeras, baptisms and gatherings with Virreynal's colonial charm, in the centre of Teziutlán.")}</p>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {cards.map((card) => (
              <article key={card.title} className="overflow-hidden rounded-2xl border border-gold/40 bg-white/5">
                <img src={card.image} alt={card.title} className="aspect-[4/3] w-full object-cover" loading="lazy" />
                <div className="p-5">
                  <h3 className="font-display text-xl text-gold">{card.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/85">{card.text}</p>
                </div>
              </article>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            <a href={hotel.reservationWhatsAppHref} target="_blank" rel="noreferrer" className="rounded-full bg-gold px-6 py-3 text-sm font-semibold uppercase tracking-wide text-navy">{t("Solicitar cotización", "Request a quote")}</a>
            <Link to="/contacto" className="rounded-full border border-gold px-6 py-3 text-sm font-semibold uppercase tracking-wide text-gold">{t("Contacto", "Contact")}</Link>
          </div>
        </div>
      </section>
      <section className="bg-navy px-5 py-14 text-white sm:px-8">
      <h2 className="font-display text-4xl text-gold">Momentos <span className="italic text-gold">reales</span></h2>
      <p className="mt-3 max-w-2xl text-white/85">Celebraciones y encuentros vividos en nuestros salones.</p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {fotosReales.map((src, i) => (<img key={src} src={src} alt={`Evento real en Hotel Suites Virreynal ${i + 1}`} className="aspect-[4/3] w-full rounded-2xl object-cover" loading="lazy" />))}
      </div>
    </section>
    <FaqSection />
      <BookingBar />
    </>
  );
}
