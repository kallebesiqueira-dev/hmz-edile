"use client";

import { useRef } from "react";
import Image from "next/image";
import { BUSINESS } from "@/lib/contact";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";

const STORY = [
  `${BUSINESS.legalName}.`,
  `In Italia dal ${BUSINESS.sinceItaly}. Impresa da ${BUSINESS.yearsInBusiness} anni.`,
  `${BUSINESS.area}.`,
  "Il lavoro è seguito da vicino, dalla struttura e dal cartongesso fino alla finitura.",
] as const;

export function CompanySection() {
  const rootRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;
      const lines = gsap.utils.toArray<HTMLElement>(root.querySelectorAll("[data-chi-line]"));
      const words = gsap.utils.toArray<HTMLElement>(root.querySelectorAll("[data-chi-word]"));

      if (prefersReducedMotion()) {
        gsap.set(lines, { autoAlpha: 1, y: 0 });
        gsap.set(words, { color: "#FFD000" });
        return;
      }

      gsap.set(lines, { autoAlpha: 0, y: 42 });
      gsap.set(words, { color: "rgba(255,255,255,0.20)" });

      gsap.to(lines, {
        autoAlpha: 1,
        y: 0,
        duration: 0.85,
        stagger: 0.16,
        ease: "power3.out",
        scrollTrigger: { trigger: root, start: "top 76%", once: true },
      });

      const light = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: "top 62%",
          end: "bottom 82%",
          scrub: true,
        },
      });
      words.forEach((word, index) => {
        light.to(word, { color: "#FFD000", ease: "none", duration: 0.35 }, index * 0.12);
      });
    },
    { scope: rootRef },
  );

  return (
    <section ref={rootRef} id="chi-siamo" className="chi-siamo scroll-mt-28">
      <p className="chi-siamo-kicker">Chi siamo</p>
      <Image
        src="/images/hmz/hmz-logo-yellow-badge.jpg"
        alt="HMZ"
        width={1254}
        height={1254}
        className="chi-siamo-logo"
        sizes="160px"
        quality={100}
      />
      <div className="chi-siamo-story">
        {STORY.map((line) => (
          <p key={line} data-chi-line className="chi-siamo-line">
            {line.split(" ").map((word, index) => (
              <span key={`${line}-${index}`} data-chi-word className="chi-siamo-word">
                {word}{" "}
              </span>
            ))}
          </p>
        ))}
      </div>
    </section>
  );
}
