"use client";

import { useEffect, useRef, useState } from "react";
import { FlagSwitcher } from "@/components/flag-switcher";
import { useLanguage } from "@/components/language-provider";

const SECTIONS = [
  { id: "cantiere", key: "sequence" as const },
  { id: "manifesto", key: "manifesto" as const },
  { id: "opere", key: "works" as const },
  { id: "metodo", key: "method" as const },
  { id: "preventivo", key: "quote" as const },
];

export function SiteNav({ onQuote }: { onQuote: () => void }) {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("cantiere");
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const nodes = SECTIONS.map((section) => document.getElementById(section.id)).filter(
      (node): node is HTMLElement => Boolean(node),
    );
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActive(visible.target.id);
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: [0.15, 0.4, 0.7] },
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    function onPointer(event: MouseEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    window.addEventListener("mousedown", onPointer);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("mousedown", onPointer);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-x-0 top-4 z-50 flex justify-center px-3">
      <div
        ref={rootRef}
        className="pointer-events-auto"
        onMouseEnter={() => {
          if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) setOpen(true);
        }}
        onMouseLeave={() => {
          if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) setOpen(false);
        }}
      >
        <div className="flex items-center gap-2 rounded-full border border-[rgba(255,255,255,0.14)] bg-[#0B1E38]/88 px-2 py-2 backdrop-blur-xl">
          <button
            type="button"
            className="flex items-center gap-2 rounded-full px-3 py-1.5 text-white"
            aria-expanded={open}
            aria-label={open ? t.nav.close : t.nav.open}
            onClick={() => setOpen((value) => !value)}
          >
            <span className="h-2 w-2 rounded-full bg-[#60A5FA]" />
            <span className="display text-[13px] font-normal tracking-[0.08em]">HMZ S.R.L.</span>
          </button>

          <div
            className={`hidden items-center gap-1 overflow-hidden transition-all duration-300 md:flex ${
              open ? "max-w-[640px] opacity-100" : "max-w-0 opacity-0"
            }`}
          >
            {SECTIONS.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className={`rounded-full px-3 py-1.5 text-[12px] ${
                  active === section.id ? "bg-[#10294C] text-white" : "text-[#8FAAD0]"
                }`}
              >
                {t.nav[section.key]}
              </a>
            ))}
          </div>

          <div className="hidden md:block">
            <FlagSwitcher compact />
          </div>

          <div className="md:hidden">
            <FlagSwitcher compact />
          </div>

          <button
            type="button"
            onClick={onQuote}
            className="rounded-full bg-white px-3.5 py-1.5 text-[12px] font-medium text-[#071426]"
          >
            {t.nav.cta}
          </button>
        </div>

        {open ? (
          <div className="mt-2 rounded-3xl border border-[rgba(255,255,255,0.14)] bg-[#0B1E38]/95 p-3 backdrop-blur-xl md:hidden">
            <div className="flex flex-col gap-1">
              {SECTIONS.map((section) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  onClick={() => setOpen(false)}
                  className={`rounded-2xl px-3 py-2 text-sm ${
                    active === section.id ? "bg-[#10294C] text-white" : "text-[#DCE8F8]"
                  }`}
                >
                  {t.nav[section.key]}
                </a>
              ))}
            </div>
            <div className="mt-3 flex justify-center">
              <FlagSwitcher />
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
