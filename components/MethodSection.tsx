"use client";

import { Ear, Hammer, Layers } from "lucide-react";
import { MaskLine } from "@/components/MaskLine";
import { MotionCard } from "@/components/MotionCard";
import { useLocale } from "@/lib/i18n";

const ICONS = [Ear, Layers, Hammer] as const;

export function MethodSection() {
  const { copy } = useLocale();

  return (
    <MotionCard id="metodo" className="px-6 py-9 md:px-12 md:py-12">
      <div className="grid items-center gap-10 lg:grid-cols-[0.8fr_1.4fr]">
        <div>
          <p className="kicker mb-5">{copy.method.kicker}</p>
          <h2 className="display text-[clamp(2.3rem,4.2vw,3.6rem)]">
            <MaskLine>{copy.method.line1}</MaskLine>
            <MaskLine>
              {copy.method.line2}
              <span className="yellow-dot">.</span>
            </MaskLine>
          </h2>
        </div>
        <div className="grid md:grid-cols-3">
          {copy.method.steps.map((step, index) => {
            const Icon = ICONS[index] ?? Ear;
            return (
              <div key={step.number} className="method-col px-0 py-5 md:px-7 md:py-1">
                <div className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[rgba(23,23,23,0.05)]">
                  <Icon className="h-4 w-4" />
                </div>
                <h3 className="text-[1.08rem] font-extrabold tracking-[-0.03em]">
                  {step.number} {step.title}
                </h3>
                <p className="mt-3 max-w-[26ch] text-[0.94rem] leading-relaxed text-[var(--muted)]">{step.body}</p>
              </div>
            );
          })}
        </div>
      </div>
    </MotionCard>
  );
}
