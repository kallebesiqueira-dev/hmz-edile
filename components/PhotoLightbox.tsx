"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { ProjectImage } from "@/components/ProjectImage";
import { CAROUSEL_ITEMS } from "@/data/projects";
import { prefersReducedMotion } from "@/lib/gsap";

type Props = {
  index: number | null;
  onClose: () => void;
  onIndex: (index: number) => void;
};

const EXIT_MS = 420;

export function PhotoLightbox({ index, onClose, onIndex }: Props) {
  const open = index !== null;
  const [present, setPresent] = useState(open);
  const [visibleIndex, setVisibleIndex] = useState(index ?? 0);
  const [phase, setPhase] = useState<"open" | "closed">(open ? "open" : "closed");
  const swipeX = useRef<number | null>(null);
  const item = CAROUSEL_ITEMS[visibleIndex];
  const total = String(CAROUSEL_ITEMS.length).padStart(2, "0");
  const current = String(visibleIndex + 1).padStart(2, "0");

  useEffect(() => {
    if (index !== null) {
      setVisibleIndex(index);
      setPresent(true);
      const frame = window.requestAnimationFrame(() => setPhase("open"));
      return () => window.cancelAnimationFrame(frame);
    }
    if (!present) return;
    setPhase("closed");
    const timer = window.setTimeout(() => setPresent(false), prefersReducedMotion() ? 0 : EXIT_MS);
    return () => window.clearTimeout(timer);
  }, [index, present]);

  useEffect(() => {
    if (!present) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") onIndex((visibleIndex + 1) % CAROUSEL_ITEMS.length);
      if (event.key === "ArrowLeft") onIndex((visibleIndex - 1 + CAROUSEL_ITEMS.length) % CAROUSEL_ITEMS.length);
    };
    window.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [onClose, onIndex, present, visibleIndex]);

  if (!present || !item) return null;

  const go = (next: number) => onIndex((next + CAROUSEL_ITEMS.length) % CAROUSEL_ITEMS.length);

  return (
    <div
      className={`photo-lightbox ${phase === "open" ? "is-open" : ""}`}
      onClick={onClose}
      role="presentation"
    >
      <button type="button" className="photo-lightbox-close" onClick={onClose} aria-label="Chiudi">
        <X className="h-5 w-5" />
      </button>
      <button
        type="button"
        className="photo-lightbox-nav photo-lightbox-prev"
        aria-label="Foto precedente"
        onClick={(event) => {
          event.stopPropagation();
          go(visibleIndex - 1);
        }}
      >
        <ArrowLeft className="h-5 w-5" />
      </button>
      <div
        className="photo-lightbox-stage"
        role="dialog"
        aria-modal="true"
        aria-label={item.alt}
        onClick={(event) => event.stopPropagation()}
        onPointerDown={(event) => {
          swipeX.current = event.clientX;
        }}
        onPointerUp={(event) => {
          if (swipeX.current === null) return;
          const delta = event.clientX - swipeX.current;
          swipeX.current = null;
          if (Math.abs(delta) < 48) return;
          go(delta < 0 ? visibleIndex + 1 : visibleIndex - 1);
        }}
      >
        <div key={item.src} className="photo-lightbox-frame">
          <ProjectImage src={item.src} alt={item.alt} sizes="92vw" />
        </div>
        <div className="photo-lightbox-meta">
          <p className="photo-lightbox-index">
            {current} / {total}
          </p>
          <p className="photo-lightbox-title">{item.title}</p>
          <p className="photo-lightbox-caption">{item.subtitle}</p>
        </div>
      </div>
      <button
        type="button"
        className="photo-lightbox-nav photo-lightbox-next"
        aria-label="Foto successiva"
        onClick={(event) => {
          event.stopPropagation();
          go(visibleIndex + 1);
        }}
      >
        <ArrowRight className="h-5 w-5" />
      </button>
    </div>
  );
}
