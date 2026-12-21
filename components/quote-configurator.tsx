"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useLanguage } from "@/components/language-provider";
import { BUSINESS, mailtoHref, whatsappHref } from "@/lib/contact";
import { isServiceId, type QuoteConfig, type ServiceId } from "@/lib/quote";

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

  const selected = t.works.items.filter((item) => isServiceId(item.id) && config.services.includes(item.id));
  const summary =
    selected.length > 0 ? selected.map((item) => item.title).join(" · ") : t.quote.empty;
  const message =
    locale === "it"
      ? `Buongiorno, sono HMZ s.r.l.s — Abdelaziz Mohamed. Vorrei un sopralluogo e un preventivo per: ${selected.map((item) => item.title).join(", ") || "un intervento"}.`
      : `Hello, this is HMZ s.r.l.s — Abdelaziz Mohamed. I would like a site visit and a quote for: ${selected.map((item) => item.title).join(", ") || "a job"}.`;

  const toggleService = (id: ServiceId) => {
    const exists = config.services.includes(id);
    onChange({
      services: exists ? config.services.filter((item) => item !== id) : [...config.services, id],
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
              <div className="mt-3 grid gap-2">
                {t.works.items.map((item) => {
                  const active = isServiceId(item.id) && config.services.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => {
                        if (isServiceId(item.id)) toggleService(item.id);
                      }}
                      className={`flex items-center justify-between rounded-2xl border px-4 py-3 text-left text-sm ${
                        active ? "border-[#60A5FA] bg-[#10294C] text-white" : "border-white/14 bg-[#0B1E38] text-[#DCE8F8]"
                      }`}
                    >
                      <span>{item.title}</span>
                      <span className={`h-2.5 w-2.5 rounded-full ${active ? "bg-[#3B82F6]" : "bg-white/15"}`} />
                    </button>
                  );
                })}
              </div>
            </fieldset>
          </div>

          <div ref={plateRef} className="rounded-[32px] border border-white/14 bg-[#10294C] p-6 text-white md:p-8">
            <p className="mono text-[11px] tracking-[0.12em] text-[#8FAAD0]">{t.quote.plateRef}</p>
            <div className="mt-8">
              <p className="mono text-[11px] uppercase text-[#8FAAD0]">{t.quote.summary}</p>
              <p className="mt-3 text-base leading-7 text-white">{summary}</p>
            </div>
            <button
              type="button"
              onClick={onRequest}
              className="mt-10 w-full rounded-full bg-white px-5 py-3 text-sm font-medium text-[#071426]"
            >
              {t.quote.request}
            </button>
            <div className="mt-4 grid gap-2">
              <a
                href={whatsappHref(message)}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-white/20 px-5 py-3 text-center text-sm text-white"
              >
                {t.quote.whatsapp}
              </a>
              <a href={`tel:${BUSINESS.phoneTel}`} className="rounded-full border border-white/20 px-5 py-3 text-center text-sm text-white">
                {t.quote.phone} · {BUSINESS.phoneDisplay}
              </a>
              <a
                href={mailtoHref(t.quote.request, message)}
                className="rounded-full border border-white/20 px-5 py-3 text-center text-sm text-white"
              >
                {t.quote.email} · {BUSINESS.email}
              </a>
            </div>
            <p className="mt-4 text-xs leading-5 text-[#8FAAD0]">{t.quote.disclaimer}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
