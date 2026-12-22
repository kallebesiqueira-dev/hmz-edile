"use client";

import { useLanguage } from "@/components/language-provider";

export function Marquee() {
  const { copy } = useLanguage();
  const sequence = [...copy.marquee, ...copy.marquee];

  return (
    <section className="marquee float-card" aria-hidden="true">
      <div className="marquee-track" data-marquee>
        {sequence.map((item, index) => (
          <span key={`${item}-${index}`}>{item}</span>
        ))}
      </div>
    </section>
  );
}
