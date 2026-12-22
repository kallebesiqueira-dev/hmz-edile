"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ModalShell } from "@/components/ModalShell";
import { ProjectImage } from "@/components/ProjectImage";
import { PROJECTS } from "@/data/projects";

type Props = {
  open: boolean;
  onClose: () => void;
};

export function ProjectsLightbox({ open, onClose }: Props) {
  const [index, setIndex] = useState(0);
  const project = PROJECTS[index];

  const prev = () => setIndex((value) => (value === 0 ? PROJECTS.length - 1 : value - 1));
  const next = () => setIndex((value) => (value === PROJECTS.length - 1 ? 0 : value + 1));

  return (
    <ModalShell open={open} title="Cantieri e progetti" onClose={onClose} wide>
      <div className="relative h-[min(68vh,640px)] overflow-hidden rounded-[22px] bg-[#ece7de]">
        <ProjectImage src={project.src} alt={project.alt} sizes="90vw" />
      </div>
      <div className="mt-4 flex items-center justify-between gap-4">
        <div>
          <p className="text-[1.05rem] font-extrabold tracking-[-0.03em]">{project.title}</p>
          <p className="text-[0.88rem] text-[var(--muted)]">{project.caption}</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={prev}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--hairline)]"
            aria-label="Progetto precedente"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={next}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--hairline)]"
            aria-label="Progetto successivo"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
      <div className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-5 md:grid-cols-9">
        {PROJECTS.map((item, itemIndex) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setIndex(itemIndex)}
            className={`relative aspect-square overflow-hidden rounded-xl ${
              itemIndex === index ? "ring-2 ring-[var(--yellow)]" : "opacity-80"
            }`}
            aria-label={item.title}
          >
            <ProjectImage src={item.src} alt="" sizes="80px" />
          </button>
        ))}
      </div>
    </ModalShell>
  );
}
