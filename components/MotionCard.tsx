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
      if (prefersReducedMotion()) {
        gsap.set(node, { autoAlpha: 1, y: 0 });
        return;
      }

      gsap.fromTo(
        node,
        { autoAlpha: 0, y: 35 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.85,
          ease: "power3.out",
          scrollTrigger: {
            trigger: node,
            start: "top 86%",
            once: true,
          },
        },
      );

      const safety = window.setTimeout(() => {
        if (Number(gsap.getProperty(node, "autoAlpha")) < 1) {
          gsap.set(node, { autoAlpha: 1, y: 0 });
        }
      }, 2400);

      return () => window.clearTimeout(safety);
    },
    { scope: ref },
  );

  return (
    <article
      ref={ref}
      id={id}
      className={`float-card ${hover ? "depth-hover" : ""} ${className}`}
    >
      {children}
    </article>
  );
}
