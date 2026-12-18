import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { media } from "@/lib/media";
import { useSiteLanguage } from "@/lib/site-language";

export function WelcomeToTeziutlan() {
  const { t } = useSiteLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  const facadeClip = useTransform(
    scrollYProgress,
    [0, 0.48],
    ["inset(12% 8% 12% 8% round 2px)", "inset(0% 0% 0% 0% round 2px)"],
  );
  const patioOpacity = useTransform(scrollYProgress, [0.4, 0.64], [0, 1]);
  const patioY = useTransform(scrollYProgress, [0.4, 0.64], [24, 0]);

  return (
    <section
      id="nosotros" ref={sectionRef}
      aria-labelledby="welcome-teziutlan-heading"
      className="relative h-[210svh] bg-background"
    >
      <div className="sticky top-0 flex h-svh items-center justify-center overflow-hidden bg-background px-4 py-6 sm:px-6">
        <div className="w-full max-w-7xl">
          <header className="mx-auto max-w-4xl text-center">
            <p className="eyebrow text-terracotta">Hotel Suites Virreynal</p>
            <h2
              id="welcome-teziutlan-heading"
              className="mt-2 text-balance font-display text-[clamp(2rem,8vw,4.5rem)] leading-[0.98] text-foreground sm:mt-3 sm:text-5xl lg:text-7xl"
            >
              {t("Bienvenidos a Teziutlán", "Welcome to Teziutlán")}
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-pretty text-sm leading-relaxed text-foreground/80 sm:mt-4 sm:text-base md:text-lg">
              {t(
                "En el corazón de la Perla de la Sierra, a un paso de la catedral. Tradición, descanso y la atención de siempre.",
                "In the heart of the Pearl of the Sierra, steps from the cathedral. Tradition, comfort, and warm hospitality.",
              )}
            </p>
          </header>

          <div className="relative mx-auto mt-5 h-[clamp(18rem,54svh,38rem)] w-full max-w-5xl sm:mt-6 md:mt-8 md:h-[clamp(24rem,62svh,42rem)]">
            <motion.figure
              className="absolute right-[8%] top-0 h-full aspect-[2/3] overflow-hidden bg-muted shadow-xl md:right-[12%]"
              style={{
                clipPath: prefersReducedMotion ? "inset(0% 0% 0% 0% round 2px)" : facadeClip,
              }}
            >
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-K22TWn43Wgvcqs2YaIsUUjHw5pP4AH.png"
                alt={t(
                  "Catedral iluminada de Teziutlán por la noche",
                  "Teziutlán Cathedral illuminated at night",
                )}
                loading="lazy"
                decoding="async"
                className="size-full object-cover object-center"
              />
            </motion.figure>

            <motion.figure
              className="absolute bottom-0 left-[4%] z-10 aspect-[4/5] w-[42%] max-w-64 overflow-hidden border-4 border-background bg-muted shadow-xl md:left-[20%] md:max-w-80 md:w-[36%] lg:left-[28%]"
              style={{
                opacity: prefersReducedMotion ? 1 : patioOpacity,
                y: prefersReducedMotion ? 0 : patioY,
              }}
            >
              <img
                src={media.fachada}
                alt={t(
                  "Entrada y fachada del Hotel Suites Virreynal en Teziutlán",
                  "The colonial entrance and facade of Hotel Suites Virreynal in Teziutlán",
                )}
                loading="lazy"
                decoding="async"
                className="size-full object-cover object-center"
              />
            </motion.figure>
          </div>
        </div>
      </div>
    </section>
  );
}
