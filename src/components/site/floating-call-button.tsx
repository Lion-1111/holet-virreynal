import { Phone } from "lucide-react";
import { hotel } from "@/lib/hotel";

export function FloatingCallButton() {
  return (
    <div className="floating-call-button fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2 sm:bottom-6 sm:right-6">
      <span className="rounded-full border border-navy/10 bg-gold px-4 py-2 text-xs font-semibold text-navy shadow-lg">
        ¡Atención inmediata!
      </span>
      <a
        href={hotel.phoneHref}
        aria-label={`Llamar al ${hotel.phone}`}
        className="inline-flex size-16 items-center justify-center rounded-full border border-primary-foreground/80 bg-gold text-navy shadow-xl transition-transform hover:scale-105 hover:bg-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
      >
        <Phone className="size-7" aria-hidden="true" />
      </a>
    </div>
  );
}
