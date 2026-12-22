"use client";

import { useRef, type ReactNode } from "react";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";

type Props = {
  children: ReactNode;
  className?: string;
  id?: string;
  hover?: boolean;
};

export function MotionCard({ children, className = "", id, hover = true }: Props) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const node = ref.current;
      if (!node) return;
      const lines = node.querySelectorAll("[data-mask-inner]");
      if (prefersReducedMotion()) {
        gsap.set(node, { autoAlpha: 1, y: 0 });
        gsap.set(lines, { yPercent: 0 });
        return;
      }

      if (lines.length) gsap.set(lines, { yPercent: 110 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: node,
          start: "top 86%",
          once: true,
        },
      });

      tl.fromTo(node, { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.9, ease: "power3.out" });
      if (lines.length) {
        tl.fromTo(lines, { yPercent: 110 }, { yPercent: 0, stagger: 0.08, duration: 0.8, ease: "power4.out" }, 0.12);
      }

      const safety = window.setTimeout(() => {
        gsap.set(node, { autoAlpha: 1, y: 0 });
        gsap.set(lines, { yPercent: 0 });
      }, 2600);

      return () => window.clearTimeout(safety);
    },
    { scope: ref },
  );

  return (
    <article ref={ref} id={id} className={`float-card ${hover ? "depth-hover" : ""} ${className}`}>
      {children}
    </article>
  );
}
