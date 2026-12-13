import type { CSSProperties } from "react";

export function PageHero({
  image,
  eyebrow,
  title,
}: {
  image: string;
  eyebrow: string;
  title: string;
}) {
  return (
    <section className="relative flex h-[60vh] min-h-[420px] items-end overflow-hidden">
      <img
        src={image}
        alt=""
        fetchPriority="high"
        className="hero-image absolute inset-0 size-full object-cover"
      />
      <div className="bg-overlay absolute inset-0" />
      <div className="relative mx-auto w-full max-w-7xl px-6 pb-16 text-primary-foreground">
        <p
          className="hero-enter eyebrow text-gold"
          style={{ "--hero-delay": "160ms" } as CSSProperties}
        >
          {eyebrow}
        </p>
        <h1
          className="hero-enter mt-4 text-6xl md:text-7xl"
          style={{ "--hero-delay": "300ms" } as CSSProperties}
        >
          {title}
        </h1>
      </div>
    </section>
  );
}
