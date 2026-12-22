import Image from "next/image";
import { BUSINESS } from "@/lib/contact";

export function Company() {
  return (
    <section className="section section-white company-section" id="azienda">
      <div className="shell company-grid">
        <div className="company-copy">
          <h2 className="section-title" data-reveal>
            L&apos;impresa, da vicino.
          </h2>
          <div className="section-rule" data-reveal data-reveal-delay="0.06" />
          <p className="company-body company-lead" data-reveal data-reveal-delay="0.1">
            {BUSINESS.legalName} esegue lavori residenziali di edilizia e finiture a {BUSINESS.area}.
            Un solo riferimento, dal primo confronto alla consegna in cantiere.
          </p>
          <div className="company-facts">
            <div className="company-fact" data-reveal data-reveal-delay="0.12">
              <strong>{BUSINESS.inItalySince}</strong>
              <p className="company-body">In Italia dal</p>
            </div>
            <div className="company-fact" data-reveal data-reveal-delay="0.18">
              <strong>{BUSINESS.yearsInBusiness} anni</strong>
              <p className="company-body">Impresa da</p>
            </div>
            <div className="company-fact" data-reveal data-reveal-delay="0.24">
              <strong>Milano</strong>
              <p className="company-body">E provincia</p>
            </div>
          </div>
        </div>
        <div className="company-photo chamfer" data-reveal data-reveal-delay="0.1">
          <Image
            src="/images/service-rasatura-pittura.jpg"
            alt="Finitura di una parete interna"
            fill
            sizes="(max-width: 980px) 100vw, 46vw"
            data-parallax
          />
        </div>
      </div>
    </section>
  );
}
