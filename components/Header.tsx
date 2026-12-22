"use client";

import { useEffect, useRef, useState } from "react";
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
  const [hovered, setHovered] = useState(false);
  const [desktop, setDesktop] = useState(false);
  const [armed, setArmed] = useState(false);
  const leaveTimer = useRef<number | null>(null);
  const idleTimer = useRef<number | null>(null);

  useGSAP(() => {
    if (prefersReducedMotion()) return;
    gsap.from("[data-header]", {
      y: -18,
      autoAlpha: 0,
      duration: 0.75,
      ease: "power3.out",
    });
  });

  useEffect(() => {
    const media = window.matchMedia("(min-width: 981px)");
    const sync = () => setDesktop(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > 18;
      setScrolled(next);
      if (next) setArmed(true);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const armIdle = () => {
      if (idleTimer.current) window.clearTimeout(idleTimer.current);
      idleTimer.current = window.setTimeout(() => {
        if (window.scrollY > 18) setArmed(true);
      }, 2400);
    };
    armIdle();
    window.addEventListener("mousemove", armIdle, { passive: true });
    window.addEventListener("keydown", armIdle);
    return () => {
      window.removeEventListener("mousemove", armIdle);
      window.removeEventListener("keydown", armIdle);
      if (idleTimer.current) window.clearTimeout(idleTimer.current);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const collapsed = desktop && !hovered && !open && (scrolled || armed);

  const onEnter = () => {
    if (leaveTimer.current) window.clearTimeout(leaveTimer.current);
    setHovered(true);
  };

  const onLeave = () => {
    if (leaveTimer.current) window.clearTimeout(leaveTimer.current);
    leaveTimer.current = window.setTimeout(() => {
      setHovered(false);
      setArmed(true);
    }, 120);
  };

  return (
    <header
      data-header
      className={`sticky top-0 z-50 transition-[background,box-shadow,backdrop-filter] duration-300 ${
        scrolled && !collapsed ? "bg-[rgba(243,240,234,0.78)] backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <div
        className={`nav-pill flex h-[78px] items-center justify-between gap-4 ${collapsed ? "is-collapsed" : ""}`}
        onMouseEnter={onEnter}
        onMouseLeave={onLeave}
        onFocusCapture={onEnter}
        onBlurCapture={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) onLeave();
        }}
      >
        <BrandLockup />
        <nav className="nav-links hidden items-center gap-8 md:flex" aria-label="Principale">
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
