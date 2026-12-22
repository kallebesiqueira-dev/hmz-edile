"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import FlexCarousel from "@/components/FlexCarousel";
import { MaskLine } from "@/components/MaskLine";
import { MotionCard } from "@/components/MotionCard";
import { CAROUSEL_ITEMS } from "@/data/projects";

type Props = {
  onOpenGallery: () => void;
};

export function ProjectsSection({ onOpenGallery }: Props) {
  const [cardHeight, setCardHeight] = useState<number | null>(null);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 980px)");
    const sync = () => setCardHeight(media.matches ? 0.34 : 0.46);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  return (
    <MotionCard id="lavori" hover={false} className="cantieri-card overflow-visible py-6 md:py-8">
      <div className="flex flex-col gap-5 px-4 md:flex-row md:items-end md:justify-between md:px-8">
        <div className="max-w-[40rem]">
          <p className="kicker mb-4">Cantieri</p>
          <h2 className="display text-[clamp(2.2rem,4vw,3.5rem)]">
            <MaskLine>Il lavoro.</MaskLine>
            <MaskLine>
              Passo dopo passo<span className="yellow-dot">.</span>
            </MaskLine>
          </h2>
          <p className="mt-4 max-w-[46ch] text-[0.98rem] leading-relaxed text-[var(--muted)]">
            Ogni cantiere è seguito con ordine: struttura, cartongesso e finitura. Le fotografie mostrano lavori reali di
            HMZ.
          </p>
        </div>
        <button
          type="button"
          onClick={onOpenGallery}
          className="inline-flex items-center gap-2 self-start border-b border-ink pb-1 text-[0.95rem] font-semibold md:self-auto"
        >
          Vedi i progetti
          <ArrowUpRight className="h-4 w-4" />
        </button>
      </div>

      <div className="cantieri-stage mt-6">
        {cardHeight !== null ? (
          <FlexCarousel
            items={[...CAROUSEL_ITEMS]}
            preset="liquid"
            intro="rise"
            cardHeight={cardHeight}
            gap={22}
            squeeze={0.2}
            focusOnClick
            captions
            radius={23}
            lensWidth={0.89}
            tilt={-25}
            reach={0.31}
            liquid={0.52}
          />
        ) : null}
      </div>
    </MotionCard>
  );
}
