import { useSiteLanguage } from "@/lib/site-language";

type LegalAcceptanceProps = {
  id: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  error?: boolean;
  dark?: boolean;
  compact?: boolean;
  className?: string;
};

/** Casilla de aceptación legal integrada al estilo navy/dorado del hotel. */
export function LegalAcceptance({
  id,
  checked,
  onChange,
  error,
  dark = false,
  compact = false,
  className = "",
}: LegalAcceptanceProps) {
  const { t } = useSiteLanguage();
  const linkClass = dark
    ? "font-semibold text-[#e3c878] underline decoration-[#c9a84c]/70 underline-offset-2 transition hover:text-[#f2dda3]"
    : "font-semibold text-[#8a6d2f] underline decoration-[#c9a84c] underline-offset-2 transition hover:text-[#101c3d]";
  return (
    <div
      className={`${compact ? "px-3.5 py-3" : "px-4 py-3.5"} rounded-xl border text-left ${
        dark
          ? "border-[#c9a84c]/30 bg-white/[0.06] text-white/85"
          : "border-[#d8c690]/70 bg-[#fbf7ec] text-[#24304d]"
      } ${className}`}
    >
      <label
        htmlFor={id}
        className={`flex cursor-pointer items-start gap-3 ${
          compact ? "text-[13px] leading-snug" : "text-sm leading-relaxed"
        }`}
      >
        <input
          id={id}
          type="checkbox"
          checked={checked}
          onChange={(event) => onChange(event.target.checked)}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          className="mt-0.5 size-[18px] shrink-0 cursor-pointer accent-[#b08d3e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c9a84c]"
        />
        <span>
          {t("Acepto los", "I accept the")}{" "}
          <a
            href="/terminos-y-condiciones"
            target="_blank"
            rel="noreferrer"
            onClick={(event) => event.stopPropagation()}
            className={linkClass}
          >
            {t("Términos y condiciones", "Terms and conditions")}
          </a>{" "}
          {t("y el", "and the")}{" "}
          <a
            href="/aviso-de-privacidad"
            target="_blank"
            rel="noreferrer"
            onClick={(event) => event.stopPropagation()}
            className={linkClass}
          >
            {t("Aviso de privacidad", "Privacy notice")}
          </a>
          .
        </span>
      </label>
      {error ? (
        <p
          id={`${id}-error`}
          role="alert"
          className={`mt-2.5 rounded-lg px-3 py-2 text-[13px] font-medium leading-snug ${
            dark ? "bg-[#5c1a14]/60 text-[#ffc9bd]" : "bg-[#fdf0ee] text-[#9c2b1e]"
          }`}
        >
          {t(
            "Para continuar, marca la casilla de aceptación de los Términos y condiciones y el Aviso de privacidad.",
            "To continue, please check the box to accept the Terms and conditions and the Privacy notice.",
          )}
        </p>
      ) : null}
    </div>
  );
}
