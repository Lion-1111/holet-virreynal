import { ArrowRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { PageHero } from "@/components/site/page-hero";
import { Reveal } from "@/components/site/reveal";

export type LegalSection = {
  title: string;
  paragraphs?: string[];
  bullets?: string[];
};

type LegalPageProps = {
  eyebrow: string;
  title: string;
  lead: string;
  image: string;
  imageAlt: string;
  sections: LegalSection[];
  relatedHref: string;
  relatedLabel: string;
};

const contactItems = [
  {
    icon: MapPin,
    label: "Domicilio",
    value: "Av. Miguel Hidalgo 802, Centro, Teziutlán, Puebla, C.P. 73800",
  },
  {
    icon: Mail,
    label: "Correo electrónico",
    value: "hotelsuitesvirreynal@hotmail.com",
    href: "mailto:hotelsuitesvirreynal@hotmail.com",
  },
  {
    icon: Phone,
    label: "Teléfono",
    value: "+52 231 312 0174",
    href: "tel:+522313120174",
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: "+52 231 138 0551",
    href: "https://wa.me/522311380551",
  },
];

export function LegalPage({
  eyebrow,
  title,
  lead,
  image,
  imageAlt,
  sections,
  relatedHref,
  relatedLabel,
}: LegalPageProps) {
  return (
    <>
      <PageHero eyebrow={eyebrow} title={title} lead={lead} image={image} imageAlt={imageAlt} />
      <section className="bg-[#f7f3ea] px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-4xl">
          <Reveal>
            <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
              <p className="rounded-full border border-[#c9a45c]/50 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#0f1e2e]">
                Última actualización: 16 de diciembre de 2026
              </p>
              <a
                href={relatedHref}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#0f1e2e] transition hover:text-[#b58f45]"
              >
                {relatedLabel}
                <ArrowRight className="h-4 w-4 text-[#c9a45c]" aria-hidden="true" />
              </a>
            </div>

            <article className="rounded-[2rem] border border-[#c9a45c]/35 bg-white px-6 py-10 shadow-[0_24px_70px_-35px_rgba(15,30,46,0.45)] sm:px-10 sm:py-12">
              {sections.map((section, index) => (
                <section
                  key={section.title}
                  className={index === 0 ? undefined : "mt-10 border-t border-[#c9a45c]/25 pt-10"}
                >
                  <h2 className="flex items-baseline gap-4 font-display text-2xl font-semibold leading-tight text-[#0f1e2e] sm:text-3xl">
                    <span className="shrink-0 text-base font-bold tracking-[0.2em] text-[#c9a45c]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span>{section.title}</span>
                  </h2>
                  {section.paragraphs?.map((paragraph) => (
                    <p key={paragraph} className="mt-4 leading-8 text-[#33475c]">
                      {paragraph}
                    </p>
                  ))}
                  {section.bullets ? (
                    <ul className="mt-5 space-y-3">
                      {section.bullets.map((bullet) => (
                        <li key={bullet} className="flex gap-3 leading-7 text-[#33475c]">
                          <span
                            className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-[#c9a45c]"
                            aria-hidden="true"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </section>
              ))}
            </article>

            <aside className="mt-8 overflow-hidden rounded-[2rem] bg-[#0f1e2e] px-6 py-10 text-white shadow-[0_24px_70px_-35px_rgba(15,30,46,0.8)] sm:px-10">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#c9a45c]">
                Contacto
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold">Hotel Suites Virreynal</h2>
              <div className="mt-8 grid gap-6 sm:grid-cols-2">
                {contactItems.map((item) => {
                  const Icon = item.icon;
                  const content = (
                    <>
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#c9a45c]/50 text-[#c9a45c]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span>
                        <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-white/60">
                          {item.label}
                        </span>
                        <span className="mt-1 block break-words leading-6 text-white/90">
                          {item.value}
                        </span>
                      </span>
                    </>
                  );
                  return item.href ? (
                    <a
                      key={item.label}
                      href={item.href}
                      className="flex items-start gap-4 transition hover:text-[#e7cf9a]"
                      {...(item.href.startsWith("https://")
                        ? { target: "_blank", rel: "noreferrer" }
                        : {})}
                    >
                      {content}
                    </a>
                  ) : (
                    <div key={item.label} className="flex items-start gap-4">
                      {content}
                    </div>
                  );
                })}
              </div>
            </aside>
          </Reveal>
        </div>
      </section>
    </>
  );
}
