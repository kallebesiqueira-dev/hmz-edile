"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useLanguage } from "@/components/language-provider";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function MethodChapters() {
  const { locale, t } = useLanguage();
  const rootRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const desktop = window.matchMedia("(min-width: 900px)").matches;

      gsap.from(".method-title-inner", {
        yPercent: reduced ? 0 : 110,
        duration: reduced ? 0 : 1.05,
        ease: "power4.out",
        scrollTrigger: { trigger: root, start: "top 78%" },
      });
      gsap.fromTo(
        ".method-rule",
        { scaleX: reduced ? 1 : 0 },
        { scaleX: 1, duration: reduced ? 0 : 1.1, ease: "expo.out", scrollTrigger: { trigger: root, start: "top 74%" } },
      );

      if (reduced || !desktop) {
        gsap.utils.toArray<HTMLElement>(".method-card").forEach((card) => {
          gsap.fromTo(
            card,
            { clipPath: reduced ? "inset(0% 0 0 0)" : "inset(100% 0 0 0)", y: reduced ? 0 : 28 },
            {
              clipPath: "inset(0% 0 0 0)",
              y: 0,
              duration: reduced ? 0 : 0.95,
              ease: "power4.out",
              scrollTrigger: { trigger: card, start: "top 88%" },
            },
          );
        });
        return;
      }

      const pin = root.querySelector<HTMLElement>(".method-pin");
      if (!pin) return;

      ScrollTrigger.create({
        trigger: root,
        start: "top top",
        end: "bottom bottom",
        pin,
        scrub: 0.4,
        onUpdate: (self) => {
          const next = Math.min(2, Math.floor(self.progress * 3));
          setActive(next);
        },
      });

      gsap.fromTo(
        ".method-progress",
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: { trigger: root, start: "top top", end: "bottom bottom", scrub: true },
        },
      );
    },
    { scope: rootRef, dependencies: [locale] },
  );

  const chapter = t.method.chapters[active] ?? t.method.chapters[0];

  return (
    <section
      id="metodo"
      ref={rootRef}
      className={`relative scroll-mt-32 bg-[#0B1E38] ${reducedMotion ? "" : "min-[900px]:h-[320vh]"}`}
    >
      <div className="method-pin min-[900px]:flex min-[900px]:h-screen min-[900px]:items-center">
        <div className="site-shell w-full py-28 min-[900px]:py-0">
          <p className="kicker">{t.method.kicker}</p>
          <div className="mask-line mt-4">
            <h2 className="method-title-inner display max-w-3xl text-4xl font-light md:text-6xl">{t.method.title}</h2>
          </div>
          <div className="method-rule mt-6 h-px origin-left bg-white/20" />

          <div className={`mt-12 hidden gap-10 min-[900px]:grid-cols-[88px_1fr] ${reducedMotion ? "" : "min-[900px]:grid"}`}>
            <div className="relative">
              <div className="absolute bottom-2 left-1/2 top-2 w-px -translate-x-1/2 bg-white/10" />
              <div className="method-progress absolute bottom-2 left-1/2 top-2 w-px origin-top -translate-x-1/2 bg-[#60A5FA]" />
              <div className="relative flex h-full min-h-[280px] flex-col justify-between py-2">
                {t.method.chapters.map((item, index) => (
                  <p
                    key={item.code}
                    className={`mono text-center text-[12px] ${index === active ? "text-white" : "text-[#8FAAD0]"}`}
                  >
                    {item.code}
                  </p>
                ))}
              </div>
            </div>
            <article className="glass-card rounded-[32px] p-10">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <p className="mono text-[12px] text-[#60A5FA]">{chapter.code}</p>
                <div className="flex flex-wrap gap-2">
                  {chapter.badges.map((badge) => (
                    <span
                      key={badge}
                      className="mono rounded-full border border-white/14 px-3 py-1 text-[10px] uppercase text-[#DCE8F8]"
                    >
                      {badge}
                    </span>
                  ))}
                </div>
              </div>
              <h3 className="display mt-6 text-5xl font-light text-white">{chapter.title}</h3>
              <p className="mt-5 max-w-2xl text-base leading-7 text-[#DCE8F8]">{chapter.body}</p>
              <dl className="mt-8 grid gap-4 sm:grid-cols-3">
                {chapter.metrics.map((metric) => (
                  <div key={metric.label} className="border-t border-white/14 pt-3">
                    <dt className="mono text-[10px] uppercase text-[#8FAAD0]">{metric.label}</dt>
                    <dd className="mono mt-2 text-lg text-white">{metric.value}</dd>
                  </div>
                ))}
              </dl>
            </article>
          </div>

          <div className={`mt-12 space-y-6 ${reducedMotion ? "" : "min-[900px]:hidden"}`}>
            {t.method.chapters.map((item) => (
              <article key={item.code} className="method-card glass-card rounded-[32px] p-6">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <p className="mono text-[12px] text-[#60A5FA]">{item.code}</p>
                  <div className="flex flex-wrap gap-2">
                    {item.badges.map((badge) => (
                      <span
                        key={badge}
                        className="mono rounded-full border border-white/14 px-3 py-1 text-[10px] uppercase text-[#DCE8F8]"
                      >
                        {badge}
                      </span>
                    ))}
                  </div>
                </div>
                <h3 className="display mt-6 text-3xl font-light text-white">{item.title}</h3>
                <p className="mt-5 text-base leading-7 text-[#DCE8F8]">{item.body}</p>
                <dl className="mt-8 grid gap-4 sm:grid-cols-3">
                  {item.metrics.map((metric) => (
                    <div key={metric.label} className="border-t border-white/14 pt-3">
                      <dt className="mono text-[10px] uppercase text-[#8FAAD0]">{metric.label}</dt>
                      <dd className="mono mt-2 text-lg text-white">{metric.value}</dd>
                    </div>
                  ))}
                </dl>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
