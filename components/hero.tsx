"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useLanguage } from "@/components/language-provider";

export function Hero() {
  const { copy } = useLanguage();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      if (motion.matches) {
        video.pause();
        return;
      }
      void video.play().catch(() => undefined);
    };
    motion.addEventListener("change", sync);
    sync();
    return () => motion.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!modalOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setModalOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [modalOpen]);

  return (
    <section className="hero float-card" id="top">
      <div className="hero-inner">
        <div className="hero-copy">
          <h1 className="hero-title">
            {copy.heroLines.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </h1>
          <p className="hero-lead">{copy.heroLead}</p>
        </div>
        <div className="hero-media">
          <video
            ref={videoRef}
            src="/video/hero-work.mp4"
            poster="/images/hero-poster.jpg"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden="true"
          />
          <Image
            src="/images/hero-poster.jpg"
            alt=""
            fill
            sizes="(max-width: 980px) 100vw, 55vw"
            className="hero-poster-fallback"
          />
          <button
            className="play-button"
            type="button"
            aria-label={copy.heroPlay}
            onClick={() => setModalOpen(true)}
          >
            <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true">
              <path d="M7 4.5v13l11-6.5-11-6.5z" fill="currentColor" />
            </svg>
          </button>
          <p className="hero-badge">{copy.heroBadge}</p>
        </div>
      </div>
      {modalOpen ? (
        <div
          className="overlay"
          role="dialog"
          aria-modal="true"
          aria-label={copy.heroVideo}
          onClick={() => setModalOpen(false)}
        >
          <div className="dialog dialog-dark" onClick={(event) => event.stopPropagation()}>
            <button
              className="dialog-close"
              type="button"
              aria-label={copy.heroCloseVideo}
              onClick={() => setModalOpen(false)}
            >
              ×
            </button>
            <video
              src="/video/hero-work.mp4"
              poster="/images/hero-poster.jpg"
              controls
              autoPlay
              playsInline
            />
          </div>
        </div>
      ) : null}
    </section>
  );
}
