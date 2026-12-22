"use client";

import { useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { MaskLine } from "@/components/MaskLine";
import { MotionCard } from "@/components/MotionCard";
import { ProjectImage } from "@/components/ProjectImage";
import { DEFAULT_SERVICE_IMAGE, SERVICES } from "@/data/services";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";

export function ServicesSection() {
  const previewRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const [activeId, setActiveId] = useState<string | null>(null);
  const active = SERVICES.find((item) => item.id === activeId) ?? null;
  const preview = active
    ? { src: active.image, alt: active.alt }
    : { src: DEFAULT_SERVICE_IMAGE.src, alt: DEFAULT_SERVICE_IMAGE.alt };

  useGSAP(
    () => {
      const node = previewRef.current;
      if (!node || prefersReducedMotion()) return;
      gsap.fromTo(node, { scale: 1.02, autoAlpha: 0.7 }, { scale: 1, autoAlpha: 1, duration: 0.45, ease: "power3.out" });
    },
    { dependencies: [preview.src] },
  );

  useGSAP(
    () => {
      const frame = frameRef.current;
      const inner = frame?.querySelector("[data-service-parallax]");
      if (!frame || !inner || prefersReducedMotion()) return;
      gsap.fromTo(
        frame,
        { clipPath: "inset(10% 10% 10% 10% round 28px)" },
        {
          clipPath: "inset(0% 0% 0% 0% round 28px)",
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: frame, start: "top 84%", once: true },
        },
      );
      gsap.fromTo(
        inner,
        { yPercent: -2, scale: 1 },
        {
          yPercent: 2,
          scale: 1.02,
          ease: "none",
          scrollTrigger: { trigger: frame, start: "top bottom", end: "bottom top", scrub: true },
        },
      );
    },
    { scope: frameRef },
  );

  return (
    <MotionCard id="servizi" className="px-6 py-9 md:px-12 md:py-12">
      <div className="grid items-center gap-10 lg:grid-cols-[0.82fr_1.15fr_0.95fr]">
        <div>
          <p className="kicker mb-5">Servizi</p>
          <h2 className="display text-[clamp(2.3rem,4.2vw,3.7rem)]">
            <MaskLine>Dove</MaskLine>
            <MaskLine>possiamo</MaskLine>
            <MaskLine>
              intervenire<span className="yellow-dot">.</span>
            </MaskLine>
          </h2>
          <p className="mt-5 max-w-[28ch] text-[0.95rem] leading-relaxed text-[var(--muted)]">
            Lavori residenziali seguiti da vicino, dal sopralluogo alla consegna.
          </p>
        </div>
        <div onMouseLeave={() => setActiveId(null)}>
          {SERVICES.map((service) => (
            <button
              key={service.id}
              type="button"
              className={`service-row ${activeId === service.id ? "is-active" : ""}`}
              onMouseEnter={() => setActiveId(service.id)}
              onFocus={() => setActiveId(service.id)}
              onClick={() => setActiveId(service.id)}
            >
              <span className="text-[0.78rem] font-semibold tracking-[0.08em] text-ink/45">{service.number}</span>
              <span>
                <span className="service-title">{service.title}</span>
                <span className="service-summary">{service.summary}</span>
              </span>
              <ArrowUpRight className="service-arrow h-4 w-4" />
            </button>
          ))}
        </div>
        <div
          ref={frameRef}
          className="photo-frame relative mx-auto aspect-square w-full max-w-[280px] lg:max-w-none"
        >
          <div ref={previewRef} data-service-parallax className="photo-frame-inner">
            <ProjectImage
              src={preview.src}
              alt={preview.alt}
              sizes="(max-width: 980px) 280px, 320px"
              objectPosition="center"
            />
          </div>
        </div>
      </div>
    </MotionCard>
  );
}
