"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useLanguage } from "@/components/language-provider";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function SiteFooter() {
  const { t } = useLanguage();
  const rootRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced) return;
      gsap.from(".footer-statement-inner", {
        yPercent: 110,
        duration: 1.1,
        ease: "power4.out",
        scrollTrigger: { trigger: rootRef.current, start: "top 80%" },
      });
      gsap.fromTo(
        ".footer-rule",
        { scaleX: 0 },
        { scaleX: 1, duration: 1, ease: "power3.out", scrollTrigger: { trigger: rootRef.current, start: "top 78%" } },
      );
    },
    { scope: rootRef },
  );

  return (
    <footer ref={rootRef} className="blueprint-glow bg-[#061121] py-28">
      <div className="site-shell text-center">
        <div className="mask-line">
          <p className="footer-statement-inner display mx-auto max-w-3xl text-3xl font-light leading-tight text-white md:text-5xl">
            {t.closing.statement}
          </p>
        </div>
        <div className="footer-rule mx-auto mt-10 h-px w-40 origin-center bg-white/20" />
        <p className="mono mt-8 text-[11px] uppercase text-[#8FAAD0]">{t.footer.place}</p>
        <p className="mono mt-3 text-[12px] text-[#DCE8F8]">{t.footer.copy}</p>
      </div>
    </footer>
  );
}
