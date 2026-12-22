"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useLanguage } from "@/components/language-provider";
import { WORKS, type WorkItem } from "@/lib/content";

const SLOT_CLASS: Record<WorkItem["slot"], string> = {
  wide: "work-wide",
  tall: "work-tall",
  top: "work-top",
  bottom: "work-bottom",
};

export function Works() {
  const { copy } = useLanguage();
  const [activeId, setActiveId] = useState<WorkItem["id"] | null>(null);
  const activeWork = WORKS.find((work) => work.id === activeId) ?? null;
  const activeCopy = copy.works.find((work) => work.id === activeId) ?? null;

  useEffect(() => {
    if (!activeId) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveId(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeId]);

  return (
    <section className="section section-black float-card" id="lavori">
      <div className="shell">
        <div className="works-head">
          <h2 className="works-title" data-reveal>
            {copy.worksTitle}
          </h2>
          <p className="works-kicker" data-reveal data-reveal-delay="0.08">
            {copy.worksKicker}
          </p>
        </div>
        <div className="works-gallery">
          {WORKS.map((work, index) => {
            const text = copy.works.find((item) => item.id === work.id);
            return (
              <button
                key={work.id}
                className={`work-card chamfer ${SLOT_CLASS[work.slot]}`}
                type="button"
                data-reveal
                data-reveal-delay={String(index * 0.08)}
                onClick={() => setActiveId(work.id)}
              >
                <Image
                  src={work.src}
                  alt={text?.alt ?? work.alt}
                  fill
                  sizes="(max-width: 980px) 100vw, 40vw"
                  data-parallax
                />
                <span className="work-caption">{text?.caption ?? work.caption}</span>
              </button>
            );
          })}
        </div>
      </div>
      {activeWork && activeCopy ? (
        <div
          className="overlay"
          role="dialog"
          aria-modal="true"
          aria-label={activeCopy.caption}
          onClick={() => setActiveId(null)}
        >
          <div className="dialog dialog-dark" onClick={(event) => event.stopPropagation()}>
            <button
              className="dialog-close"
              type="button"
              aria-label={copy.worksClose}
              onClick={() => setActiveId(null)}
            >
              ×
            </button>
            <Image src={activeWork.src} alt={activeCopy.alt} width={1400} height={1000} priority />
            <p className="dialog-caption">{activeCopy.caption}</p>
          </div>
        </div>
      ) : null}
    </section>
  );
}
