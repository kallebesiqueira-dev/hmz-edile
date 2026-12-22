type CtaStripProps = {
  onContact: () => void;
};

export function CtaStrip({ onContact }: CtaStripProps) {
  return (
    <section className="cta-strip" id="contatto">
      <div className="cta-inner">
        <h2 className="cta-title">Hai un lavoro da fare?</h2>
        <span className="cta-line" aria-hidden="true" />
        <button className="cta-button" type="button" onClick={onContact}>
          Parliamone ↗
        </button>
      </div>
    </section>
  );
}
