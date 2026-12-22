"use client";

import { ArrowUp, Mail, MapPin, Phone } from "lucide-react";
import { BrandLockup } from "@/components/BrandLockup";
import { BUSINESS } from "@/lib/contact";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";

type Props = {
  onCompany: () => void;
};

export function Footer({ onCompany }: Props) {
  useGSAP(() => {
    if (prefersReducedMotion()) {
      gsap.set("[data-footer]", { autoAlpha: 1, y: 0 });
      return;
    }
    gsap.from("[data-footer]", {
      y: 20,
      autoAlpha: 0,
      duration: 0.75,
      ease: "power3.out",
      scrollTrigger: { trigger: "[data-footer]", start: "top 92%", once: true },
    });
    const safety = window.setTimeout(() => {
      gsap.set("[data-footer]", { autoAlpha: 1, y: 0 });
    }, 2600);
    return () => window.clearTimeout(safety);
  });

  return (
    <footer data-footer id="azienda" className="site-shell pb-12 pt-16">
      <div className="border-t border-[var(--hairline)] pt-12">
        <div className="grid gap-10 md:grid-cols-[1.15fr_0.75fr_1.2fr_0.95fr_auto] md:items-stretch">
          <div className="footer-col md:pr-8">
            <BrandLockup compact />
            <p className="mt-4 max-w-[28ch] text-[0.9rem] leading-relaxed text-[var(--muted)]">{BUSINESS.legalName}</p>
            <p className="mt-2 text-[0.82rem] text-ink/50">
              In Italia dal {BUSINESS.sinceItaly} · Impresa da {BUSINESS.yearsInBusiness} anni
            </p>
          </div>
          <div className="footer-col md:px-8">
            <p className="mb-4 text-[0.72rem] font-semibold uppercase tracking-[0.16em]">Naviga</p>
            <div className="flex flex-col gap-2 text-[0.95rem] text-ink/80">
              <a href="#lavori">Lavori</a>
              <a href="#servizi">Servizi</a>
              <a href="#metodo">Metodo</a>
              <button type="button" onClick={onCompany} className="text-left">
                Azienda
              </button>
            </div>
          </div>
          <div className="footer-col md:px-8">
            <p className="mb-4 text-[0.72rem] font-semibold uppercase tracking-[0.16em]">Contatti</p>
            <div className="flex flex-col gap-2.5 text-[0.95rem] text-ink/80">
              <a href={`tel:${BUSINESS.phoneTel}`} className="inline-flex items-center gap-2">
                <Phone className="h-3.5 w-3.5" />
                {BUSINESS.phoneDisplay}
              </a>
              <a href={`mailto:${BUSINESS.email}`} className="inline-flex items-center gap-2">
                <Mail className="h-3.5 w-3.5" />
                {BUSINESS.email}
              </a>
              <p className="inline-flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5" />
                {BUSINESS.area}
              </p>
            </div>
          </div>
          <div className="footer-col md:px-8">
            <p className="mb-4 text-[0.72rem] font-semibold uppercase tracking-[0.16em]">Note</p>
            <p className="text-[0.95rem] text-ink/80">{BUSINESS.company}</p>
            <p className="mt-2 text-[0.95rem] text-ink/80">
              <a href="/privacy">Privacy</a>
              <span className="px-2 text-ink/35">/</span>
              <a href="/cookie">Cookie</a>
            </p>
          </div>
          <div className="footer-col flex items-start md:justify-end md:pl-8">
            <a
              href="#top"
              className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[var(--hairline)] bg-[var(--ivory)] shadow-[0_10px_24px_rgba(23,23,23,0.06)]"
              aria-label="Torna su"
            >
              <ArrowUp className="h-4 w-4" />
            </a>
          </div>
        </div>
        <p className="mt-12 border-t border-[var(--hairline)] pt-6 text-center text-[0.8rem] tracking-[0.02em] text-ink/50">
          © {new Date().getFullYear()} {BUSINESS.legalName}
        </p>
      </div>
    </footer>
  );
}
