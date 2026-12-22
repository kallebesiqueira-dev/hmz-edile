"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { BrandLockup } from "@/components/BrandLockup";
import { LanguageSwitch } from "@/components/LanguageSwitch";
import { MobileMenu } from "@/components/MobileMenu";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";
import { useLocale } from "@/lib/i18n";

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
};

export function Header({ onQuote }: Props) {
  const { copy } = useLocale();
  const [scrolled, setScrolled] = useState(false);
  const [awayFromTop, setAwayFromTop] = useState(false);
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [desktop, setDesktop] = useState(false);
  const [activeHref, setActiveHref] = useState("");
  const [tucked, setTucked] = useState(false);
  const leaveTimer = useRef<number | null>(null);

  const links = [
    { href: "#chi-siamo", label: copy.nav.about },
    { href: "#servizi", label: copy.nav.services },
    { href: "#lavori", label: copy.nav.work },
    { href: "#metodo", label: copy.nav.process },
  ] as const;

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

  useLayoutEffect(() => {
    const media = window.matchMedia("(min-width: 981px)");
    const sync = () => setDesktop(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
      setAwayFromTop(window.scrollY >= 80);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = ["chi-siamo", "servizi", "lavori", "metodo"] as const;
    const syncActive = () => {
      if (window.scrollY < 220) {
        setActiveHref("");
        return;
      }
      const marker = window.scrollY + 140;
      let current: (typeof ids)[number] = "chi-siamo";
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
      if (open) {
        setTucked(false);
        return;
      }
      const cta = document.getElementById("preventivo");
      const footer = document.querySelector("[data-footer]");
      const ctaTop = cta?.getBoundingClientRect().top ?? Number.POSITIVE_INFINITY;
      const footerTop = footer?.getBoundingClientRect().top ?? Number.POSITIVE_INFINITY;
      const hide = ctaTop < window.innerHeight * 0.42 || footerTop < window.innerHeight * 0.55;
      setTucked(hide);
    };
    syncTuck();
    window.addEventListener("scroll", syncTuck, { passive: true });
    window.addEventListener("resize", syncTuck);
    return () => {
      window.removeEventListener("scroll", syncTuck);
      window.removeEventListener("resize", syncTuck);
    };
  }, [open]);

  const collapsed = desktop && awayFromTop && !hovered && !open;

  const onEnter = () => {
    if (leaveTimer.current) window.clearTimeout(leaveTimer.current);
    setHovered(true);
  };

  const onLeave = () => {
    if (leaveTimer.current) window.clearTimeout(leaveTimer.current);
    leaveTimer.current = window.setTimeout(() => {
      setHovered(false);
    }, 120);
  };

  return (
    <>
      <header
        data-header
        className={`site-header fixed inset-x-0 top-0 bg-transparent ${open ? "z-[80]" : "z-50"} ${scrolled ? "is-scrolled" : ""}`}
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
          <div className="nav-lang-mobile">
            <LanguageSwitch />
          </div>
          <nav className="nav-links hidden items-center gap-1 md:flex" aria-label={copy.nav.main}>
            {links.map((link) => {
              const active = activeHref === link.href;
              const className = `nav-link ${active ? "is-active" : ""}`;
              return (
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
            <LanguageSwitch />
          </nav>
          <div className="flex items-center gap-2">
            <div className="hidden sm:block">
              <button type="button" onClick={onQuote} className="pill-btn whitespace-nowrap">
                {copy.nav.quote}
                <ArrowUpRight />
              </button>
            </div>
            <button
              type="button"
              className={`nav-menu-btn inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--hairline)] md:hidden ${
                open ? "is-open" : ""
              }`}
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? copy.nav.closeMenu : copy.nav.openMenu}
              onClick={() => setOpen((current) => !current)}
            >
              <span className="nav-menu-lines" aria-hidden="true">
                <span />
                <span />
                <span />
              </span>
            </button>
          </div>
        </div>
        <MobileMenu open={open} onClose={() => setOpen(false)} onQuote={onQuote} />
      </header>
      <div className="nav-spacer" aria-hidden="true" />
    </>
  );
}
