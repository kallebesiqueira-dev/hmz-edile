"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { WORKS, type WorkItem } from "@/lib/content";

const SLOT_CLASS: Record<WorkItem["slot"], string> = {
  wide: "work-wide",
  tall: "work-tall",
  top: "work-top",
  bottom: "work-bottom",
};

export function Works() {
  const [active, setActive] = useState<WorkItem | null>(null);

  useEffect(() => {
    if (!active) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActive(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active]);

  return (
    <section className="section section-black" id="lavori">
      <div className="shell">
        <div className="works-head">
          <h2 className="works-title">Il lavoro, passo dopo passo.</h2>
          <p className="works-kicker">/ Lavorazioni in corso</p>
        </div>
        <div className="works-gallery">
          {WORKS.map((work) => (
            <button
              key={work.id}
              className={`work-card ${SLOT_CLASS[work.slot]}`}
              type="button"
              onClick={() => setActive(work)}
            >
              <Image src={work.src} alt={work.alt} fill sizes="(max-width: 980px) 100vw, 40vw" />
              <span className="work-caption">{work.caption}</span>
            </button>
          ))}
        </div>
      </div>
      {active ? (
        <div
          className="overlay"
          role="dialog"
          aria-modal="true"
          aria-label={active.caption}
          onClick={() => setActive(null)}
        >
          <div className="dialog dialog-dark" onClick={(event) => event.stopPropagation()}>
            <button
              className="dialog-close"
              type="button"
              aria-label="Chiudi anteprima"
              onClick={() => setActive(null)}
            >
              ×
            </button>
            <Image src={active.src} alt={active.alt} width={1400} height={1000} priority />
            <p className="dialog-caption">{active.caption}</p>
          </div>
        </div>
      ) : null}
    </section>
  );
}
