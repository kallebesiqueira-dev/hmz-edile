"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu } from "lucide-react";
import { BrandLockup } from "@/components/BrandLockup";
import { MobileMenu } from "@/components/MobileMenu";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";

const LINKS = [
  { href: "#lavori", label: "Lavori" },
  { href: "#servizi", label: "Servizi" },
  { href: "#metodo", label: "Metodo" },
  { href: "#azienda", label: "Azienda" },
] as const;

function NavLabel({ label }: { label: string }) {
  return (
    <span className="nav-roll" aria-hidden="true">
      <span className="nav-roll-track">
        <span>{label}</span>
        <span>{label}</span>
      </span>
    </span>
  );
}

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
  const [activeHref, setActiveHref] = useState("");
  const [tucked, setTucked] = useState(false);
  const leaveTimer = useRef<number | null>(null);
  const idleTimer = useRef<number | null>(null);

  useGSAP(() => {
    if (prefersReducedMotion()) return;
    gsap.from("[data-header]", {
      y: -18,
      autoAlpha: 0,
      duration: 0.75,
      ease: "power3.out",
      clearProps: "transform",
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
    const ids = ["lavori", "servizi", "metodo", "azienda"] as const;
    const syncActive = () => {
      if (window.scrollY < 220) {
        setActiveHref("");
        return;
      }
      const marker = window.scrollY + 140;
      let current: (typeof ids)[number] = "lavori";
      for (const id of ids) {
        const node = document.getElementById(id);
        if (node && node.offsetTop <= marker) current = id;
      }
      setActiveHref(`#${current}`);
    };
    syncActive();
    window.addEventListener("scroll", syncActive, { passive: true });
    return () => window.removeEventListener("scroll", syncActive);
  }, []);

  useEffect(() => {
    const syncTuck = () => {
      if (!desktop || open) {
        setTucked(false);
        return;
      }
      const cta = document.getElementById("preventivo");
      const footer = document.getElementById("azienda");
      const ctaTop = cta?.getBoundingClientRect().top ?? Number.POSITIVE_INFINITY;
      const footerTop = footer?.getBoundingClientRect().top ?? Number.POSITIVE_INFINITY;
      const hide = ctaTop < window.innerHeight - 24 || footerTop < window.innerHeight - 8;
      setTucked(hide);
    };
    syncTuck();
    window.addEventListener("scroll", syncTuck, { passive: true });
    window.addEventListener("resize", syncTuck);
    return () => {
      window.removeEventListener("scroll", syncTuck);
      window.removeEventListener("resize", syncTuck);
    };
  }, [desktop, open]);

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
      className="sticky top-0 z-50 bg-transparent"
    >
      <div
        className={`nav-pill flex h-[72px] items-center justify-between gap-4 ${collapsed ? "is-collapsed" : ""} ${
          tucked ? "is-tucked" : ""
        }`}
        aria-hidden={tucked || undefined}
        inert={tucked || undefined}
        onMouseEnter={onEnter}
        onMouseLeave={onLeave}
        onFocusCapture={onEnter}
        onBlurCapture={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) onLeave();
        }}
      >
        <BrandLockup />
        <nav className="nav-links hidden items-center gap-1 md:flex" aria-label="Principale">
          {LINKS.map((link) => {
            const active = activeHref === link.href;
            const className = `nav-link ${active ? "is-active" : ""}`;
            return link.href === "#azienda" ? (
              <button
                key={link.href}
                type="button"
                onClick={onCompany}
                className={className}
                aria-label={link.label}
              >
                <NavLabel label={link.label} />
              </button>
            ) : (
              <a
                key={link.href}
                href={link.href}
                className={className}
                aria-label={link.label}
                aria-current={active ? "true" : undefined}
              >
                <NavLabel label={link.label} />
              </a>
            );
          })}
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
            aria-label="Apri navigazione"
            onClick={() => setOpen(true)}
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>
      <MobileMenu
        open={open}
        onClose={() => setOpen(false)}
        onQuote={onQuote}
        onCompany={onCompany}
      />
    </header>
  );
}
