import { METHOD } from "@/lib/content";

export function Method() {
  return (
    <section className="section section-white" id="metodo">
      <div className="shell method-grid">
        <h2 className="section-title" data-reveal>
          Un percorso chiaro.
        </h2>
        {METHOD.map((step, index) => (
          <article
            className="method-col"
            key={step.index}
            data-reveal
            data-reveal-delay={String(0.08 + index * 0.08)}
          >
            <span className="method-index">{step.index}</span>
            <h3 className="method-title">{step.title}</h3>
            <p className="method-body">{step.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
