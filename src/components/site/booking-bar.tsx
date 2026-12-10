import { useState } from "react";
import { Calendar, Users, Tag, Search, ChevronUp, ChevronDown } from "lucide-react";
import { hotel } from "@/lib/hotel";

export function BookingBar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="sticky bottom-0 z-50 bg-white shadow-2xl border-t border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-2.5 sm:py-3">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-3 sm:gap-6">
            <div className="flex items-center gap-2">
              <Calendar className="size-4 sm:size-5 text-navy" />
              <div>
                <p className="text-[10px] sm:text-xs text-muted-foreground">Fechas</p>
                <p className="text-xs sm:text-sm font-medium text-navy">Entrada - Salida</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Users className="size-4 sm:size-5 text-navy" />
              <div>
                <p className="text-[10px] sm:text-xs text-muted-foreground">Ocupación</p>
                <p className="text-xs sm:text-sm font-medium text-navy">2 adultos - 1 hab</p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="flex items-center gap-1 sm:gap-2 text-xs sm:text-sm font-medium text-navy hover:text-gold transition-colors"
            >
              <Search className="size-3 sm:size-4" />
              {isOpen ? (
                <ChevronUp className="size-3 sm:size-4" />
              ) : (
                <ChevronDown className="size-3 sm:size-4" />
              )}
            </button>
            <a
              href={hotel.phoneHref}
              className="bg-navy px-4 sm:px-6 py-2 sm:py-2.5 text-xs sm:text-sm font-medium text-white transition-colors hover:bg-gold hover:text-navy"
            >
              RESERVAR
            </a>
          </div>
        </div>

        {isOpen && (
          <div className="mt-4 grid gap-3 sm:gap-4 border-t border-border pt-4 grid-cols-2 sm:grid-cols-4">
            <div>
              <label className="block text-[10px] sm:text-xs font-medium text-muted-foreground mb-1 sm:mb-2">
                Entrada
              </label>
              <input
                type="date"
                className="w-full rounded-lg border border-border px-2 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm focus:border-navy focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-[10px] sm:text-xs font-medium text-muted-foreground mb-1 sm:mb-2">
                Salida
              </label>
              <input
                type="date"
                className="w-full rounded-lg border border-border px-2 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm focus:border-navy focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-[10px] sm:text-xs font-medium text-muted-foreground mb-1 sm:mb-2">
                Adultos
              </label>
              <select className="w-full rounded-lg border border-border px-2 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm focus:border-navy focus:outline-none">
                <option>1 adulto</option>
                <option selected>2 adultos</option>
                <option>3 adultos</option>
                <option>4 adultos</option>
              </select>
            </div>
            <div>
              <label className="block text-[10px] sm:text-xs font-medium text-muted-foreground mb-1 sm:mb-2">
                Habitaciones
              </label>
              <select className="w-full rounded-lg border border-border px-2 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm focus:border-navy focus:outline-none">
                <option selected>1 habitación</option>
                <option>2 habitaciones</option>
                <option>3 habitaciones</option>
              </select>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
