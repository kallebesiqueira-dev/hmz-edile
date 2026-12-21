"use client";

import { useEffect, useMemo, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useLanguage } from "@/components/language-provider";
import {
  computeQuote,
  formatEuro,
  type FinishId,
  type InterventionId,
  type ModuleId,
  type QuoteConfig,
} from "@/lib/quote";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type Props = {
  config: QuoteConfig;
  onChange: (config: QuoteConfig) => void;
  onRequest: () => void;
};

export function QuoteConfigurator({ config, onChange, onRequest }: Props) {
  const { locale, t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const plateRef = useRef<HTMLDivElement>(null);
  const minRef = useRef<HTMLSpanElement>(null);
  const maxRef = useRef<HTMLSpanElement>(null);
  const monthsRef = useRef<HTMLSpanElement>(null);
  const result = useMemo(() => computeQuote(config), [config]);
  const previous = useRef(result);

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced) return;
      gsap.from(".quote-title-inner", {
        yPercent: 110,
        duration: 1.05,
        ease: "power4.out",
        scrollTrigger: { trigger: section, start: "top 78%" },
      });
      gsap.fromTo(
        ".quote-rule",
        { scaleX: 0 },
        { scaleX: 1, duration: 1.1, ease: "power3.out", scrollTrigger: { trigger: section, start: "top 74%" } },
      );
      gsap.fromTo(
        plateRef.current,
        { y: 64, scale: 0.96 },
        {
          y: 0,
          scale: 1,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top 80%",
            end: "top 28%",
            scrub: 0.7,
          },
        },
      );
    },
    { scope: sectionRef },
  );

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const from = previous.current;
    previous.current = result;
    const write = (min: number, max: number, months: number) => {
      if (minRef.current) minRef.current.textContent = formatEuro(Math.round(min), locale);
      if (maxRef.current) maxRef.current.textContent = formatEuro(Math.round(max), locale);
      if (monthsRef.current) monthsRef.current.textContent = `${Math.round(months)} ${t.quote.months}`;
    };

    if (reduced) {
      write(result.min, result.max, result.months);
      return;
    }

    const proxy = { min: from.min, max: from.max, months: from.months };
    const tween = gsap.to(proxy, {
      min: result.min,
      max: result.max,
      months: result.months,
      duration: 0.7,
      ease: "power3.out",
      onUpdate: () => write(proxy.min, proxy.max, proxy.months),
    });

    if (plateRef.current) {
      gsap.fromTo(plateRef.current, { y: 10, scale: 0.985 }, { y: 0, scale: 1, duration: 0.45, ease: "power3.out" });
    }

    return () => {
      tween.kill();
    };
  }, [locale, result, t.quote.months]);

  const toggleModule = (id: ModuleId) => {
    const exists = config.modules.includes(id);
    onChange({
      ...config,
      modules: exists ? config.modules.filter((item) => item !== id) : [...config.modules, id],
    });
  };

  return (
    <section id="preventivo" ref={sectionRef} className="scroll-mt-32 bg-[#071426] py-32 md:py-40">
      <div className="site-shell">
        <p className="mono text-[11px] uppercase text-[#8FAAD0]">{t.quote.kicker}</p>
        <div className="mask-line mt-4">
          <h2 className="quote-title-inner display max-w-3xl text-4xl font-light leading-[1.16] md:text-6xl">{t.quote.title}</h2>
        </div>
        <div className="quote-rule mt-6 h-px origin-left bg-white/20" />
        <p className="mt-5 max-w-2xl text-base leading-7 text-[#DCE8F8]">{t.quote.lead}</p>

        <div className="mt-12 grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="glass-card rounded-[32px] p-6 md:p-8">
            <fieldset>
              <legend className="mono text-[11px] uppercase text-[#8FAAD0]">{t.quote.typeLabel}</legend>
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {t.quote.types.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onChange({ ...config, intervention: item.id as InterventionId })}
                    className={`rounded-2xl border px-4 py-3 text-left text-sm ${
                      config.intervention === item.id
                        ? "border-[#60A5FA] bg-white text-[#071426]"
                        : "border-white/14 bg-[#10294C]/60 text-[#DCE8F8]"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </fieldset>

            <div className="mt-8">
              <div className="flex items-center justify-between">
                <label htmlFor="area" className="mono text-[11px] uppercase text-[#8FAAD0]">
                  {t.quote.areaLabel}
                </label>
                <span className="mono text-sm text-white">{config.area} m²</span>
              </div>
              <input
                id="area"
                type="range"
                min={80}
                max={2500}
                step={10}
                value={config.area}
                onChange={(event) => onChange({ ...config, area: Number(event.target.value) })}
                className="mt-4 w-full accent-[#3B82F6]"
              />
              <div className="mono mt-2 flex justify-between text-[10px] text-[#8FAAD0]">
                <span>80 m²</span>
                <span>2.500 m²</span>
              </div>
            </div>

            <fieldset className="mt-8">
              <legend className="mono text-[11px] uppercase text-[#8FAAD0]">{t.quote.finishLabel}</legend>
              <div className="mt-3 flex flex-wrap gap-2">
                {t.quote.finishes.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onChange({ ...config, finish: item.id as FinishId })}
                    className={`rounded-full border px-4 py-2 text-sm ${
                      config.finish === item.id
                        ? "border-white bg-white text-[#071426]"
                        : "border-white/14 bg-[#10294C] text-[#DCE8F8]"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </fieldset>

            <fieldset className="mt-8">
              <legend className="mono text-[11px] uppercase text-[#8FAAD0]">{t.quote.modulesLabel}</legend>
              <div className="mt-3 grid gap-2">
                {t.quote.modules.map((item) => {
                  const active = config.modules.includes(item.id as ModuleId);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => toggleModule(item.id as ModuleId)}
                      className={`flex items-center justify-between rounded-2xl border px-4 py-3 text-left text-sm ${
                        active ? "border-[#60A5FA] bg-[#10294C] text-white" : "border-white/14 bg-[#0B1E38] text-[#DCE8F8]"
                      }`}
                    >
                      <span>{item.label}</span>
                      <span className={`h-2.5 w-2.5 rounded-full ${active ? "bg-[#3B82F6]" : "bg-white/15"}`} />
                    </button>
                  );
                })}
              </div>
            </fieldset>
          </div>

          <div ref={plateRef} className="rounded-[32px] border border-white/14 bg-[#10294C] p-6 text-white md:p-8">
            <p className="mono text-[11px] uppercase tracking-[0.16em] text-[#8FAAD0]">{t.quote.plateRef}</p>
            <div className="mt-8 space-y-6">
              <div>
                <p className="mono text-[11px] uppercase text-[#8FAAD0]">{t.quote.estimate}</p>
                <p className="mono mt-2 text-2xl text-white md:text-3xl">
                  <span ref={minRef}>{formatEuro(result.min, locale)}</span>
                  {" – "}
                  <span ref={maxRef}>{formatEuro(result.max, locale)}</span>
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="mono text-[11px] uppercase text-[#8FAAD0]">{t.quote.duration}</p>
                  <p className="mono mt-2 text-xl text-white">
                    <span ref={monthsRef}>
                      {result.months} {t.quote.months}
                    </span>
                  </p>
                </div>
                <div>
                  <p className="mono text-[11px] uppercase text-[#8FAAD0]">{t.quote.energy}</p>
                  <p className="mono mt-2 text-xl text-white">{result.energyClass}</p>
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={onRequest}
              className="mt-10 w-full rounded-full bg-white px-5 py-3 text-sm font-medium text-[#071426]"
            >
              {t.quote.request}
            </button>
            <p className="mt-4 text-xs leading-5 text-[#8FAAD0]">{t.quote.disclaimer}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
