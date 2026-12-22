"use client";

import { useRef } from "react";
import { MaskLine } from "@/components/MaskLine";
import { MotionCard } from "@/components/MotionCard";
import { SERVICES } from "@/data/services";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";

export function ServicesSection() {
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;
      const items = gsap.utils.toArray<HTMLElement>(root.querySelectorAll("[data-service-item]"));

      const settle = (item: HTMLElement) => {
        const accent = item.querySelector("[data-service-accent]");
        gsap.set(item, { autoAlpha: 1, y: 0 });
        if (accent) gsap.set(accent, { scaleX: 1 });
        item.classList.add("is-active");
      };

      const revealAll = () => {
        items.forEach((item) => {
          const accent = item.querySelector("[data-service-accent]");
          gsap.getTweensOf(item).forEach((tween) => {
            tween.scrollTrigger?.kill();
            tween.kill();
          });
          if (accent) {
            gsap.getTweensOf(accent).forEach((tween) => {
              tween.scrollTrigger?.kill();
              tween.kill();
            });
          }
          settle(item);
        });
      };

      if (prefersReducedMotion()) {
        revealAll();
        return;
      }

      items.forEach((item) => {
        const accent = item.querySelector("[data-service-accent]");
        gsap.set(item, { autoAlpha: 0.16, y: 34 });
        if (accent) gsap.set(accent, { scaleX: 0 });

        const tween = gsap.to(item, {
          autoAlpha: 1,
          y: 0,
          ease: "none",
          scrollTrigger: {
            trigger: item,
            start: "top 92%",
            end: "bottom 72%",
            scrub: 0.55,
            onUpdate: (self) => {
              item.classList.toggle("is-active", self.progress > 0.45);
              if (self.progress >= 0.98) {
                settle(item);
                tween.scrollTrigger?.kill();
                tween.kill();
              }
            },
            onLeave: () => {
              settle(item);
              tween.scrollTrigger?.kill();
              tween.kill();
            },
          },
        });

        if (accent) {
          const accentTween = gsap.to(accent, {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: item,
              start: "top 90%",
              end: "bottom 74%",
              scrub: 0.55,
              onUpdate: (self) => {
                if (self.progress >= 0.98) {
                  gsap.set(accent, { scaleX: 1 });
                  accentTween.scrollTrigger?.kill();
                  accentTween.kill();
                }
              },
              onLeave: () => {
                gsap.set(accent, { scaleX: 1 });
                accentTween.scrollTrigger?.kill();
                accentTween.kill();
              },
            },
          });
        }
      });

      const lockPassed = () => {
        items.forEach((item) => {
          if (item.getBoundingClientRect().top < window.innerHeight * 0.62) {
            const accent = item.querySelector("[data-service-accent]");
            gsap.getTweensOf(item).forEach((tween) => {
              tween.scrollTrigger?.kill();
              tween.kill();
            });
            if (accent) {
              gsap.getTweensOf(accent).forEach((tween) => {
                tween.scrollTrigger?.kill();
                tween.kill();
              });
            }
            settle(item);
          }
        });
      };
      window.addEventListener("scroll", lockPassed, { passive: true });
      lockPassed();

      const safety = window.setTimeout(lockPassed, 4200);
      return () => {
        window.clearTimeout(safety);
        window.removeEventListener("scroll", lockPassed);
      };
    },
    { scope: rootRef },
  );

  return (
    <MotionCard id="servizi" className="px-6 py-10 md:px-12 md:py-14">
      <div ref={rootRef} className="services-editorial">
        <div className="services-heading">
          <p className="kicker mb-5">Servizi</p>
          <h2 className="display text-[clamp(2.2rem,4.4vw,3.6rem)]">
            <MaskLine>Dove possiamo</MaskLine>
            <MaskLine>
              intervenire<span className="yellow-dot">.</span>
            </MaskLine>
          </h2>
        </div>

        <div className="services-stack">
          {SERVICES.map((service) => (
            <article key={service.id} data-service-item className="service-item">
              <span className="service-number">{service.number}</span>
              <span data-service-accent className="service-accent" />
              <h3 className="service-title">{service.title}</h3>
              <p className="service-summary">{service.summary}</p>
            </article>
          ))}
        </div>
      </div>
    </MotionCard>
  );
}
