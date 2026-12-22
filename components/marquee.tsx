const ITEMS = [
  "Bagni",
  "Appartamenti",
  "Cartongesso",
  "Cappotto",
  "Finiture",
  "Riparazioni",
  "Milano e provincia",
];

export function Marquee() {
  const sequence = [...ITEMS, ...ITEMS];

  return (
    <section className="marquee" aria-hidden="true">
      <div className="marquee-track" data-marquee>
        {sequence.map((item, index) => (
          <span key={`${item}-${index}`}>{item}</span>
        ))}
      </div>
    </section>
  );
}
