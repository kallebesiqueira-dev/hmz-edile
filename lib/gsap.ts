import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function prefersReducedMotion() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function revealVisible(targets: gsap.TweenTarget) {
  gsap.set(targets, { clearProps: "all", autoAlpha: 1, y: 0, x: 0 });
}

export { gsap, ScrollTrigger, useGSAP };
