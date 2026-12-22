type Props = {
  compact?: boolean;
};

export function BrandLockup({ compact = false }: Props) {
  return (
    <a href="#top" className="flex items-baseline gap-2.5 text-ink" aria-label="HMZ Edilizia e Finiture, torna all'inizio">
      <span
        className={`font-black tracking-[-0.06em] ${compact ? "text-[1.35rem]" : "text-[1.55rem]"}`}
        style={{ fontFamily: "var(--font-display)" }}
      >
        HMZ
      </span>
      <span className="brand-line text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-ink/80">
        Edilizia & Finiture
      </span>
    </a>
  );
}
