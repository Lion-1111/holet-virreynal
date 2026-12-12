import { Phone } from "lucide-react";
import { hotel } from "@/lib/hotel";

export function FloatingCallButton() {
  return (
    <a
      href={hotel.phoneHref}
      aria-label={`Llamar al ${hotel.phone}`}
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-3 rounded-full border border-navy/10 bg-gold px-5 py-3 text-navy shadow-lg transition-transform hover:scale-[1.03] hover:bg-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy sm:bottom-6 sm:right-6"
    >
      <Phone className="size-5 shrink-0" aria-hidden="true" />
      <span className="flex flex-col text-left leading-tight">
        <span className="text-xs font-semibold uppercase tracking-[0.12em]">Llamar</span>
        <span className="mt-1 text-xs">{hotel.phone}</span>
      </span>
    </a>
  );
}
