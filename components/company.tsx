"use client";

import Image from "next/image";
import { useLanguage } from "@/components/language-provider";
import { BUSINESS } from "@/lib/contact";

export function Company() {
  const { copy } = useLanguage();

  return (
    <section className="section section-white company-section float-card" id="azienda">
      <div className="shell company-grid">
        <div className="company-copy">
          <h2 className="section-title" data-reveal>
            {copy.companyTitle}
          </h2>
          <div className="section-rule" data-reveal data-reveal-delay="0.06" />
          <p className="company-body company-lead" data-reveal data-reveal-delay="0.1">
            {copy.companyLead}
          </p>
          <div className="company-facts">
            <div className="company-fact" data-reveal data-reveal-delay="0.12">
              <strong>{BUSINESS.inItalySince}</strong>
              <p className="company-body">{copy.companySince}</p>
            </div>
            <div className="company-fact" data-reveal data-reveal-delay="0.18">
              <strong>{copy.companyYearsValue}</strong>
              <p className="company-body">{copy.companyYears}</p>
            </div>
            <div className="company-fact" data-reveal data-reveal-delay="0.24">
              <strong>{copy.companyCity}</strong>
              <p className="company-body">{copy.companyArea}</p>
            </div>
          </div>
        </div>
        <div className="company-photo chamfer" data-reveal data-reveal-delay="0.1">
          <Image
            src="/images/service-rasatura-pittura.jpg"
            alt={copy.companyPhotoAlt}
            fill
            sizes="(max-width: 980px) 100vw, 46vw"
            data-parallax
          />
        </div>
      </div>
    </section>
  );
}
