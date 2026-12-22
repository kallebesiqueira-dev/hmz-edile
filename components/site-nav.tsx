"use client";

import { useState } from "react";
import Image from "next/image";
import { NAV_ITEMS } from "@/lib/content";

type SiteNavProps = {
  onContact: () => void;
};

export function SiteNav({ onContact }: SiteNavProps) {
  const [open, setOpen] = useState(false);

  const close = () => setOpen(false);

  return (
    <header className="site-nav">
      <div className="nav-pill">
        <a className="nav-logo" href="#top" aria-label="HMZ, torna all'inizio">
          <Image
            src="/brand/hmz-logo-mark.png"
            alt="HMZ"
            width={116}
            height={82}
            priority
          />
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
        {NAV_ITEMS.map((item) => (
          <a key={item.href} className="nav-link" href={item.href} onClick={close}>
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
