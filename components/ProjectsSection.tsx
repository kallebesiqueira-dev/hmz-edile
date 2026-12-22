"use client";

import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { MaskLine } from "@/components/MaskLine";
import { MotionCard } from "@/components/MotionCard";
import { ProjectImage } from "@/components/ProjectImage";
import { FEATURED_PROJECT, PROJECTS } from "@/data/projects";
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
        gsap.set(media, { clipPath: "inset(0% 0% 0% 0% round 28px)" });
        return;
      }

      gsap.fromTo(
        media,
        { clipPath: "inset(12% 16% 12% 16% round 28px)" },
        {
          clipPath: "inset(0% 0% 0% 0% round 28px)",
          duration: 1.1,
          ease: "power3.out",
          scrollTrigger: { trigger: media, start: "top 82%", once: true },
        },
      );

      gsap.fromTo(
        image,
        { yPercent: -2, scale: 1 },
        {
          yPercent: 2,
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
    <MotionCard id="lavori" className="overflow-hidden p-4 md:p-5">
      <div className="grid items-center gap-8 lg:grid-cols-[1.35fr_0.75fr]">
        <div ref={mediaRef} className="photo-frame relative aspect-[16/9] w-full">
          <div ref={imageRef} className="photo-frame-inner">
            <ProjectImage
              src={FEATURED_PROJECT.src}
              alt={FEATURED_PROJECT.alt}
              sizes="(max-width: 980px) 100vw, 68vw"
              objectPosition="center 55%"
            />
          </div>
        </div>
        <div className="px-3 pb-5 lg:px-8 lg:pb-3">
          <p className="kicker mb-5">Cantieri</p>
          <h2 className="display text-[clamp(2.3rem,4.2vw,3.7rem)]">
            <MaskLine>Il lavoro.</MaskLine>
            <MaskLine>Passo dopo</MaskLine>
            <MaskLine>
              passo<span className="yellow-dot">.</span>
            </MaskLine>
          </h2>
          <p className="mt-5 max-w-[32ch] text-[0.98rem] leading-relaxed text-[var(--muted)]">
            Ogni cantiere è seguito con ordine: struttura, cartongesso e finitura. Le fotografie mostrano lavori reali di
            HMZ.
          </p>
          <button
            type="button"
            onClick={onOpenGallery}
            className="mt-7 inline-flex items-center gap-2 border-b border-ink pb-1 text-[0.95rem] font-semibold"
          >
            Vedi i progetti
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>
      </div>
      <div className="mt-5 grid grid-cols-3 gap-2 px-1 pb-1 sm:grid-cols-5 lg:grid-cols-9">
        {PROJECTS.map((project) => (
          <button
            key={project.id}
            type="button"
            onClick={onOpenGallery}
            className="photo-frame relative aspect-[16/10] overflow-hidden"
            aria-label={`Apri ${project.title}`}
          >
            <ProjectImage src={project.src} alt={project.alt} sizes="180px" objectPosition="center" />
          </button>
        ))}
      </div>
    </MotionCard>
  );
}
