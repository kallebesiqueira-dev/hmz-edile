"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { BrandLockup } from "@/components/BrandLockup";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";

const LINKS = [
  { href: "#lavori", label: "Lavori" },
  { href: "#servizi", label: "Servizi" },
  { href: "#metodo", label: "Metodo" },
  { href: "#azienda", label: "Azienda" },
] as const;

type Props = {
  onQuote: () => void;
  onCompany: () => void;
};

export function Header({ onQuote, onCompany }: Props) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useGSAP(() => {
    if (prefersReducedMotion()) return;
    gsap.from("[data-header]", {
      y: -18,
      autoAlpha: 0,
      duration: 0.7,
      ease: "power3.out",
    });
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      data-header
      className={`sticky top-0 z-50 transition-[background,box-shadow,backdrop-filter] duration-300 ${
        scrolled ? "bg-[rgba(243,240,234,0.88)] shadow-[0_8px_24px_rgba(23,23,23,0.04)] backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <div className="site-shell flex h-[76px] items-center justify-between gap-4">
        <BrandLockup />
        <nav className="hidden items-center gap-8 md:flex" aria-label="Principale">
          {LINKS.map((link) =>
            link.href === "#azienda" ? (
              <button
                key={link.href}
                type="button"
                onClick={onCompany}
                className="text-[0.92rem] font-semibold tracking-[-0.02em] text-ink/80 hover:text-ink"
              >
                {link.label}
              </button>
            ) : (
              <a
                key={link.href}
                href={link.href}
                className="text-[0.92rem] font-semibold tracking-[-0.02em] text-ink/80 hover:text-ink"
              >
                {link.label}
              </a>
            ),
          )}
        </nav>
        <div className="flex items-center gap-2">
          <div className="hidden sm:block">
            <button type="button" onClick={onQuote} className="pill-btn whitespace-nowrap">
              Richiedi un preventivo
              <ArrowUpRight />
            </button>
          </div>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--hairline)] md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Chiudi navigazione" : "Apri navigazione"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
      {open ? (
        <div id="mobile-nav" className="border-t border-[var(--hairline)] bg-[var(--panna)] md:hidden">
          <nav className="site-shell flex flex-col gap-1 py-4" aria-label="Mobile">
            {LINKS.map((link) =>
              link.href === "#azienda" ? (
                <button
                  key={link.href}
                  type="button"
                  className="rounded-2xl px-3 py-3 text-left text-lg font-semibold"
                  onClick={() => {
                    setOpen(false);
                    onCompany();
                  }}
                >
                  {link.label}
                </button>
              ) : (
                <a
                  key={link.href}
                  href={link.href}
                  className="rounded-2xl px-3 py-3 text-lg font-semibold"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </a>
              ),
            )}
            <button
              type="button"
              className="pill-btn mt-2 w-full"
              onClick={() => {
                setOpen(false);
                onQuote();
              }}
            >
              Richiedi un preventivo
              <ArrowUpRight />
            </button>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
