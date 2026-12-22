"use client";

import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { MaskLine } from "@/components/MaskLine";
import { MotionCard } from "@/components/MotionCard";
import { ProjectImage } from "@/components/ProjectImage";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";

type Props = {
  onOpenGallery: () => void;
};

const FEATURE = {
  index: "01",
  src: "/images/hmz/hmz-project-wall-01.webp",
  alt: "Parete in cartongesso con luce di finestra e ombre geometriche",
  title: "Pareti e luce",
  place: "Milano e provincia",
  tags: ["Cartongesso", "Luce di cantiere"],
  caption: "Parete posata, superficie pronta alla finitura.",
} as const;

const PAIR = [
  {
    index: "02",
    src: "/images/hmz/hmz-project-ceiling-02.webp",
    alt: "Posa di controsoffitto con struttura metallica e isolamento",
    title: "Controsoffitto",
    place: "Milano e provincia",
    tags: ["Struttura", "Isolamento"],
    caption: "Struttura metallica e isolamento in avanzamento.",
  },
  {
    index: "03",
    src: "/images/hmz/hmz-project-interior-03.webp",
    alt: "Interni in ristrutturazione, corridoio con pareti in cartongesso",
    title: "Interni",
    place: "Milano e provincia",
    tags: ["Ristrutturazione", "Finitura"],
    caption: "Ambienti ridistribuiti, pronti alla finitura.",
  },
] as const;

export function ProjectsShowcase({ onOpenGallery }: Props) {
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;
      const frames = gsap.utils.toArray<HTMLElement>(root.querySelectorAll("[data-project-frame]"));
      const images = gsap.utils.toArray<HTMLElement>(root.querySelectorAll("[data-project-parallax]"));

      if (prefersReducedMotion()) {
        gsap.set(frames, { clipPath: "inset(0% 0% 0% 0%)" });
        gsap.set(images, { yPercent: 0, scale: 1 });
        return;
      }

      frames.forEach((frame) => {
        gsap.fromTo(
          frame,
          { clipPath: "inset(14% 10% 14% 10%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.15,
            ease: "power3.out",
            scrollTrigger: { trigger: frame, start: "top 84%", once: true },
          },
        );
      });

      images.forEach((image) => {
        gsap.fromTo(
          image,
          { yPercent: -7, scale: 1.08 },
          {
            yPercent: 7,
            scale: 1.02,
            ease: "none",
            scrollTrigger: {
              trigger: image.parentElement,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        );
      });
    },
    { scope: rootRef },
  );

  return (
    <MotionCard id="progetti" hover={false} className="overflow-hidden px-5 py-10 md:px-10 md:py-14">
      <div ref={rootRef} className="projects-showcase">
        <header className="projects-showcase-head">
          <div>
            <p className="kicker">Milano · Selezione cantieri</p>
            <h2 className="display projects-showcase-title">
              <MaskLine>Lavori</MaskLine>
              <MaskLine>
                finiti<span className="yellow-dot">.</span>
              </MaskLine>
            </h2>
          </div>
          <div className="projects-showcase-meta">
            <span>03</span>
            <span>Selezione</span>
          </div>
        </header>

        <div className="projects-showcase-rule" aria-hidden="true" />

        <button type="button" className="project-feature" onClick={onOpenGallery}>
          <div data-project-frame className="project-feature-frame">
            <div data-project-parallax className="project-feature-media">
              <ProjectImage src={FEATURE.src} alt={FEATURE.alt} sizes="(max-width: 980px) 100vw, 78vw" />
            </div>
          </div>
          <div className="project-feature-caption">
            <span className="project-index">{FEATURE.index}</span>
            <div>
              <p className="project-place">{FEATURE.place}</p>
              <h3 className="project-name">{FEATURE.title}</h3>
              <p className="project-caption">{FEATURE.caption}</p>
              <div className="project-tags">
                {FEATURE.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </div>
            <span className="project-open" aria-hidden="true">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </div>
        </button>

        <div className="project-pair">
          {PAIR.map((project) => (
            <button key={project.index} type="button" className="project-pair-item" onClick={onOpenGallery}>
              <div data-project-frame className="project-pair-frame">
                <div data-project-parallax className="project-pair-media">
                  <ProjectImage src={project.src} alt={project.alt} sizes="(max-width: 980px) 100vw, 46vw" />
                </div>
              </div>
              <div className="project-pair-caption">
                <span className="project-index">{project.index}</span>
                <div>
                  <p className="project-place">{project.place}</p>
                  <h3 className="project-name">{project.title}</h3>
                  <p className="project-caption">{project.caption}</p>
                  <div className="project-tags">
                    {project.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </div>
                <span className="project-open" aria-hidden="true">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </MotionCard>
  );
}
