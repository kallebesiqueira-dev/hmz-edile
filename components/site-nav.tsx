"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowUpRight } from "@/components/arrow-up-right";
import { LanguageSwitcher } from "@/components/language-switcher";
import { useLanguage } from "@/components/language-provider";

type SiteNavProps = {
  onContact: () => void;
};

export function SiteNav({ onContact }: SiteNavProps) {
  const { copy } = useLanguage();
  const [open, setOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [hovered, setHovered] = useState(false);

  const close = () => setOpen(false);
  const compact = collapsed && !hovered && !open;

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
    <header className={`site-nav${compact ? " is-compact" : ""}${open ? " is-open" : ""}`}>
      <div
        className="nav-pill"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocusCapture={() => setHovered(true)}
        onBlurCapture={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
            setHovered(false);
          }
        }}
      >
        <a className="nav-logo" href="#top" aria-label={copy.navHome}>
          <Image src="/brand/hmz-logo-mark.png" alt="HMZ" width={116} height={82} priority />
        </a>
        <nav className="nav-links" aria-label={copy.navSections}>
          {copy.navItems.map((item) => (
            <a key={item.href} className="nav-link" href={item.href}>
              <span className="nav-index">{item.index}</span>
              {item.label}
            </a>
          ))}
        </nav>
        <div className="nav-actions">
          <LanguageSwitcher />
          <button className="nav-cta nav-cta-desktop" type="button" onClick={onContact}>
            {copy.cta}
            <ArrowUpRight />
          </button>
          <button
            className={`nav-toggle${open ? " is-open" : ""}`}
            type="button"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? copy.navClose : copy.navOpen}
            onClick={() => setOpen((value) => !value)}
          >
            <span />
          </button>
        </div>
      </div>
      <div id="mobile-nav" className={`mobile-panel${open ? " is-open" : ""}`}>
        {copy.navItems.map((item, index) => (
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
        <LanguageSwitcher />
        <button
          className="nav-cta"
          type="button"
          onClick={() => {
            close();
            onContact();
          }}
        >
          {copy.cta}
          <ArrowUpRight />
        </button>
      </div>
    </header>
  );
}
