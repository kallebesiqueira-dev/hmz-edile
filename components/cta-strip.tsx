"use client";

import { useLanguage } from "@/components/language-provider";

export function CtaStrip() {
  const { copy } = useLanguage();

  return (
    <section className="cta-strip float-card" id="contatto">
      <div className="cta-inner">
        <h2 className="cta-title" data-reveal>
          {copy.ctaTitle}
        </h2>
        <span className="cta-line" aria-hidden="true" />
      </div>
    </section>
  );
}
