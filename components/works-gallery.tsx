"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useLanguage } from "@/components/language-provider";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function WorksGallery() {
  const { t } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const lightboxRef = useRef<HTMLDivElement>(null);
  const items = t.works.items;

  useEffect(() => {
    if (openIndex === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenIndex(null);
      if (event.key === "ArrowRight") setOpenIndex((value) => (value === null ? 0 : (value + 1) % items.length));
      if (event.key === "ArrowLeft") {
        setOpenIndex((value) => (value === null ? 0 : (value - 1 + items.length) % items.length));
      }
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [items.length, openIndex]);

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced) return;

      gsap.from(".works-title-inner", {
        yPercent: 110,
        duration: 1.05,
        ease: "power4.out",
        scrollTrigger: { trigger: section, start: "top 78%" },
      });
      gsap.fromTo(
        ".works-rule",
        { scaleX: 0 },
        { scaleX: 1, duration: 1.1, ease: "expo.out", scrollTrigger: { trigger: section, start: "top 74%" } },
      );

      gsap.utils.toArray<HTMLElement>(".work-window").forEach((card, index) => {
        gsap.fromTo(
          card,
          { clipPath: "inset(12% 8% 12% 8%)", autoAlpha: 0.35 },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            autoAlpha: 1,
            duration: 1.15,
            delay: index * 0.06,
            ease: "power4.out",
            scrollTrigger: { trigger: card, start: "top 88%" },
          },
        );
        gsap.to(card.querySelector("img"), {
          yPercent: -6,
          ease: "none",
          scrollTrigger: { trigger: card, start: "top bottom", end: "bottom top", scrub: true },
        });
      });
    },
    { scope: sectionRef },
  );

  useGSAP(
    () => {
      const lightbox = lightboxRef.current;
      if (!lightbox || openIndex === null) return;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced) return;
      gsap.fromTo(
        lightbox,
        { clipPath: "inset(0 0 100% 0)", scale: 0.96 },
        { clipPath: "inset(0 0 0% 0)", scale: 1, duration: 0.7, ease: "power4.out" },
      );
      gsap.from(".lightbox-copy > *", {
        y: 24,
        autoAlpha: 0,
        stagger: 0.06,
        duration: 0.55,
        delay: 0.12,
        ease: "power3.out",
      });
    },
    { dependencies: [openIndex] },
  );

  const active = openIndex === null ? null : items[openIndex];
  const lead = items[0];
  const supporting = items.slice(1);

  return (
    <section id="opere" ref={sectionRef} className="scroll-mt-32 bg-[#071426] py-28 md:py-36">
      <div className="site-shell">
        <div className="arch-grid items-end">
          <div className="col-span-12 md:col-span-7">
            <p className="kicker">{t.works.kicker}</p>
            <div className="mask-line mt-4">
              <h2 className="works-title-inner display max-w-3xl text-4xl font-light md:text-6xl">{t.works.title}</h2>
            </div>
          </div>
          <p className="col-span-12 mt-5 max-w-xl text-base leading-7 text-[#DCE8F8] md:col-span-5 md:mt-0">{t.works.lead}</p>
        </div>
        <div className="works-rule mt-8 h-px origin-left bg-white/20" />

        <button
          type="button"
          onClick={() => setOpenIndex(0)}
          className="work-window group relative mt-12 block w-full overflow-hidden rounded-[28px] text-left"
        >
          <div className="relative aspect-[4/3] overflow-hidden md:aspect-[16/9]">
            <Image
              src={lead.image}
              alt={lead.title}
              fill
              sizes="100vw"
              className="object-cover transition duration-700 group-hover:scale-[1.04]"
              priority
            />
          </div>
          <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#061121]/78 via-[#061121]/18 to-transparent p-5 md:p-8">
            <p className="mono text-[10px] uppercase text-[#8FAAD0]">
              01 · {lead.year} · {lead.typology}
            </p>
            <h3 className="display mt-2 text-3xl text-white md:text-5xl">{lead.title}</h3>
            <p className="mt-1 text-sm text-[#DCE8F8]">{lead.place}</p>
          </div>
        </button>

        <div className="mt-6 grid gap-6 md:grid-cols-[1.2fr_0.8fr] md:items-end">
          {supporting.map((item, index) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setOpenIndex(index + 1)}
              className={`work-window group relative overflow-hidden rounded-[28px] text-left ${index === 1 ? "md:mb-10" : ""}`}
            >
              <div className={`relative overflow-hidden ${index === 0 ? "aspect-[5/4] md:aspect-[4/3]" : "aspect-[4/5] md:aspect-[3/4]"}`}>
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition duration-700 group-hover:scale-[1.04]"
                />
              </div>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#061121]/82 to-transparent p-5">
                <p className="mono text-[10px] uppercase text-[#8FAAD0]">
                  {String(index + 2).padStart(2, "0")} · {item.year} · {item.typology}
                </p>
                <h3 className="display mt-2 text-2xl text-white md:text-3xl">{item.title}</h3>
                <p className="mt-1 text-sm text-[#DCE8F8]">{item.place}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {active && openIndex !== null ? (
        <div className="fixed inset-0 z-[70] bg-[#061121]/72 p-3 backdrop-blur-sm md:p-8" role="dialog" aria-modal="true">
          <div
            ref={lightboxRef}
            className="mx-auto flex h-full max-w-6xl flex-col overflow-hidden rounded-[28px] border border-white/14 bg-[#0B1E38] min-[900px]:flex-row"
          >
            <div className="relative min-h-[42vh] flex-1 bg-[#10294C]">
              <Image src={active.image} alt={active.title} fill className="object-cover" sizes="60vw" />
            </div>
            <div className="lightbox-copy flex w-full flex-col justify-between p-6 min-[900px]:w-[380px] min-[900px]:p-8">
              <div>
                <div className="flex items-center justify-between">
                  <p className="mono text-[11px] text-[#60A5FA]">
                    {String(openIndex + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
                  </p>
                  <button type="button" onClick={() => setOpenIndex(null)} className="mono text-[11px] uppercase text-white">
                    {t.works.close}
                  </button>
                </div>
                <h3 className="display mt-6 text-4xl text-white">{active.title}</h3>
                <p className="mt-2 text-sm text-[#8FAAD0]">
                  {active.place} · {active.year}
                </p>
                <p className="mt-6 text-sm leading-7 text-[#DCE8F8]">{active.summary}</p>
                <ul className="mt-6 space-y-2">
                  {active.specs.map((spec) => (
                    <li key={spec} className="mono text-[12px] text-[#60A5FA]">
                      {spec}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-8 flex items-center justify-between">
                <button
                  type="button"
                  aria-label={t.works.prev}
                  onClick={() => setOpenIndex((openIndex - 1 + items.length) % items.length)}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/14"
                >
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                    <path d="M11 3.5 L5.5 9 L11 14.5" stroke="#FFFFFF" strokeWidth="1.2" />
                  </svg>
                </button>
                <button
                  type="button"
                  aria-label={t.works.next}
                  onClick={() => setOpenIndex((openIndex + 1) % items.length)}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/14"
                >
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                    <path d="M7 3.5 L12.5 9 L7 14.5" stroke="#FFFFFF" strokeWidth="1.2" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
