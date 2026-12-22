"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { NAV_ITEMS } from "@/lib/content";

type SiteNavProps = {
  onContact: () => void;
};

export function SiteNav({ onContact }: SiteNavProps) {
  const [open, setOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);

  const close = () => setOpen(false);

  useEffect(() => {
    let lastY = window.scrollY;

    const onScroll = () => {
      const y = window.scrollY;
      const direction = lastY < y ? "down" : "up";
      lastY = y;

      if (open) {
        setCollapsed(false);
        return;
      }

      if (y <= 0) {
        setCollapsed(false);
        return;
      }

      if (direction === "down" && y > 400) {
        setCollapsed(true);
        return;
      }

      if (direction === "up") {
        setCollapsed(false);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={`site-nav${collapsed ? " is-collapsed" : ""}${open ? " is-open" : ""}`}>
      <div className="nav-pill">
        <a className="nav-logo" href="#top" aria-label="HMZ, torna all'inizio">
          <Image src="/brand/hmz-logo-mark.png" alt="HMZ" width={116} height={82} priority />
        </a>
        <span className="nav-rule" aria-hidden="true" />
        <nav className="nav-links" aria-label="Sezioni">
          {NAV_ITEMS.map((item) => (
            <a key={item.href} className="nav-link" href={item.href}>
              <span className="nav-index">{item.index}</span>
              {item.label}
            </a>
          ))}
        </nav>
        <button className="nav-cta nav-cta-desktop" type="button" onClick={onContact}>
          Parliamone ↗
        </button>
        <button
          className="nav-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Chiudi navigazione" : "Apri navigazione"}
          onClick={() => setOpen((value) => !value)}
        >
          <span />
        </button>
      </div>
      <div id="mobile-nav" className={`mobile-panel${open ? " is-open" : ""}`}>
        {NAV_ITEMS.map((item, index) => (
          <a
            key={item.href}
            className="nav-link"
            href={item.href}
            style={{ transitionDelay: open ? `${120 + index * 60}ms` : "0ms" }}
            onClick={close}
          >
            <span className="nav-index">{item.index}</span>
            {item.label}
          </a>
        ))}
        <button
          className="nav-cta"
          type="button"
          onClick={() => {
            close();
            onContact();
          }}
        >
          Parliamone ↗
        </button>
      </div>
    </header>
  );
}
