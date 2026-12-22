import { SERVICES } from "@/lib/content";

export function Services() {
  return (
    <section className="section section-white" id="servizi">
      <div className="shell services-grid">
        <div>
          <h2 className="section-title">Dove possiamo intervenire.</h2>
          <div className="section-rule" />
        </div>
        <div className="v-rule" aria-hidden="true" />
        <div className="service-list">
          {SERVICES.map((service) => (
            <article className="service-row" key={service.index}>
              <span className="service-index">{service.index}</span>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-body">{service.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
