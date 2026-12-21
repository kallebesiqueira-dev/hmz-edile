"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useLanguage } from "@/components/language-provider";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function ManifestoStrip() {
  const { t } = useLanguage();
  const rootRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced) return;

      gsap.from(".manifesto-title-inner", {
        yPercent: 110,
        duration: 1.05,
        ease: "power4.out",
        scrollTrigger: { trigger: root, start: "top 78%" },
      });
      gsap.fromTo(
        ".manifesto-rule",
        { scaleX: 0 },
        { scaleX: 1, duration: 1.15, ease: "expo.out", scrollTrigger: { trigger: root, start: "top 74%" } },
      );
      gsap.from(".manifesto-lead", {
        y: 28,
        autoAlpha: 0,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: { trigger: root, start: "top 72%" },
      });

      root.querySelectorAll<HTMLElement>("[data-metric]").forEach((node) => {
        const target = Number(node.dataset.metric ?? "0");
        const suffix = node.dataset.suffix ?? "";
        const display = node.dataset.display;
        if (display) {
          gsap.from(node, {
            y: 24,
            autoAlpha: 0,
            duration: 0.7,
            ease: "power3.out",
            scrollTrigger: { trigger: node, start: "top 88%" },
          });
          return;
        }
        const proxy = { value: 0 };
        gsap.to(proxy, {
          value: target,
          duration: 1.4,
          ease: "power3.out",
          scrollTrigger: { trigger: node, start: "top 88%" },
          onUpdate: () => {
            node.textContent = `${Math.round(proxy.value)}${suffix}`;
          },
        });
      });
    },
    { scope: rootRef },
  );

  return (
    <section id="manifesto" ref={rootRef} className="scroll-mt-32 bg-[#061121] py-28 md:py-36">
      <div className="site-shell arch-grid items-end">
        <div className="col-span-12 md:col-span-7">
          <p className="kicker">{t.manifesto.kicker}</p>
          <div className="mask-line mt-4">
            <h2 className="manifesto-title-inner display max-w-3xl text-5xl font-light leading-[0.95] md:text-7xl">{t.manifesto.title}</h2>
          </div>
        </div>
        <p className="manifesto-lead col-span-12 mt-6 max-w-xl text-base leading-7 text-[#DCE8F8] md:col-span-5 md:mt-0">
          {t.manifesto.lead}
        </p>
        <div className="manifesto-rule col-span-12 mt-10 h-px origin-left bg-white/20" />
        <div className="col-span-12 mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {t.manifesto.metrics.map((metric) => (
            <div key={metric.label} className="border-t border-white/14 pt-4">
              <p
                className="mono text-3xl text-white md:text-4xl"
                data-metric={metric.value}
                data-suffix={metric.suffix}
                data-display={"display" in metric ? metric.display : undefined}
              >
                {"display" in metric && metric.display ? metric.display : `${metric.value}${metric.suffix}`}
              </p>
              <p className="mono mt-2 text-[11px] uppercase text-[#8FAAD0]">{metric.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
