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
    function onResize() {
      if (window.innerWidth >= 768) setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    window.addEventListener("mousedown", onPointer);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("mousedown", onPointer);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-x-0 top-3 z-50 flex justify-center px-3 md:top-4">
      <div
        ref={rootRef}
        className="pointer-events-auto w-[min(100%,420px)] md:w-auto md:max-w-[min(100%,760px)]"
        onMouseEnter={() => {
          if (window.matchMedia("(hover: hover) and (pointer: fine) and (min-width: 768px)").matches) {
            setOpen(true);
          }
        }}
        onMouseLeave={() => {
          if (window.matchMedia("(hover: hover) and (pointer: fine) and (min-width: 768px)").matches) {
            setOpen(false);
          }
        }}
      >
        <div className="flex w-full items-center justify-between gap-1.5 overflow-hidden rounded-full border border-[rgba(255,255,255,0.14)] bg-[#0B1E38]/88 px-1.5 py-1.5 backdrop-blur-xl md:inline-flex md:w-auto md:justify-start md:gap-2 md:px-2 md:py-2">
          <button
            type="button"
            className="flex min-w-0 items-center gap-2 rounded-full px-2.5 py-1.5 text-white md:px-3"
            aria-expanded={open}
            aria-label={open ? t.nav.close : t.nav.open}
            onClick={() => setOpen((value) => !value)}
          >
            <span className="h-2 w-2 shrink-0 rounded-full bg-[#60A5FA]" />
            <span className="display truncate text-[12px] font-normal tracking-[0.08em] md:text-[13px]">HMZ S.R.L.</span>
          </button>

          <div
            className={`hidden items-center gap-1 overflow-hidden whitespace-nowrap transition-all duration-300 md:flex ${
              open ? "max-w-[640px] opacity-100" : "max-w-0 opacity-0"
            }`}
          >
            {SECTIONS.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className={`shrink-0 rounded-full px-3 py-1.5 text-[12px] ${
                  active === section.id ? "bg-[#10294C] text-white" : "text-[#8FAAD0]"
                }`}
              >
                {t.nav[section.key]}
              </a>
            ))}
          </div>

          <div className="hidden shrink-0 md:block">
            <FlagSwitcher compact />
          </div>

          <div className="shrink-0 md:hidden">
            <FlagSwitcher compact />
          </div>

          <button
            type="button"
            onClick={onQuote}
            className="shrink-0 rounded-full bg-white px-3 py-1.5 text-[12px] font-medium text-[#071426] md:px-3.5"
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
