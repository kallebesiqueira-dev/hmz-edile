"use client";

import { useMemo, useRef, useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Bathtub01Icon,
  BrickWallIcon,
  Home01Icon,
  PaintBrush01Icon,
} from "@hugeicons/core-free-icons";
import { ArrowLeft, ArrowRight } from "lucide-react";
import CardSwap, { type CardSwapHandle, type CardSwapItem } from "@/components/CardSwap";
import { MaskLine } from "@/components/MaskLine";
import { MotionCard } from "@/components/MotionCard";
import { useLocale } from "@/lib/i18n";

const SERVICE_MEDIA = [
  {
    image: "/images/hmz/hmz-project-interior-03.webp",
    icon: Home01Icon,
  },
  {
    image: "/images/hmz/hmz-bagno-01.webp",
    icon: Bathtub01Icon,
  },
  {
    image: "/images/hmz/hmz-cartongesso-01.webp",
    icon: BrickWallIcon,
  },
  {
    image: "/images/hmz/hmz-finiture-01.webp",
    icon: PaintBrush01Icon,
  },
] as const;

export function ServicesSection() {
  const { copy, locale } = useLocale();
  const cardSwapRef = useRef<CardSwapHandle>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const services = copy.services.items;
  const active = services[activeIndex] ?? services[0];

  const serviceItems = useMemo<CardSwapItem[]>(
    () =>
      services.map((service, index) => {
        const media = SERVICE_MEDIA[index] ?? SERVICE_MEDIA[0];
        return {
          title: `${service.number} · ${service.title}`,
          image: media.image,
          alt: service.title,
          icon: <HugeiconsIcon icon={media.icon} size={14} strokeWidth={1.8} />,
        };
      }),
    [services],
  );

  const jumpTo = (index: number) => {
    if (index === activeIndex) return;
    const slot = document.querySelector(`#servizi [data-swap-index="${index}"]`);
    if (slot instanceof HTMLElement) slot.click();
  };

  return (
    <MotionCard id="servizi" hover={false} className="scroll-mt-28 px-6 pb-10 pt-14 md:px-12 md:pb-14 md:pt-20">
      <div className="services-editorial">
        <div className="services-heading">
          <p className="kicker mb-5">{copy.services.kicker}</p>
          <h2 className="display text-[clamp(2.2rem,4.4vw,3.6rem)]">
            <MaskLine>{copy.services.line1}</MaskLine>
            <MaskLine>
              {copy.services.line2}
              <span className="yellow-dot">.</span>
            </MaskLine>
          </h2>
        </div>

        <div className="services-swap">
          <div className="services-swap-stage">
            <CardSwap
              key={locale}
              ref={cardSwapRef}
              items={serviceItems}
              delay={4000}
              cardDistance={80}
              verticalDistance={80}
              depth={100}
              speed={1.9}
              bounce={0.75}
              hoverSpread={0}
              dim={1}
              autoplay={false}
              theme="light"
              onChange={setActiveIndex}
            />
          </div>

          <div className="services-readout">
            <p className="services-readout-number">{active.number}</p>
            <span className="services-readout-accent" aria-hidden="true" />
            <h3 className="services-readout-title">{active.title}</h3>
            <p className="services-readout-summary">{active.summary}</p>

            <div className="services-readout-controls">
              <button
                type="button"
                className="services-step"
                aria-label={copy.services.previous}
                onClick={() => cardSwapRef.current?.prev()}
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <div className="services-index" role="tablist" aria-label={copy.services.kicker}>
                {services.map((service, index) => (
                  <button
                    key={service.id}
                    type="button"
                    role="tab"
                    aria-selected={index === activeIndex}
                    className={`services-index-btn ${index === activeIndex ? "is-active" : ""}`}
                    onClick={() => jumpTo(index)}
                  >
                    {service.number}
                  </button>
                ))}
              </div>
              <button
                type="button"
                className="services-step"
                aria-label={copy.services.next}
                onClick={() => cardSwapRef.current?.next()}
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </MotionCard>
  );
}
