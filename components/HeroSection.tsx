"use client";

import { useRef, useState } from "react";
import { ArrowUpRight, Play } from "lucide-react";
import { ProjectImage } from "@/components/ProjectImage";
import { HERO_SLIDES } from "@/data/projects";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";

type Props = {
  onWorks: () => void;
  onWatch: () => void;
};

export function HeroSection({ onWorks, onWatch }: Props) {
  const rootRef = useRef<HTMLElement>(null);
  const [index, setIndex] = useState(0);
  const slide = HERO_SLIDES[index];

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;
      const media = root.querySelector("[data-hero-media]");
      const desktop = window.matchMedia("(min-width: 981px)").matches;
      if (prefersReducedMotion()) {
        gsap.set(root.querySelectorAll("[data-hero-anim]"), { autoAlpha: 1, y: 0 });
        if (media && desktop) {
          gsap.set(media, { clipPath: "polygon(18% 0, 100% 0, 100% 100%, 0 100%)" });
        }
        return;
      }

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.fromTo(root, { y: 35, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.7 }, 0.12);
      if (media && desktop) {
        tl.fromTo(
          media,
          { clipPath: "polygon(100% 0, 100% 0, 100% 100%, 100% 100%)" },
          { clipPath: "polygon(18% 0, 100% 0, 100% 100%, 0 100%)", duration: 1.05, ease: "power3.inOut" },
          0.28,
        );
      }
      tl
        .fromTo(
          root.querySelectorAll("[data-hero-line]"),
          { y: 28, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, stagger: 0.08, duration: 0.55 },
          0.42,
        )
        .fromTo(root.querySelector("[data-hero-sub]"), { y: 16, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.45 }, 0.78)
        .fromTo(
          root.querySelectorAll("[data-hero-cta]"),
          { y: 12, autoAlpha: 0, scale: 0.96 },
          { y: 0, autoAlpha: 1, scale: 1, stagger: 0.08, duration: 0.5, ease: "back.out(1.6)" },
          0.92,
        )
        .fromTo(
          root.querySelector("[data-hero-meta]"),
          { y: 10, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.4 },
          1.12,
        );
    },
    { scope: rootRef },
  );

  const goTo = (next: number) => {
    if (next === index) return;
    const root = rootRef.current;
    const current = root?.querySelector(`[data-slide="${index}"]`);
    const incoming = root?.querySelector(`[data-slide="${next}"]`);
    setIndex(next);
    if (!root || prefersReducedMotion() || !current || !incoming) return;
    gsap.fromTo(incoming, { autoAlpha: 0, scale: 1.04 }, { autoAlpha: 1, scale: 1, duration: 0.55, ease: "power2.out" });
    gsap.to(current, { autoAlpha: 0, duration: 0.4, ease: "power2.out" });
  };

  return (
    <section ref={rootRef} id="top" className="hero-card float-card" aria-label="Presentazione HMZ">
      <div className="hero-copy">
        <p data-hero-anim data-hero-line className="kicker mb-4">
          Ristrutturazioni / Interni / Finiture
        </p>
        <h1 className="display text-[clamp(2.6rem,6vw,4.7rem)]">
          <span data-hero-anim data-hero-line className="block">
            Case. Bagni.
          </span>
          <span data-hero-anim data-hero-line className="block">
            Interni.
          </span>
          <span data-hero-anim data-hero-line className="block">
            Fatti bene<span className="yellow-dot">.</span>
          </span>
        </h1>
        <p data-hero-anim data-hero-sub className="mt-5 max-w-[28ch] text-[0.98rem] leading-relaxed text-[var(--muted)]">
          Edilizia e finiture, seguite da vicino.
          <br />
          Dall&apos;idea alla realizzazione.
        </p>
        <div className="mt-7 flex flex-wrap items-center gap-4">
          <a data-hero-anim data-hero-cta href="#lavori" className="pill-btn" onClick={onWorks}>
            Scopri i nostri lavori
            <ArrowUpRight />
          </a>
          <button data-hero-anim data-hero-cta type="button" className="ghost-btn" onClick={onWatch}>
            <span className="play-circle">
              <Play className="h-3.5 w-3.5 fill-current" />
            </span>
            Guarda un cantiere
          </button>
        </div>
      </div>

      <div data-hero-media className="hero-media">
        {HERO_SLIDES.map((item, slideIndex) => (
          <div
            key={item.id}
            data-slide={slideIndex}
            className="hero-slide"
            style={{ opacity: slideIndex === index ? 1 : 0, zIndex: slideIndex === index ? 2 : 1 }}
            aria-hidden={slideIndex !== index}
          >
            <ProjectImage src={item.src} alt={item.alt} priority={slideIndex === 0} sizes="(max-width: 980px) 100vw, 60vw" />
          </div>
        ))}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-black/5 to-transparent" />
      </div>

      <div data-hero-meta className="hero-overlay">
        <p className="text-[0.68rem] font-semibold uppercase tracking-[0.16em]">Cantiere / {slide.cantiere}</p>
        <p className="mt-1 text-[0.78rem] text-white/90">{slide.caption}</p>
        <div className="mt-3 flex justify-end gap-3" role="tablist" aria-label="Foto del cantiere">
          {HERO_SLIDES.map((item, slideIndex) => {
            const active = slideIndex === index;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={`Mostra foto ${item.id}`}
                className="min-w-7 text-[0.72rem] font-semibold tracking-[0.08em] text-white"
                onClick={() => goTo(slideIndex)}
              >
                {item.id}
                <span className={`mt-1 block h-[2px] rounded-full ${active ? "bg-[var(--yellow)]" : "bg-white/35"}`} />
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
