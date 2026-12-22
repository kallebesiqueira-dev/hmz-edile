"use client";

import { Ear, Hammer, Layers } from "lucide-react";
import { MaskLine } from "@/components/MaskLine";
import { MotionCard } from "@/components/MotionCard";

const STEPS = [
  {
    number: "01",
    title: "Ascolto",
    body: "In sopralluogo a Milano e provincia capiamo esigenze, spazi e obiettivi.",
    icon: Ear,
  },
  {
    number: "02",
    title: "Pianificazione",
    body: "Definiamo interventi, materiali e tempi, con un preventivo chiaro dopo il sopralluogo.",
    icon: Layers,
  },
  {
    number: "03",
    title: "Realizzazione",
    body: "Seguiamo il lavoro fino alla consegna, con un solo riferimento: Abdelaziz Mohamed.",
    icon: Hammer,
  },
] as const;

export function MethodSection() {
  return (
    <MotionCard id="metodo" className="px-6 py-9 md:px-12 md:py-12">
      <div className="grid items-center gap-10 lg:grid-cols-[0.8fr_1.4fr]">
        <div>
          <p className="kicker mb-5">Il nostro metodo</p>
          <h2 className="display text-[clamp(2.3rem,4.2vw,3.6rem)]">
            <MaskLine>Un percorso</MaskLine>
            <MaskLine>
              chiaro<span className="yellow-dot">.</span>
            </MaskLine>
          </h2>
        </div>
        <div className="grid md:grid-cols-3">
          {STEPS.map((step) => {
            const Icon = step.icon;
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
