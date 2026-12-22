"use client";

import { useRef } from "react";
import { LogoMedallion } from "@/components/LogoMedallion";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";
import { useLocale } from "@/lib/i18n";

export function CompanySection() {
  const { copy, locale } = useLocale();
  const rootRef = useRef<HTMLElement>(null);
  const words = copy.about.story.split(" ");

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;
      const nodes = gsap.utils.toArray<HTMLElement>(root.querySelectorAll("[data-chi-word]"));

      if (prefersReducedMotion()) {
        gsap.set(nodes, { autoAlpha: 1, y: 0, color: "#FFD000" });
        return;
      }

      gsap.set(nodes, { autoAlpha: 0, y: 28, color: "rgba(255,255,255,0.20)" });

      gsap.to(nodes, {
        autoAlpha: 1,
        y: 0,
        duration: 0.7,
        stagger: 0.035,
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
      nodes.forEach((word, index) => {
        light.to(word, { color: "#FFD000", ease: "none", duration: 0.35 }, index * 0.12);
      });
    },
    { scope: rootRef, dependencies: [locale], revertOnUpdate: true },
  );

  return (
    <section ref={rootRef} id="chi-siamo" className="chi-siamo scroll-mt-28">
      <p className="chi-siamo-kicker">{copy.about.kicker}</p>
      <LogoMedallion />
      <p className="chi-siamo-story chi-siamo-line">
        {words.map((word, index) => {
          const keep = copy.about.keepTogether.find(([first]) => first === word);
          if (keep && words[index + 1] === keep[1]) {
            return (
              <span key={`${locale}-keep-${index}`} className="chi-siamo-keep">
                <span data-chi-word className="chi-siamo-word">
                  {keep[0]}
                  {"\u00A0"}
                </span>
                <span data-chi-word className="chi-siamo-word">
                  {keep[1]}
                  {index + 2 < words.length ? "\u00A0" : ""}
                </span>
              </span>
            );
          }
          if (copy.about.keepTogether.some(([, second]) => second === word) && words[index - 1] === copy.about.keepTogether.find(([, second]) => second === word)?.[0]) {
            return null;
          }
          return (
            <span key={`${locale}-${word}-${index}`}>
              <span data-chi-word className="chi-siamo-word">
                {word}
                {index < words.length - 1 ? "\u00A0" : ""}
              </span>
              {copy.about.breaksAfter.includes(word) ? <br className="chi-siamo-break" /> : null}
            </span>
          );
        })}
      </p>
    </section>
  );
}
