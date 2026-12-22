"use client";

import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";
import { useLocale } from "@/lib/i18n";

type Props = {
  onQuote: () => void;
};

export function ContactSection({ onQuote }: Props) {
  const { copy } = useLocale();
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const node = ref.current;
      if (!node) return;
      if (prefersReducedMotion()) {
        gsap.set(node.querySelectorAll("[data-cta-anim]"), { autoAlpha: 1, y: 0, scaleX: 1 });
        return;
      }

      const tl = gsap.timeline({
        scrollTrigger: { trigger: node, start: "top 84%", once: true },
      });
      tl.fromTo(node, { y: 35, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.85, ease: "power3.out" })
        .fromTo(node.querySelector("[data-cta-title]"), { y: 18, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.5 }, 0.12)
        .fromTo(node.querySelector("[data-cta-line]"), { scaleX: 0 }, { scaleX: 1, duration: 0.55, ease: "power2.out" }, 0.28)
        .fromTo(node.querySelector("[data-cta-copy]"), { y: 12, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.4 }, 0.38)
        .fromTo(
          node.querySelector("[data-cta-btn]"),
          { y: 10, autoAlpha: 0, scale: 0.96 },
          { y: 0, autoAlpha: 1, scale: 1, duration: 0.45, ease: "back.out(1.5)" },
          0.48,
        );

      const safety = window.setTimeout(() => {
        gsap.set(node, { autoAlpha: 1, y: 0 });
        gsap.set(node.querySelectorAll("[data-cta-anim], [data-cta-title], [data-cta-copy], [data-cta-btn]"), {
          autoAlpha: 1,
          y: 0,
        });
        gsap.set(node.querySelector("[data-cta-line]"), { scaleX: 1 });
      }, 2600);

      return () => window.clearTimeout(safety);
    },
    { scope: ref },
  );

  return (
    <section
      ref={ref}
      id="preventivo"
      className="rounded-[36px] bg-[var(--yellow)] px-6 py-10 shadow-[var(--shadow-card)] md:px-12 md:py-12"
    >
      <div className="grid items-center gap-6 lg:grid-cols-[1.1fr_auto_1fr_auto]">
        <h2 data-cta-title className="display text-[clamp(2.4rem,4.6vw,3.8rem)]">
          {copy.cta.line1}
          <br />
          {copy.cta.line2}
          <span className="text-white">?</span>
        </h2>
        <div data-cta-line className="hidden h-[4.5rem] w-px origin-center bg-[rgba(23,23,23,0.28)] lg:block" />
        <p data-cta-copy className="max-w-[34ch] text-[0.98rem] leading-relaxed text-ink/80">
          {copy.cta.copy[0]}
          <br />
          {copy.cta.copy[1]}
          <br />
          {copy.cta.copy[2]}
        </p>
        <button data-cta-btn type="button" onClick={onQuote} className="pill-btn justify-self-start lg:justify-self-end">
          {copy.nav.quote}
          <ArrowUpRight />
        </button>
      </div>
    </section>
  );
}
