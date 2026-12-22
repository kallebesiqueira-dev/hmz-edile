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
    if (prefersReducedMotion()) return;
    gsap.from("[data-footer]", {
      y: 18,
      autoAlpha: 0,
      duration: 0.7,
      ease: "power3.out",
      scrollTrigger: { trigger: "[data-footer]", start: "top 92%", once: true },
    });
  });

  return (
    <footer data-footer id="azienda" className="site-shell pb-10 pt-12">
      <div className="grid gap-8 md:grid-cols-[1.1fr_0.8fr_1.2fr_1fr_auto] md:items-stretch">
        <div className="footer-col md:pr-6">
          <BrandLockup compact />
          <p className="mt-3 max-w-[28ch] text-[0.82rem] leading-relaxed text-[var(--muted)]">{BUSINESS.legalName}</p>
        </div>
        <div className="footer-col md:px-6">
          <p className="mb-3 text-[0.78rem] font-semibold">Naviga</p>
          <div className="flex flex-col gap-1.5 text-[0.9rem] text-ink/80">
            <a href="#lavori">Lavori</a>
            <a href="#servizi">Servizi</a>
            <a href="#metodo">Metodo</a>
            <button type="button" onClick={onCompany} className="text-left">
              Azienda
            </button>
          </div>
        </div>
        <div className="footer-col md:px-6">
          <p className="mb-3 text-[0.78rem] font-semibold">Contatti</p>
          <div className="flex flex-col gap-2 text-[0.9rem] text-ink/80">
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
        <div className="footer-col md:px-6">
          <p className="text-[0.9rem] text-ink/80">{BUSINESS.company}</p>
          <p className="mt-2 text-[0.9rem] text-ink/80">
            <a href="/privacy">Privacy</a>
            <span className="px-2 text-ink/35">/</span>
            <a href="/cookie">Cookie</a>
          </p>
        </div>
        <div className="footer-col flex md:justify-end md:pl-6">
          <a
            href="#top"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--hairline)]"
            aria-label="Torna su"
          >
            <ArrowUp className="h-4 w-4" />
          </a>
        </div>
      </div>
      <p className="mt-8 text-[0.78rem] text-ink/50">
        © {new Date().getFullYear()} {BUSINESS.legalName}
      </p>
    </footer>
  );
}
