"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ArrowUpRight, Play } from "lucide-react";
import { MaskLine } from "@/components/MaskLine";
import { ProjectImage } from "@/components/ProjectImage";
import { HERO_SLIDES } from "@/data/projects";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";
import { HERO_CLIP_FALLBACK, heroTrapezoidPath, roundedRectPath } from "@/lib/heroClip";

type Props = {
  onWorks: () => void;
  onWatch: () => void;
};

export function HeroSection({ onWorks, onWatch }: Props) {
  const rootRef = useRef<HTMLElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const clipId = useId().replace(/:/g, "");
  const [index, setIndex] = useState(0);
  const [clipPath, setClipPath] = useState(HERO_CLIP_FALLBACK);
  const slide = HERO_SLIDES[index];

  useEffect(() => {
    const media = mediaRef.current;
    if (!media) return;

    const updateClip = () => {
      const width = media.offsetWidth;
      const height = media.offsetHeight;
      if (width < 2 || height < 2) return;
      const mobile = window.matchMedia("(max-width: 980px)").matches;
      setClipPath(mobile ? roundedRectPath(width, height, 22) : heroTrapezoidPath(width, height, 32));
    };

    updateClip();
    const observer = new ResizeObserver(updateClip);
    observer.observe(media);
    window.addEventListener("resize", updateClip);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateClip);
    };
  }, []);

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;
      const media = root.querySelector("[data-hero-media]");
      const inner = root.querySelectorAll("[data-hero-parallax]");
      if (prefersReducedMotion()) {
        gsap.set(root.querySelectorAll("[data-hero-anim], [data-mask-inner]"), { autoAlpha: 1, y: 0, yPercent: 0 });
        return;
      }

      gsap.set(root.querySelectorAll("[data-mask-inner]"), { yPercent: 110 });
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.fromTo(root, { y: 35, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.75 }, 0.1);
      if (media) {
        tl.fromTo(media, { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.05, ease: "power3.inOut" }, 0.22);
      }
      tl.fromTo(
        root.querySelectorAll("[data-mask-inner]"),
        { yPercent: 110 },
        { yPercent: 0, stagger: 0.08, duration: 0.85, ease: "power4.out" },
        0.38,
      )
        .fromTo(root.querySelector("[data-hero-sub]"), { y: 16, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.5 }, 0.82)
        .fromTo(
          root.querySelectorAll("[data-hero-cta]"),
          { y: 12, autoAlpha: 0, scale: 0.96 },
          { y: 0, autoAlpha: 1, scale: 1, stagger: 0.08, duration: 0.5, ease: "back.out(1.6)" },
          0.96,
        )
        .fromTo(root.querySelector("[data-hero-meta]"), { y: 10, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.4 }, 1.16);

      gsap.fromTo(
        inner,
        { yPercent: -2, scale: 1 },
        {
          yPercent: 2,
          scale: 1.02,
          ease: "none",
          scrollTrigger: {
            trigger: root,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        },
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
    gsap.fromTo(incoming, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.45, ease: "power2.out" });
    gsap.to(current, { autoAlpha: 0, duration: 0.4, ease: "power2.out" });
  };

  return (
    <section ref={rootRef} id="top" className="hero-card float-card" aria-label="Presentazione HMZ">
      <div className="hero-copy">
        <p className="kicker mb-5">
          <MaskLine>Ristrutturazioni / Interni / Finiture</MaskLine>
        </p>
        <h1 className="display text-[clamp(2.5rem,4.8vw,4.35rem)]">
          <MaskLine>Case. Bagni.</MaskLine>
          <MaskLine>Interni.</MaskLine>
          <MaskLine>
            Fatti bene<span className="yellow-dot">.</span>
          </MaskLine>
        </h1>
        <p data-hero-anim data-hero-sub className="mt-6 max-w-[32ch] text-[1.02rem] leading-relaxed text-[var(--muted)]">
          Edilizia e finiture, seguite da vicino.
          <br />
          Dall&apos;idea alla realizzazione.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-4">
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

      <svg className="absolute h-0 w-0" aria-hidden="true" focusable="false">
        <defs>
          <clipPath id={clipId} clipPathUnits="userSpaceOnUse">
            <path d={clipPath} />
          </clipPath>
        </defs>
      </svg>

      <div
        ref={mediaRef}
        data-hero-media
        className="hero-media"
        style={{ clipPath: `url(#${clipId})` }}
      >
        {HERO_SLIDES.map((item, slideIndex) => (
          <div
            key={item.id}
            data-slide={slideIndex}
            className="hero-slide"
            style={{ opacity: slideIndex === index ? 1 : 0, zIndex: slideIndex === index ? 2 : 1 }}
            aria-hidden={slideIndex !== index}
          >
            <div data-hero-parallax className="hero-slide-inner">
              <ProjectImage
                src={item.src}
                alt={item.alt}
                priority={slideIndex === 0}
                sizes="(max-width: 980px) 100vw, 64vw"
                objectPosition={item.objectPosition}
              />
            </div>
          </div>
        ))}
        <div className="pointer-events-none absolute inset-0 z-[3] bg-gradient-to-t from-black/40 via-black/5 to-transparent" />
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
      </div>
    </section>
  );
}
