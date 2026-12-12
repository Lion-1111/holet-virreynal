import { Phone } from "lucide-react";
import { hotel } from "@/lib/hotel";

export function FloatingCallButton() {
  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2 sm:bottom-6 sm:right-6">
      <span className="rounded-full border border-gold/70 bg-navy px-4 py-2 text-xs font-semibold text-primary-foreground shadow-lg">
        Llamar · {hotel.phone}
      </span>
      <a
        href={hotel.phoneHref}
        aria-label={`Llamar al ${hotel.phone}`}
        className="inline-flex size-16 items-center justify-center rounded-full border border-gold bg-navy text-gold shadow-xl transition-transform hover:scale-105 hover:bg-primary-foreground hover:text-navy focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
      >
        <Phone className="size-7" aria-hidden="true" />
      </a>
    </div>
  );
}
