"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowUpRight, Mail, MapPin, Phone, X } from "lucide-react";
import { BrandLockup } from "@/components/BrandLockup";
import { BUSINESS } from "@/lib/contact";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";

const LINKS = [
  { href: "#lavori", number: "01", label: "Lavori" },
  { href: "#servizi", number: "02", label: "Servizi" },
  { href: "#metodo", number: "03", label: "Metodo" },
  { href: "#azienda", number: "04", label: "Azienda" },
] as const;

type Props = {
  open: boolean;
  onClose: () => void;
  onQuote: () => void;
  onCompany: () => void;
};

export function MobileMenu({ open, onClose, onQuote, onCompany }: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;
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
  }, [onClose, open]);

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!open || !root) return;
      if (prefersReducedMotion()) {
        gsap.set(root, { autoAlpha: 1 });
        gsap.set(root.querySelectorAll("[data-menu-item]"), { autoAlpha: 1, y: 0 });
        return;
      }
      gsap.fromTo(root, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.28, ease: "power2.out" });
      gsap.fromTo(
        root.querySelectorAll("[data-menu-item]"),
        { y: 18, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, stagger: 0.05, duration: 0.4, ease: "power3.out", delay: 0.06 },
      );
    },
    { dependencies: [open], scope: rootRef },
  );

  if (!open || !mounted) return null;

  return createPortal(
    <div
      ref={rootRef}
      id="mobile-nav"
      className="fixed inset-0 z-[70] flex flex-col bg-[var(--ivory)] px-6 pb-8 pt-5 md:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
    >
      <div className="flex items-center justify-between">
        <BrandLockup />
        <button
          type="button"
          onClick={onClose}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--hairline)] bg-white"
          aria-label="Chiudi navigazione"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <nav className="mt-12 flex flex-1 flex-col gap-2" aria-label="Mobile">
        {LINKS.map((link) =>
          link.href === "#azienda" ? (
            <button
              key={link.href}
              type="button"
              data-menu-item
              className="flex items-baseline gap-4 py-2 text-left"
              onClick={() => {
                onClose();
                onCompany();
              }}
            >
              <span className="w-8 text-[0.78rem] font-semibold tracking-[0.12em] text-ink/40">{link.number}</span>
              <span className="menu-link">{link.label}</span>
            </button>
          ) : (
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
          ),
        )}
        <button
          type="button"
          data-menu-item
          className="pill-btn mt-6 w-fit"
          onClick={() => {
            onClose();
            onQuote();
          }}
        >
          Richiedi un preventivo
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
          {BUSINESS.area}
        </p>
      </div>
    </div>,
    document.body,
  );
}
