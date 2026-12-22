"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { LanguageSwitch } from "@/components/LanguageSwitch";
import { BUSINESS } from "@/lib/contact";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { useLocale } from "@/lib/i18n";

type Props = {
  open: boolean;
  onClose: () => void;
  onQuote: () => void;
};

export function MobileMenu({ open, onClose, onQuote }: Props) {
  const { copy } = useLocale();
  const rootRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  const [present, setPresent] = useState(open);

  const links = [
    { href: "#chi-siamo", number: "01", label: copy.nav.about },
    { href: "#servizi", number: "02", label: copy.nav.services },
    { href: "#lavori", number: "03", label: copy.nav.work },
    { href: "#metodo", number: "04", label: copy.nav.process },
  ] as const;

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (open) setPresent(true);
  }, [open]);

  useEffect(() => {
    if (!present) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose, present]);

  useEffect(() => {
    const root = rootRef.current;
    if (!present || !root) return;

    const items = root.querySelectorAll("[data-menu-item]");
    const reduce = prefersReducedMotion();

    if (open) {
      if (reduce) {
        gsap.set(root, { autoAlpha: 1 });
        gsap.set(items, { autoAlpha: 1, y: 0 });
        return;
      }
      gsap.fromTo(root, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.38, ease: "power2.out" });
      gsap.fromTo(
        items,
        { y: 22, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, stagger: 0.055, duration: 0.52, ease: "power3.out", delay: 0.08 },
      );
      return;
    }

    if (reduce) {
      setPresent(false);
      return;
    }

    const timeline = gsap.timeline({
      onComplete: () => setPresent(false),
    });
    timeline
      .to(items, { y: 12, autoAlpha: 0, stagger: 0.03, duration: 0.22, ease: "power2.in" }, 0)
      .to(root, { autoAlpha: 0, duration: 0.28, ease: "power2.inOut" }, 0.08);

    return () => {
      timeline.kill();
    };
  }, [open, present]);

  if (!present || !mounted) return null;

  return createPortal(
    <div
      ref={rootRef}
      id="mobile-nav"
      className="mobile-menu fixed inset-0 z-[70] flex flex-col px-6 pb-8 pt-[5.4rem] md:hidden"
      role="dialog"
      aria-modal="true"
      aria-label={copy.nav.menu}
    >
      <div className="flex items-center justify-end" data-menu-item>
        <LanguageSwitch />
      </div>

      <nav className="mt-10 flex flex-1 flex-col gap-2" aria-label={copy.nav.mobile}>
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            data-menu-item
            className="flex items-baseline gap-4 py-2"
            onClick={onClose}
          >
            <span className="w-8 text-[0.78rem] font-semibold tracking-[0.12em] text-ink/40">{link.number}</span>
            <span className="menu-link">{link.label}</span>
          </a>
        ))}
        <button
          type="button"
          data-menu-item
          className="pill-btn mt-6 w-fit"
          onClick={() => {
            onClose();
            onQuote();
          }}
        >
          {copy.nav.quote}
          <ArrowUpRight />
        </button>
      </nav>

      <div data-menu-item className="mt-8 border-t border-[var(--hairline)] pt-5 text-[0.92rem] text-ink/75">
        <a href={`tel:${BUSINESS.phoneTel}`} className="flex items-center gap-2 py-1.5">
          <Phone className="h-4 w-4" />
          {BUSINESS.phoneDisplay}
        </a>
        <a href={`mailto:${BUSINESS.email}`} className="flex items-center gap-2 py-1.5">
          <Mail className="h-4 w-4" />
          {BUSINESS.email}
        </a>
        <p className="flex items-center gap-2 py-1.5">
          <MapPin className="h-4 w-4" />
          {copy.footer.area}
        </p>
      </div>
    </div>,
    document.body,
  );
}
