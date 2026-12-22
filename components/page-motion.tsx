"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function PageMotion() {
  useGSAP(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      gsap.set("[data-reveal], [data-slide], [data-parallax]", { clearProps: "all" });
      return;
    }

    const mm = gsap.matchMedia();

    mm.add(
      {
        isMobile: "(max-width: 768px)",
        isDesktop: "(min-width: 769px)",
      },
      (context) => {
        const isDesktop = Boolean(context.conditions?.isDesktop);

        gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
          const delay = isDesktop ? Number(element.dataset.revealDelay || 0) : 0;
          gsap
            .timeline({
              scrollTrigger: {
                trigger: element,
                start: "top 90%",
                toggleActions: "play none none none",
              },
            })
            .from(element, { opacity: 0, duration: 2, ease: "expo.out", delay })
            .from(element, { y: 50, duration: 0.5 }, "<");
        });

        gsap.utils.toArray<HTMLElement>("[data-slide]").forEach((element) => {
          gsap
            .timeline({
              scrollTrigger: {
                trigger: element,
                start: "top 80%",
                toggleActions: "play none none none",
              },
            })
            .from(element, { x: "-100%", duration: 0.7, ease: "power1.out" })
            .from(element, { opacity: 0, duration: 0.2, ease: "power1.out" }, "<");
        });

        gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((element) => {
          gsap.fromTo(
            element,
            { yPercent: -6 },
            {
              yPercent: 6,
              ease: "none",
              scrollTrigger: {
                trigger: element.parentElement ?? element,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            },
          );
        });

        const marquee = document.querySelector<HTMLElement>("[data-marquee]");
        if (marquee) {
          const distance = marquee.scrollWidth / 2;
          gsap.to(marquee, {
            x: -distance,
            duration: 28,
            ease: "none",
            repeat: -1,
          });
        }
      },
    );

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    const timer = window.setTimeout(refresh, 400);

    return () => {
      window.removeEventListener("load", refresh);
      window.clearTimeout(timer);
      mm.revert();
    };
  });

  return null;
}
