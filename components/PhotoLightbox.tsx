"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { CAROUSEL_ITEMS } from "@/data/projects";
import { prefersReducedMotion } from "@/lib/gsap";

const PHOTO_SIZE: Record<string, { width: number; height: number }> = {
  "/images/hmz/hmz-project-wall-01.webp": { width: 1672, height: 941 },
  "/images/hmz/hmz-hero-cantiere-01.webp": { width: 1672, height: 941 },
  "/images/hmz/hmz-cartongesso-01.webp": { width: 1448, height: 1086 },
  "/images/hmz/hmz-bagno-01.webp": { width: 1448, height: 1086 },
  "/images/hmz/hmz-detail-wall-01.webp": { width: 1254, height: 1254 },
  "/images/hmz/hmz-project-ceiling-02.webp": { width: 1672, height: 941 },
  "/images/hmz/hmz-project-interior-03.webp": { width: 1672, height: 941 },
  "/images/hmz/hmz-isolamento-01.webp": { width: 1448, height: 1086 },
  "/images/hmz/hmz-finiture-01.webp": { width: 1448, height: 1086 },
};

type Props = {
  index: number | null;
  onClose: () => void;
  onIndex: (index: number) => void;
};

const EXIT_MS = 420;

export function PhotoLightbox({ index, onClose, onIndex }: Props) {
  const [present, setPresent] = useState(index !== null);
  const [visibleIndex, setVisibleIndex] = useState(index ?? 0);
  const [phase, setPhase] = useState<"open" | "closed">(index !== null ? "open" : "closed");
  const [swap, setSwap] = useState<"next" | "prev" | null>(null);
  const swipeX = useRef<number | null>(null);
  const previousIndex = useRef(index ?? 0);
  const item = CAROUSEL_ITEMS[visibleIndex];
  const total = String(CAROUSEL_ITEMS.length).padStart(2, "0");
  const current = String(visibleIndex + 1).padStart(2, "0");

  useEffect(() => {
    if (index !== null) {
      const from = previousIndex.current;
      if (present && from !== index) {
        const forward = (index - from + CAROUSEL_ITEMS.length) % CAROUSEL_ITEMS.length;
        const backward = (from - index + CAROUSEL_ITEMS.length) % CAROUSEL_ITEMS.length;
        setSwap(forward <= backward ? "next" : "prev");
      } else {
        setSwap(null);
      }
      previousIndex.current = index;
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
  const swapClass = swap === "prev" ? "is-swap is-swap-prev" : swap === "next" ? "is-swap" : "";
  const size = PHOTO_SIZE[item.src] ?? { width: 1600, height: 1200 };

  return (
    <div
      className={`photo-lightbox ${phase === "open" ? "is-open" : ""}`}
      onClick={onClose}
      role="presentation"
    >
      <button type="button" className="photo-lightbox-close" onClick={onClose} aria-label="Chiudi">
        <X className="h-4 w-4" />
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
        <ArrowLeft className="h-4 w-4" />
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
        <div className="photo-lightbox-frame">
          <Image
            key={item.src}
            className={swapClass}
            src={item.src}
            alt={item.alt}
            width={size.width}
            height={size.height}
            sizes="90vw"
            priority
          />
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
        <ArrowRight className="h-4 w-4" />
      </button>
    </div>
  );
}
