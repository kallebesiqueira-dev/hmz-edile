"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { MaskLine } from "@/components/MaskLine";
import { ProjectImage } from "@/components/ProjectImage";
import { HERO_SLIDES } from "@/data/projects";
import { gsap, prefersReducedMotion, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { HERO_CLIP_FALLBACK, heroTrapezoidPath, roundedRectPath } from "@/lib/heroClip";

type Props = {
  onWorks: () => void;
};

const FRAME_COUNT = HERO_SLIDES.length;

function frameOpacity(progress: number, index: number) {
  const t = progress * (FRAME_COUNT - 1);
  const dist = Math.abs(t - index);
  if (dist >= 1) return 0;
  return 1 - dist;
}

function dominantFrame(progress: number) {
  return Math.round(progress * (FRAME_COUNT - 1));
}

export function HeroSection({ onWorks }: Props) {
  const rootRef = useRef<HTMLElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);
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
      const slides = root.querySelectorAll<HTMLElement>("[data-slide]");
      const bars = root.querySelectorAll<HTMLElement>("[data-hero-bar]");

      const applyProgress = (progress: number) => {
        slides.forEach((node, slideIndex) => {
          gsap.set(node, { autoAlpha: frameOpacity(progress, slideIndex) });
        });
        bars.forEach((bar, barIndex) => {
          const fill = Math.min(1, Math.max(0, progress * FRAME_COUNT - barIndex));
          gsap.set(bar, { scaleX: fill });
        });
        const next = dominantFrame(progress);
        setIndex((current) => (current === next ? current : next));
      };

      if (prefersReducedMotion()) {
        gsap.set(root.querySelectorAll("[data-hero-anim], [data-mask-inner]"), { autoAlpha: 1, y: 0, yPercent: 0 });
        applyProgress(0);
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

      applyProgress(0);
      const mobile = window.matchMedia("(max-width: 980px)").matches;
      const trigger = ScrollTrigger.create({
        trigger: root,
        start: mobile ? "top 76px" : "top 86px",
        end: mobile ? "+=100%" : "+=135%",
        pin: true,
        pinSpacing: true,
        scrub: 0.55,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => applyProgress(self.progress),
      });
      triggerRef.current = trigger;

      return () => {
        trigger.kill();
        triggerRef.current = null;
      };
    },
    { scope: rootRef },
  );

  const goTo = (next: number) => {
    const trigger = triggerRef.current;
    if (!trigger || prefersReducedMotion()) {
      const root = rootRef.current;
      const slides = root?.querySelectorAll<HTMLElement>("[data-slide]");
      slides?.forEach((node, slideIndex) => {
        gsap.set(node, { autoAlpha: slideIndex === next ? 1 : 0 });
      });
      setIndex(next);
      return;
    }
    const progress = next / (FRAME_COUNT - 1);
    const y = trigger.start + (trigger.end - trigger.start) * progress;
    window.scrollTo({ top: y, behavior: "smooth" });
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
        <div className="hero-cta">
          <a data-hero-anim data-hero-cta href="#lavori" className="pill-btn" onClick={onWorks}>
            Scopri i nostri lavori
            <ArrowUpRight />
          </a>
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
        {HERO_SLIDES.map((item, slideIndex) => (
          <div
            key={item.id}
            data-slide={slideIndex}
            className="hero-slide"
            style={{ zIndex: FRAME_COUNT - slideIndex }}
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
          <div className="mt-3 flex justify-end gap-3" role="tablist" aria-label="Fasi del cantiere">
            {HERO_SLIDES.map((item, slideIndex) => {
              const active = slideIndex === index;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={`Vai alla fase ${item.id}`}
                  className="min-w-7 text-[0.72rem] font-semibold tracking-[0.08em] text-white"
                  onClick={() => goTo(slideIndex)}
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
