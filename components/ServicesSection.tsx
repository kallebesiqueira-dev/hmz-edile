"use client";

import { useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { MotionCard } from "@/components/MotionCard";
import { ProjectImage } from "@/components/ProjectImage";
import { DEFAULT_SERVICE_IMAGE, SERVICES } from "@/data/services";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";

export function ServicesSection() {
  const previewRef = useRef<HTMLDivElement>(null);
  const [activeId, setActiveId] = useState<string | null>(null);
  const active = SERVICES.find((item) => item.id === activeId) ?? null;
  const preview = active
    ? { src: active.image, alt: active.alt }
    : { src: DEFAULT_SERVICE_IMAGE.src, alt: DEFAULT_SERVICE_IMAGE.alt };

  useGSAP(
    () => {
      const node = previewRef.current;
      if (!node || prefersReducedMotion()) return;
      gsap.fromTo(node, { scale: 1.04, autoAlpha: 0.7 }, { scale: 1, autoAlpha: 1, duration: 0.45, ease: "power2.out" });
    },
    { dependencies: [preview.src] },
  );

  return (
    <MotionCard id="servizi" className="px-6 py-7 md:px-9 md:py-8">
      <div className="grid items-center gap-8 lg:grid-cols-[0.9fr_1.25fr_0.72fr]">
        <div>
          <p className="kicker mb-4">Servizi</p>
          <h2 className="display text-[clamp(2.1rem,4vw,3.35rem)]">
            Dove
            <br />
            possiamo
            <br />
            intervenire<span className="yellow-dot">.</span>
          </h2>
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
              <span className="service-title">{service.title}</span>
              <ArrowUpRight className="service-arrow h-4 w-4" />
            </button>
          ))}
        </div>
        <div className="relative mx-auto aspect-square w-full max-w-[240px] overflow-hidden rounded-[28px] lg:max-w-none">
          <div ref={previewRef} className="absolute inset-0">
            <ProjectImage src={preview.src} alt={preview.alt} sizes="(max-width: 980px) 240px, 240px" />
          </div>
        </div>
      </div>
    </MotionCard>
  );
}
