"use client";

import { useRef } from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import { MaskLine } from "@/components/MaskLine";
import { MotionCard } from "@/components/MotionCard";
import { ProjectImage } from "@/components/ProjectImage";
import { BUSINESS } from "@/lib/contact";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";

const FACTS = [
  { label: "Impresa", value: BUSINESS.legalName },
  { label: "In Italia", value: `Dal ${BUSINESS.sinceItaly}` },
  { label: "Attività", value: `Impresa da ${BUSINESS.yearsInBusiness} anni` },
  { label: "Area", value: BUSINESS.area },
] as const;

export function CompanySection() {
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;
      const frame = root.querySelector("[data-company-frame]");
      const image = root.querySelector("[data-company-parallax]");
      if (!frame || !image) return;

      if (prefersReducedMotion()) {
        gsap.set(frame, { clipPath: "inset(0% 0% 0% 0%)" });
        gsap.set(image, { yPercent: 0, scale: 1 });
        return;
      }

      gsap.fromTo(
        frame,
        { clipPath: "inset(12% 8% 12% 8%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 1.1,
          ease: "power3.out",
          scrollTrigger: { trigger: frame, start: "top 84%", once: true },
        },
      );
      gsap.fromTo(
        image,
        { yPercent: -6 },
        {
          yPercent: 6,
          ease: "none",
          scrollTrigger: { trigger: frame, start: "top bottom", end: "bottom top", scrub: true },
        },
      );
    },
    { scope: rootRef },
  );

  return (
    <MotionCard id="azienda" hover={false} className="scroll-mt-28 overflow-hidden px-5 py-10 md:px-10 md:py-14">
      <div ref={rootRef} className="company-editorial">
        <header className="company-head">
          <p className="kicker">Azienda</p>
          <h2 className="display company-title">
            <MaskLine>HMZ.</MaskLine>
            <MaskLine>
              Seguita da vicino<span className="yellow-dot">.</span>
            </MaskLine>
          </h2>
        </header>

        <div className="company-rule" aria-hidden="true" />

        <div className="company-spread">
          <div data-company-frame className="company-frame">
            <div data-company-parallax className="company-media">
              <ProjectImage
                src="/images/hmz/hmz-detail-wall-01.webp"
                alt="Dettaglio di parete chiara con luce laterale"
                sizes="(max-width: 980px) 100vw, 46vw"
              />
            </div>
          </div>

          <div className="company-copy">
            <p className="company-manifesto">
              {BUSINESS.legalName} segue ristrutturazioni di interni, bagni e appartamenti, cartongesso, finiture e
              riparazioni a {BUSINESS.area}. {BUSINESS.owner} è in Italia dal {BUSINESS.sinceItaly}. L&apos;impresa opera
              da {BUSINESS.yearsInBusiness} anni.
            </p>

            <dl className="company-facts">
              {FACTS.map((fact) => (
                <div key={fact.label}>
                  <dt>{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>

            <div className="company-contacts">
              <a href={`tel:${BUSINESS.phoneTel}`}>
                <Phone className="h-3.5 w-3.5" />
                {BUSINESS.phoneDisplay}
              </a>
              <a href={`mailto:${BUSINESS.email}`}>
                <Mail className="h-3.5 w-3.5" />
                {BUSINESS.email}
              </a>
              <p>
                <MapPin className="h-3.5 w-3.5" />
                {BUSINESS.area}
              </p>
            </div>
          </div>
        </div>
      </div>
    </MotionCard>
  );
}
