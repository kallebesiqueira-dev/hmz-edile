import Image from "next/image";
import { SERVICES } from "@/lib/content";

export function Services() {
  return (
    <section className="section section-white" id="servizi">
      <div className="shell services-intro">
        <div className="services-photo chamfer" data-reveal>
          <Image
            src="/images/service-bagni-appartamenti.jpg"
            alt="Bagno ristrutturato con finiture interne"
            fill
            sizes="(max-width: 980px) 100vw, 46vw"
            data-parallax
          />
        </div>
        <div className="services-copy">
          <h2 className="section-title" data-reveal>
            Dove possiamo intervenire.
          </h2>
          <div className="section-rule" data-reveal data-reveal-delay="0.08" />
          <p className="section-lead" data-reveal data-reveal-delay="0.12">
            Interventi di edilizia e finiture su case, bagni e interni, seguiti da vicino a Milano e
            provincia.
          </p>
        </div>
      </div>
      <div className="shell service-list">
        {SERVICES.map((service, index) => (
          <article
            className="service-row"
            key={service.index}
            data-reveal
            data-reveal-delay={String(index * 0.06)}
          >
            <span className="service-index">{service.index}</span>
            <h3 className="service-title">{service.title}</h3>
            <p className="service-body">{service.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
