"use client";

import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { MotionCard } from "@/components/MotionCard";
import { ProjectImage } from "@/components/ProjectImage";
import { FEATURED_PROJECT } from "@/data/projects";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";

type Props = {
  onOpenGallery: () => void;
};

export function ProjectsSection({ onOpenGallery }: Props) {
  const mediaRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const media = mediaRef.current;
      const image = imageRef.current;
      if (!media || !image) return;
      if (prefersReducedMotion()) {
        gsap.set(media, { clipPath: "inset(0% 0% 0% 0% round 24px)" });
        return;
      }

      gsap.fromTo(
        media,
        { clipPath: "inset(12% 18% 12% 18% round 24px)" },
        {
          clipPath: "inset(0% 0% 0% 0% round 24px)",
          duration: 1.05,
          ease: "power3.out",
          scrollTrigger: { trigger: media, start: "top 82%", once: true },
        },
      );

      gsap.fromTo(
        image,
        { yPercent: -6, scale: 1.08 },
        {
          yPercent: 6,
          scale: 1.02,
          ease: "none",
          scrollTrigger: {
            trigger: media,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        },
      );
    },
    { scope: mediaRef },
  );

  return (
    <MotionCard id="lavori" className="overflow-hidden p-3 md:p-4">
      <div className="grid items-center gap-6 lg:grid-cols-[1.25fr_0.85fr]">
        <div ref={mediaRef} className="relative h-[240px] overflow-hidden rounded-[24px] md:h-[280px]">
          <div ref={imageRef} className="absolute inset-[-8%]">
            <ProjectImage src={FEATURED_PROJECT.src} alt={FEATURED_PROJECT.alt} sizes="(max-width: 980px) 100vw, 60vw" />
          </div>
        </div>
        <div className="px-3 pb-4 lg:px-6 lg:pb-2">
          <p className="kicker mb-4">Cantieri</p>
          <h2 className="display text-[clamp(2.1rem,4vw,3.4rem)]">
            Il lavoro.
            <br />
            Passo dopo
            <br />
            passo<span className="yellow-dot">.</span>
          </h2>
          <button
            type="button"
            onClick={onOpenGallery}
            className="mt-6 inline-flex items-center gap-2 border-b border-ink pb-1 text-[0.95rem] font-semibold"
          >
            Vedi i progetti
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </MotionCard>
  );
}
