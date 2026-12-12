import { ArrowUpRight, Star } from "lucide-react";
import { useSiteLanguage } from "@/lib/site-language";
import { hotel } from "@/lib/hotel";

export function GuestReviews() {
  const { t } = useSiteLanguage();

  return (
    <section
      className="border-y border-border bg-card py-16 sm:py-20"
      aria-labelledby="guest-reviews-title"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <div className="max-w-3xl">
          <p className="eyebrow text-terracotta">{t("Opiniones de huéspedes", "Guest reviews")}</p>
          <h2 id="guest-reviews-title" className="mt-4 text-balance text-4xl sm:text-5xl">
            {t("Una estancia que se recuerda", "A stay to remember")}
          </h2>
        </div>

        <article className="mt-8 max-w-4xl border border-border bg-background p-5 sm:p-8">
          <header>
            <h3 className="text-xl font-medium">Laura García</h3>
            <p className="mt-2 flex flex-wrap items-center gap-x-2 text-sm text-muted-foreground">
              <span
                role="img"
                aria-label={t("Calificación: 5 de 5 estrellas", "Rating: 5 out of 5 stars")}
                className="inline-flex gap-0.5 text-terracotta"
              >
                {Array.from({ length: 5 }, (_, index) => (
                  <Star key={index} className="size-3.5 fill-current" aria-hidden="true" />
                ))}
              </span>
              <span>5/5 · {t("Google · hace un mes", "Google · one month ago")}</span>
            </p>
          </header>

          <blockquote className="mt-6 space-y-4 text-base leading-relaxed text-foreground">
            <p>
              {t(
                "Me encantó descansar en este hotel tan mágico y antiguo en el centro de Teziutlán. A unos pasos del centro y de las gelatinas con rompope. ¡Qué rico el desayuno incluido! Fruta, café o té, huevitos de varias formas, pan muy rico y mantequilla 🧈 🍳🥘",
                "I loved relaxing at this magical, historic hotel in downtown Teziutlán, just steps from the center and the rompope gelatins. The included breakfast was delicious: fruit, coffee or tea, eggs prepared different ways, lovely bread, and butter.",
              )}
            </p>
            <p>
              {t(
                "La suite está muy espaciosa y calientita, porque todo es de madera; además, no hay ruido por lo mismo. Eso sí, hay que subir pocas escaleras para llegar y está el comedor para desayunar o comer muy cerca. El baño tiene varios espejos. El clóset es muy espacioso y su zona de lobby muy cómoda en la habitación, con sillón reposet…",
                "The suite is very spacious and warm because it is all made of wood; it is also quiet for the same reason. There are a few stairs to climb, and the dining room for breakfast or lunch is very close. The bathroom has several mirrors. The closet is very spacious, and the sitting area in the room is comfortable, with a reclining chair…",
              )}
            </p>
          </blockquote>

          <div className="mt-6 flex flex-wrap gap-2 text-sm text-muted-foreground">
            <span className="border border-border px-3 py-1.5">
              {t("Vacaciones · viaje familiar en grupo", "Vacation · family group trip")}
            </span>
          </div>

          <dl className="mt-6 grid grid-cols-1 gap-x-6 gap-y-3 border-t border-border pt-5 text-sm sm:grid-cols-3">
            {[
              [t("Habitaciones", "Rooms"), "5/5"],
              [t("Servicio", "Service"), "5/5"],
              [t("Ubicación", "Location"), "5/5"],
            ].map(([label, rating]) => (
              <div key={label} className="flex items-center justify-between gap-3">
                <dt className="text-muted-foreground">{label}</dt>
                <dd className="font-medium text-foreground">{rating}</dd>
              </div>
            ))}
          </dl>
        </article>

        <article className="mt-5 max-w-4xl border border-border bg-background p-5 sm:p-8">
          <header>
            <h3 className="text-xl font-medium">Sebastián García</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              {t("Guía local · 19 reseñas · 24 fotos", "Local Guide · 19 reviews · 24 photos")}
            </p>
            <p className="mt-2 flex flex-wrap items-center gap-x-2 text-sm text-muted-foreground">
              <span
                role="img"
                aria-label={t("Calificación: 5 de 5 estrellas", "Rating: 5 out of 5 stars")}
                className="inline-flex gap-0.5 text-terracotta"
              >
                {Array.from({ length: 5 }, (_, index) => (
                  <Star key={index} className="size-3.5 fill-current" aria-hidden="true" />
                ))}
              </span>
              <span>
                5/5 · {t("Google · hace 2 semanas · Nueva", "Google · 2 weeks ago · New")}
              </span>
            </p>
          </header>

          <blockquote className="mt-6 text-base leading-relaxed text-foreground">
            <p>
              {t(
                "Un hotel muy bonito, las habitaciones limpias y con todos los servicios funcionales. La atención del personal es muy amable. La comida del restaurante es muy rica y variada.",
                "A very beautiful hotel, with clean rooms and all services working properly. The staff are very kind. The restaurant food is delicious and varied.",
              )}
            </p>
          </blockquote>

          <div className="mt-6 flex flex-wrap gap-2 text-sm text-muted-foreground">
            <span className="border border-border px-3 py-1.5">
              {t("Vacaciones · viaje en grupo · amigos", "Vacation · group trip · friends")}
            </span>
            <span className="border border-border px-3 py-1.5">
              {t("Hotel de lujo · tranquilo · buen precio", "Luxury · peaceful · good value")}
            </span>
            <span className="border border-border px-3 py-1.5">
              {t("Cama: muy cómoda", "Bed: very comfortable")}
            </span>
          </div>

          <dl className="mt-6 grid grid-cols-1 gap-x-6 gap-y-3 border-t border-border pt-5 text-sm sm:grid-cols-3">
            {[
              [t("Habitaciones", "Rooms"), "5/5"],
              [t("Servicio", "Service"), "5/5"],
              [t("Ubicación", "Location"), "5/5"],
            ].map(([label, rating]) => (
              <div key={label} className="flex items-center justify-between gap-3">
                <dt className="text-muted-foreground">{label}</dt>
                <dd className="font-medium text-foreground">{rating}</dd>
              </div>
            ))}
          </dl>
        </article>

        <article className="mt-5 max-w-4xl border border-border bg-background p-5 sm:p-8">
          <header>
            <h3 className="text-xl font-medium">nerymau5</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              {t("Guía local · 425 reseñas · 480 fotos", "Local Guide · 425 reviews · 480 photos")}
            </p>
            <p className="mt-2 flex flex-wrap items-center gap-x-2 text-sm text-muted-foreground">
              <span
                role="img"
                aria-label={t("Calificación: 4 de 5 estrellas", "Rating: 4 out of 5 stars")}
                className="inline-flex gap-0.5 text-terracotta"
              >
                {Array.from({ length: 5 }, (_, index) => (
                  <Star
                    key={index}
                    className={`size-3.5 ${index < 4 ? "fill-current" : "fill-none"}`}
                    aria-hidden="true"
                  />
                ))}
              </span>
              <span>4/5 · {t("Google · hace 3 meses", "Google · 3 months ago")}</span>
            </p>
          </header>

          <blockquote className="mt-6 text-base leading-relaxed text-foreground">
            <p>
              {t(
                "Por el costo vale la pena hospedarse. Es un hotel antiguo, tiene algunos detalles para mejorar (remodelación). El refrigerador no sirve; cuenta con desayuno incluido, estacionamiento, televisión por cable y aire acondicionado. Tiene buena ubicación; considero que el caballero de recepción no es servicial.",
                "For the price, it is worth staying here. It is an old hotel with a few things that could be improved (renovations). The refrigerator does not work. It has included breakfast, parking, cable TV, and air conditioning. It is well located; I did not find the receptionist helpful.",
              )}
            </p>
          </blockquote>

          <div className="mt-6 flex flex-wrap gap-2 text-sm text-muted-foreground">
            <span className="border border-border px-3 py-1.5">
              {t("Negocios · viaje en grupo · solo/a", "Business · group trip · solo")}
            </span>
            <span className="border border-border px-3 py-1.5">{t("Tranquilo", "Quiet")}</span>
            <span className="border border-border px-3 py-1.5">
              {t(
                "Comodidad de la cama: ni fácil ni difícil",
                "Bed comfort: neither easy nor difficult",
              )}
            </span>
          </div>

          <dl className="mt-6 grid grid-cols-1 gap-x-6 gap-y-3 border-t border-border pt-5 text-sm sm:grid-cols-3">
            {[
              [t("Habitaciones", "Rooms"), "4/5"],
              [t("Servicio", "Service"), "3/5"],
              [t("Ubicación", "Location"), "4/5"],
            ].map(([label, rating]) => (
              <div key={label} className="flex items-center justify-between gap-3">
                <dt className="text-muted-foreground">{label}</dt>
                <dd className="font-medium text-foreground">{rating}</dd>
              </div>
            ))}
          </dl>
        </article>

        <div className="mt-6 flex justify-start">
          <a
            href={hotel.maps}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t(
              "Ver más reseñas en Google (se abre en una pestaña nueva)",
              "See more reviews on Google (opens in a new tab)",
            )}
            className="inline-flex min-h-11 items-center gap-2 border border-border bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground"
          >
            {t("Ver más reseñas en Google", "See more reviews on Google")}
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
