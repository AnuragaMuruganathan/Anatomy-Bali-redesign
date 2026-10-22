import StripeBand from "./StripeBand";

/** Typographic stand-in for a room photograph: deck-chair stripe over an oversized numeral. */
export default function NumeralPanel({
  value,
  label,
  className = "",
  labelClassName = "opacity-75",
}: {
  value: string;
  label?: string;
  className?: string;
  labelClassName?: string;
}) {
  return (
    <div className={`relative flex flex-col overflow-hidden ${className}`} aria-hidden>
      <StripeBand />
      <div className="gutter flex flex-col pt-8 md:pt-12">
        <span className="display text-[clamp(150px,22vw,400px)] leading-[0.8]">{value}</span>
        {label && <span className={`mt-5 text-[12px] font-bold tracking-[0.14em] ${labelClassName}`}>{label}</span>}
      </div>
    </div>
  );
}
