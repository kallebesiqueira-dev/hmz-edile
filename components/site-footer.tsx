"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useLanguage } from "@/components/language-provider";
import { BUSINESS, whatsappHref } from "@/lib/contact";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const NAV_LINKS = [
  { href: "#servizi", key: "works" as const },
  { href: "#metodo", key: "method" as const },
  { href: "#preventivo", key: "quote" as const },
];

export function SiteFooter({ onQuote }: { onQuote: () => void }) {
  const { locale, t } = useLanguage();
  const rootRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced) return;
      gsap.from(".footer-statement-inner", {
        yPercent: 110,
        duration: 1.1,
        ease: "power4.out",
        scrollTrigger: { trigger: rootRef.current, start: "top 80%" },
      });
      gsap.fromTo(
        ".footer-rule",
        { scaleX: 0 },
        { scaleX: 1, duration: 1, ease: "power3.out", scrollTrigger: { trigger: rootRef.current, start: "top 78%" } },
      );
    },
    { scope: rootRef },
  );

  const scrollToTop = () => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  };

  const whatsappMessage =
    locale === "it"
      ? "Buongiorno, sono HMZ s.r.l.s — Abdelaziz Mohamed. Vorrei un sopralluogo e un preventivo."
      : "Hello, this is HMZ s.r.l.s — Abdelaziz Mohamed. I would like a site visit and a quote.";

  return (
    <footer ref={rootRef} className="bg-[#071426] text-[#DCE8F8]">
      <div className="site-shell py-24 md:py-32">
        <p className="mono text-[11px] uppercase text-[#8FAAD0]">{t.closing.kicker}</p>
        <div className="mask-line mt-4">
          <h2 className="footer-statement-inner display max-w-3xl text-4xl font-light leading-[1.16] text-white md:text-6xl">
            {t.closing.title}
          </h2>
        </div>
        <div className="footer-rule mt-6 h-px origin-left bg-white/20" />
        <div className="mt-8 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <p className="max-w-xl text-base leading-7 text-[#DCE8F8]">{t.closing.lead}</p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={onQuote}
              className="rounded-full bg-white px-6 py-3 text-sm font-medium text-[#071426]"
            >
              {t.closing.cta}
            </button>
            <a
              href="#preventivo"
              className="rounded-full border border-white/20 px-6 py-3 text-center text-sm text-white"
            >
              {t.closing.configurator}
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/14">
        <div className="site-shell grid gap-12 py-16 md:grid-cols-3 md:gap-10 md:py-20">
          <div>
            <p className="display text-2xl font-light leading-[1.16] tracking-[0.04em] text-white">{BUSINESS.legalName}</p>
            <p className="mt-4 max-w-xs text-sm leading-6 text-[#DCE8F8]">{t.footer.positioning}</p>
            <p className="mono mt-5 text-[11px] uppercase tracking-[0.14em] text-[#8FAAD0]">{t.footer.credentials}</p>
          </div>

          <div>
            <p className="mono text-[11px] uppercase text-[#8FAAD0]">{t.footer.navTitle}</p>
            <nav className="mt-5 flex flex-col gap-3" aria-label={t.footer.navTitle}>
              {NAV_LINKS.map((link) => (
                <a key={link.href} href={link.href} className="text-sm text-[#DCE8F8] transition hover:text-white">
                  {t.nav[link.key]}
                </a>
              ))}
            </nav>
          </div>

          <div>
            <p className="mono text-[11px] uppercase text-[#8FAAD0]">{t.footer.contactTitle}</p>
            <address className="mt-5 not-italic">
              <p className="text-sm leading-6 text-[#DCE8F8]">{t.footer.area}</p>
              <p className="mt-4 text-sm leading-6">
                <a href={`mailto:${t.footer.email}`} className="text-[#DCE8F8] transition hover:text-white">
                  {t.footer.email}
                </a>
              </p>
              <p className="mt-1 text-sm leading-6">
                <a href={`tel:${t.footer.phoneHref}`} className="text-[#DCE8F8] transition hover:text-white">
                  {t.footer.phone}
                </a>
              </p>
              <p className="mt-1 text-sm leading-6">
                <a
                  href={whatsappHref(whatsappMessage)}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#DCE8F8] transition hover:text-white"
                >
                  {t.footer.whatsapp}
                </a>
              </p>
            </address>
          </div>
        </div>
      </div>

      <div className="border-t border-white/14">
        <div className="site-shell flex flex-col gap-3 py-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="mono text-[11px] tracking-[0.08em] text-[#8FAAD0]">{t.footer.copy}</p>
          <button
            type="button"
            onClick={scrollToTop}
            className="mono self-start text-[11px] uppercase tracking-[0.12em] text-[#DCE8F8] transition hover:text-white sm:self-auto"
          >
            {t.footer.backToTop}
          </button>
        </div>
      </div>
    </footer>
  );
}
