"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { MaskLine } from "@/components/MaskLine";
import { ProjectImage } from "@/components/ProjectImage";
import { HERO_SLIDES } from "@/data/projects";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";
import { HERO_CLIP_FALLBACK, heroTrapezoidPath } from "@/lib/heroClip";
import { useLocale } from "@/lib/i18n";

type Props = {
  onWorks: () => void;
};

const FRAME_COUNT = HERO_SLIDES.length;
const HOLD_MS = 4200;
const FADE_S = 1.15;

export function HeroSection({ onWorks }: Props) {
  const { copy } = useLocale();
  const rootRef = useRef<HTMLElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const clipId = "hmz-hero-clip";
  const [index, setIndex] = useState(0);
  const [clipPath, setClipPath] = useState(HERO_CLIP_FALLBACK);
  const indexRef = useRef(0);
  const slide = HERO_SLIDES[index];
  const slideCopy = copy.hero.slides[index] ?? copy.hero.slides[0];

  useEffect(() => {
    const media = mediaRef.current;
    if (!media) return;

    const updateClip = () => {
      const width = media.offsetWidth;
      const height = media.offsetHeight;
      if (width < 2 || height < 2) return;
      const mobile = window.matchMedia("(max-width: 980px)").matches;
      setClipPath(heroTrapezoidPath(width, height, mobile ? 22 : 32));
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

  const showFrame = (next: number, animate: boolean) => {
    const root = rootRef.current;
    if (!root) return;
    const slides = root.querySelectorAll<HTMLElement>("[data-slide]");
    const bars = root.querySelectorAll<HTMLElement>("[data-hero-bar]");
    slides.forEach((node, slideIndex) => {
      const active = slideIndex === next;
      if (!animate || prefersReducedMotion()) {
        gsap.set(node, { autoAlpha: active ? 1 : 0 });
        return;
      }
      gsap.to(node, { autoAlpha: active ? 1 : 0, duration: FADE_S, ease: "power2.inOut", overwrite: true });
    });
    bars.forEach((bar, barIndex) => {
      gsap.killTweensOf(bar);
      if (barIndex < next) gsap.set(bar, { scaleX: 1 });
      else if (barIndex > next) gsap.set(bar, { scaleX: 0 });
      else if (!animate || prefersReducedMotion()) gsap.set(bar, { scaleX: 1 });
      else gsap.fromTo(bar, { scaleX: 0 }, { scaleX: 1, duration: HOLD_MS / 1000, ease: "none" });
    });
    indexRef.current = next;
    setIndex(next);
  };

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;
      const media = root.querySelector("[data-hero-media]");

      showFrame(0, false);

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
        .fromTo(
          root.querySelectorAll("[data-hero-cta]"),
          { y: 12, autoAlpha: 0, scale: 0.96 },
          { y: 0, autoAlpha: 1, scale: 1, duration: 0.5, ease: "back.out(1.6)" },
          0.9,
        )
        .fromTo(root.querySelector("[data-hero-meta]"), { y: 10, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.4 }, 1.08);
    },
    { scope: rootRef },
  );

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const timer = window.setInterval(() => {
      showFrame((indexRef.current + 1) % FRAME_COUNT, true);
    }, HOLD_MS);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section ref={rootRef} id="top" className="hero-card float-card" aria-label={copy.hero.label}>
      <div className="hero-copy">
        <p className="kicker mb-5">
          <MaskLine>{copy.hero.eyebrow}</MaskLine>
        </p>
        <div className="hero-headline">
          <h1 className="hero-title display text-[clamp(2.5rem,4.8vw,4.35rem)]">
            <MaskLine>
              <span className="hero-cutout">{copy.hero.line1}</span>
            </MaskLine>
            <MaskLine>
              <span className="hero-cutout">{copy.hero.line2}</span>
            </MaskLine>
            <MaskLine>
              <span className="hero-cutout">
                {copy.hero.line3}
                <span className="yellow-dot">.</span>
              </span>
            </MaskLine>
          </h1>
          <div className="hero-cta">
            <a data-hero-anim data-hero-cta href="#lavori" className="pill-btn" onClick={onWorks}>
              {copy.hero.cta}
              <ArrowUpRight />
            </a>
          </div>
        </div>
      </div>

      <svg className="absolute h-0 w-0" aria-hidden="true" focusable="false">
        <defs>
          <clipPath id={clipId} clipPathUnits="userSpaceOnUse">
            <path d={clipPath} />
          </clipPath>
        </defs>
      </svg>

      <div ref={mediaRef} data-hero-media className="hero-media" style={{ clipPath: `url(#${clipId})` }}>
        {HERO_SLIDES.map((item, slideIndex) => {
          const localized = copy.hero.slides[slideIndex] ?? copy.hero.slides[0];
          return (
            <div
              key={item.id}
              data-slide={slideIndex}
              className="hero-slide"
              style={{ zIndex: FRAME_COUNT - slideIndex, opacity: slideIndex === 0 ? 1 : 0 }}
              aria-hidden={slideIndex !== index}
            >
              <div className="hero-slide-inner">
                <ProjectImage
                  src={item.src}
                  alt={localized.alt}
                  priority={slideIndex === 0}
                  sizes="(max-width: 980px) 78vw, 64vw"
                  objectPosition={item.objectPosition}
                />
              </div>
            </div>
          );
        })}
        <div className="pointer-events-none absolute inset-0 z-[3] bg-gradient-to-t from-black/40 via-black/5 to-transparent" />
        <div data-hero-meta className="hero-overlay">
          <p className="text-[0.68rem] font-semibold uppercase tracking-[0.16em]">
            {copy.hero.site} / {slide.cantiere}
          </p>
          <p className="mt-1 text-[0.78rem] text-white/90">{slideCopy.caption}</p>
          <div className="mt-3 flex justify-end gap-3" role="tablist" aria-label={copy.hero.phases}>
            {HERO_SLIDES.map((item, slideIndex) => {
              const active = slideIndex === index;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={`${copy.hero.goToPhase} ${item.id}`}
                  className="min-w-7 text-[0.72rem] font-semibold tracking-[0.08em] text-white"
                  onClick={() => showFrame(slideIndex, true)}
                >
                  {item.id}
                  <span className="hero-progress">
                    <span data-hero-bar className="hero-progress-fill" />
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
