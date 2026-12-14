import { Phone } from "lucide-react";
import { hotel } from "@/lib/hotel";

export function FloatingCallButton() {
  return (
    <div className="floating-call-button fixed bottom-3 right-3 z-40 sm:bottom-6 sm:right-6">
      <a
        href={hotel.phoneHref}
        aria-label={`Llamar al ${hotel.phone}`}
        className="inline-flex size-11 items-center justify-center rounded-full border border-primary-foreground/80 bg-gold text-navy shadow-xl transition-transform hover:scale-105 hover:bg-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold sm:size-12"
      >
        <Phone className="size-5" aria-hidden="true" />
      </a>
    </div>
  );
}
