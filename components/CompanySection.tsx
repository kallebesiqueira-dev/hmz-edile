"use client";

import { useRef } from "react";
import { LogoMedallion } from "@/components/LogoMedallion";
import { BUSINESS } from "@/lib/contact";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";

const STORY = `HMZ s.r.l.s, guidata da ${BUSINESS.owner}, lavora nell’edilizia in Italia dal ${BUSINESS.sinceItaly} ed è impresa da ${BUSINESS.yearsInBusiness} anni a ${BUSINESS.area}, seguendo ogni ristrutturazione dal cantiere alle finiture con cura artigianale.`;

export function CompanySection() {
  const rootRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;
      const words = gsap.utils.toArray<HTMLElement>(root.querySelectorAll("[data-chi-word]"));

      if (prefersReducedMotion()) {
        gsap.set(words, { autoAlpha: 1, y: 0, color: "#FFD000" });
        return;
      }

      gsap.set(words, { autoAlpha: 0, y: 28, color: "rgba(255,255,255,0.20)" });

      gsap.to(words, {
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
      words.forEach((word, index) => {
        light.to(word, { color: "#FFD000", ease: "none", duration: 0.35 }, index * 0.12);
      });
    },
    { scope: rootRef },
  );

  return (
    <section ref={rootRef} id="chi-siamo" className="chi-siamo scroll-mt-28">
      <p className="chi-siamo-kicker">Chi siamo</p>
      <LogoMedallion />
      <p className="chi-siamo-story chi-siamo-line">
        {STORY.split(" ").map((word, index, words) => {
          if (word === "finiture" && words[index - 1] === "alle") return null;
          if (word === "alle" && words[index + 1] === "finiture") {
            return (
              <span key="alle-finiture" className="chi-siamo-keep">
                <span data-chi-word className="chi-siamo-word">
                  alle{"\u00A0"}
                </span>
                <span data-chi-word className="chi-siamo-word">
                  finiture
                  {index + 2 < words.length ? "\u00A0" : ""}
                </span>
              </span>
            );
          }
          return (
            <span key={`${word}-${index}`}>
              <span data-chi-word className="chi-siamo-word">
                {word}
                {index < words.length - 1 ? "\u00A0" : ""}
              </span>
              {word === "nell’edilizia" || word === "provincia," ? <br className="chi-siamo-break" /> : null}
            </span>
          );
        })}
      </p>
    </section>
  );
}
