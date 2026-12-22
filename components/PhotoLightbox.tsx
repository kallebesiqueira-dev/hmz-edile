"use client";

import { useEffect } from "react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { ProjectImage } from "@/components/ProjectImage";
import { CAROUSEL_ITEMS } from "@/data/projects";

type Props = {
  index: number | null;
  onClose: () => void;
  onIndex: (index: number) => void;
};

export function PhotoLightbox({ index, onClose, onIndex }: Props) {
  const open = index !== null;
  const item = index !== null ? CAROUSEL_ITEMS[index] : null;

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") onIndex(((index ?? 0) + 1) % CAROUSEL_ITEMS.length);
      if (event.key === "ArrowLeft") onIndex(((index ?? 0) - 1 + CAROUSEL_ITEMS.length) % CAROUSEL_ITEMS.length);
    };
    window.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [index, onClose, onIndex, open]);

  if (!open || !item || index === null) return null;

  return (
    <div className="photo-lightbox" onClick={onClose} role="presentation">
      <button type="button" className="photo-lightbox-close" onClick={onClose} aria-label="Chiudi">
        <X className="h-5 w-5" />
      </button>
      <button
        type="button"
        className="photo-lightbox-nav photo-lightbox-prev"
        aria-label="Foto precedente"
        onClick={(event) => {
          event.stopPropagation();
          onIndex((index - 1 + CAROUSEL_ITEMS.length) % CAROUSEL_ITEMS.length);
        }}
      >
        <ArrowLeft className="h-5 w-5" />
      </button>
      <div
        className="photo-lightbox-frame"
        role="dialog"
        aria-modal="true"
        aria-label={item.alt}
        onClick={(event) => event.stopPropagation()}
      >
        <ProjectImage src={item.src} alt={item.alt} sizes="92vw" />
      </div>
      <button
        type="button"
        className="photo-lightbox-nav photo-lightbox-next"
        aria-label="Foto successiva"
        onClick={(event) => {
          event.stopPropagation();
          onIndex((index + 1) % CAROUSEL_ITEMS.length);
        }}
      >
        <ArrowRight className="h-5 w-5" />
      </button>
    </div>
  );
}
