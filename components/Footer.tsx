"use client";

import { ArrowUp, Mail, MapPin, Phone } from "lucide-react";
import { BrandLockup } from "@/components/BrandLockup";
import { BUSINESS } from "@/lib/contact";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";

export function Footer() {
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

  const backToTop = (
    <a
      href="#top"
      className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[var(--hairline)] bg-[var(--ivory)]"
      aria-label="Torna su"
    >
      <ArrowUp className="h-4 w-4" />
    </a>
  );

  return (
    <footer data-footer className="site-shell pb-8 pt-12 md:pb-12 md:pt-16">
      <div className="border-t border-[var(--hairline)] pt-8 md:pt-12">
        <div className="hidden md:grid md:grid-cols-[1.15fr_0.75fr_1.2fr_0.95fr] md:items-stretch">
          <div className="footer-col md:pr-8">
            <BrandLockup compact />
            <p className="mt-4 max-w-[28ch] text-[0.9rem] leading-relaxed text-[var(--muted)]">{BUSINESS.legalName}</p>
            <p className="footer-piva mt-1.5">P.IVA {BUSINESS.vat}</p>
            <p className="mt-2 text-[0.82rem] text-ink/50">
              In Italia dal {BUSINESS.sinceItaly} · Impresa da {BUSINESS.yearsInBusiness} anni
            </p>
          </div>
          <div className="footer-col md:px-8">
            <p className="mb-4 text-[0.72rem] font-semibold uppercase tracking-[0.16em]">Naviga</p>
            <div className="flex flex-col gap-2 text-[0.95rem] text-ink/80">
              <a href="#chi-siamo">Chi siamo</a>
              <a href="#servizi">Servizi</a>
              <a href="#lavori">Lavori</a>
              <a href="#metodo">Metodo</a>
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
            <p className="footer-piva mt-1.5">P.IVA {BUSINESS.vat}</p>
            <p className="mt-2 text-[0.95rem] text-ink/80">
              <a href="/privacy">Privacy</a>
              <span className="px-2 text-ink/35">/</span>
              <a href="/cookie">Cookie</a>
            </p>
          </div>
        </div>

        <div className="md:hidden">
          <div className="flex items-start justify-between gap-4">
            <div>
              <BrandLockup compact />
              <p className="mt-3 text-[0.88rem] leading-relaxed text-[var(--muted)]">{BUSINESS.legalName}</p>
              <p className="footer-piva mt-1">P.IVA {BUSINESS.vat}</p>
              <p className="mt-1 text-[0.78rem] text-ink/50">
                In Italia dal {BUSINESS.sinceItaly} · Impresa da {BUSINESS.yearsInBusiness} anni
              </p>
            </div>
            {backToTop}
          </div>

          <div className="mt-7 grid grid-cols-2 gap-6">
            <div>
              <p className="mb-3 text-[0.7rem] font-semibold uppercase tracking-[0.16em]">Naviga</p>
              <div className="flex flex-col gap-2 text-[0.92rem] text-ink/80">
                <a href="#chi-siamo" className="py-0.5">
                  Chi siamo
                </a>
                <a href="#servizi" className="py-0.5">
                  Servizi
                </a>
                <a href="#lavori" className="py-0.5">
                  Lavori
                </a>
                <a href="#metodo" className="py-0.5">
                  Metodo
                </a>
              </div>
            </div>
            <div>
              <p className="mb-3 text-[0.7rem] font-semibold uppercase tracking-[0.16em]">Contatti</p>
              <div className="flex flex-col gap-2 text-[0.86rem] text-ink/80">
                <a href={`tel:${BUSINESS.phoneTel}`} className="inline-flex items-start gap-2 py-0.5">
                  <Phone className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                  {BUSINESS.phoneDisplay}
                </a>
                <a href={`mailto:${BUSINESS.email}`} className="inline-flex items-start gap-2 py-0.5 break-all">
                  <Mail className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                  {BUSINESS.email}
                </a>
                <p className="inline-flex items-start gap-2 py-0.5">
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                  {BUSINESS.area}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-7 flex items-center justify-between border-t border-[var(--hairline)] pt-4 text-[0.82rem] text-ink/70">
            <span className="flex flex-col gap-0.5">
              <span>{BUSINESS.company}</span>
              <span className="footer-piva">P.IVA {BUSINESS.vat}</span>
            </span>
            <span>
              <a href="/privacy">Privacy</a>
              <span className="px-2 text-ink/35">/</span>
              <a href="/cookie">Cookie</a>
            </span>
          </div>
        </div>

        <div className="relative mt-6 border-t border-[var(--hairline)] pt-5 md:mt-12 md:pt-6">
          <p className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-center text-[0.78rem] tracking-[0.02em] text-ink/50 md:px-16 md:text-[0.8rem]">
            <span>
              © {new Date().getFullYear()} {BUSINESS.legalName}
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="footer-piva-sep" aria-hidden="true">
                ·
              </span>
              <span className="footer-piva">P.IVA {BUSINESS.vat}</span>
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="footer-piva-sep" aria-hidden="true">
                ·
              </span>
              <a
                className="footer-credit"
                href="https://ctrlagency.dev"
                target="_blank"
                rel="noopener noreferrer"
              >
                by: CTRL Agency
              </a>
            </span>
          </p>
          <div className="absolute right-0 top-1/2 hidden -translate-y-1/2 md:block">{backToTop}</div>
        </div>
      </div>
    </footer>
  );
}
