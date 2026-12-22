"use client";

import { Ear, Hammer, Layers } from "lucide-react";
import { MotionCard } from "@/components/MotionCard";

const STEPS = [
  {
    number: "01",
    title: "Ascolto",
    body: "Capire esigenze, spazi e obiettivi.",
    icon: Ear,
  },
  {
    number: "02",
    title: "Pianificazione",
    body: "Definire interventi, materiali e tempi.",
    icon: Layers,
  },
  {
    number: "03",
    title: "Realizzazione",
    body: "Seguire il lavoro fino alla consegna.",
    icon: Hammer,
  },
] as const;

export function MethodSection() {
  return (
    <MotionCard id="metodo" className="px-6 py-7 md:px-9 md:py-8">
      <div className="grid items-center gap-8 lg:grid-cols-[0.85fr_1.4fr]">
        <div>
          <p className="kicker mb-4">Il nostro metodo</p>
          <h2 className="display text-[clamp(2.1rem,4vw,3.3rem)]">
            Un percorso
            <br />
            chiaro<span className="yellow-dot">.</span>
          </h2>
        </div>
        <div className="grid md:grid-cols-3">
          {STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <div key={step.number} className="method-col px-0 py-4 md:px-6 md:py-1">
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[rgba(23,23,23,0.05)]">
                  <Icon className="h-4 w-4" />
                </div>
                <h3 className="text-[1.05rem] font-extrabold tracking-[-0.03em]">
                  {step.number} {step.title}
                </h3>
                <p className="mt-2 max-w-[22ch] text-[0.92rem] leading-relaxed text-[var(--muted)]">{step.body}</p>
              </div>
            );
          })}
        </div>
      </div>
    </MotionCard>
  );
}
