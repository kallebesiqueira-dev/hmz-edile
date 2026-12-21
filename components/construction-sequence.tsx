"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { FlagSwitcher } from "@/components/flag-switcher";
import { useLanguage } from "@/components/language-provider";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const FRAME_COUNT = 144;
const FRAME_PATH = (index: number) =>
  `/frames/construction/frame-${String(index).padStart(3, "0")}.webp`;

type FrameSource = ImageBitmap | HTMLImageElement;

function phaseIndex(progress: number) {
  if (progress < 0.2) return 0;
  if (progress < 0.45) return 1;
  if (progress < 0.75) return 2;
  return 3;
}

export function ConstructionSequence() {
  const { locale, t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const hudRef = useRef<HTMLDivElement>(null);
  const elevationRef = useRef<HTMLParagraphElement>(null);
  const elevationMobileRef = useRef<HTMLParagraphElement>(null);
  const percentRef = useRef<HTMLSpanElement>(null);
  const needleRef = useRef<HTMLDivElement>(null);
  const phaseBadgeRef = useRef<HTMLParagraphElement>(null);
  const phaseNoteRef = useRef<HTMLParagraphElement>(null);
  const [ready, setReady] = useState(false);
  const phasesRef = useRef(t.sequence.phases);
  const phaseIndexRef = useRef(0);
  phasesRef.current = t.sequence.phases;

  useEffect(() => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return;

    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const images: HTMLImageElement[] = [];
    const bitmaps: Array<ImageBitmap | null> = Array.from({ length: FRAME_COUNT }, () => null);
    let loaded = 0;
    let raf = 0;
    let current = reduced ? 1 : 0;
    let target = reduced ? 1 : 0;
    let disposed = false;
    let lastPhase = -1;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawSource = (source: FrameSource, alpha: number) => {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      const sw = "width" in source ? source.width : 1280;
      const sh = "height" in source ? source.height : 720;
      const scale = Math.max(width / sw, height / sh);
      const dw = sw * scale;
      const dh = sh * scale;
      const portrait = height / width > 1.15;
      const focus = portrait ? 0.5 - 0.12 * Math.min(1, Math.max(0, (current - 0.38) / 0.28)) : 0.5;
      const dx = (width - dw) * focus;
      const dy = (height - dh) / 2;
      ctx.globalAlpha = alpha;
      ctx.drawImage(source, dx, dy, dw, dh);
      ctx.globalAlpha = 1;
    };

    const sourceFor = (index: number): FrameSource | null => {
      const clamped = Math.max(0, Math.min(FRAME_COUNT - 1, index));
      return bitmaps[clamped] ?? (images[clamped]?.complete ? images[clamped] : null);
    };

    const paint = (value: number) => {
      const exact = value * (FRAME_COUNT - 1);
      const i = Math.floor(exact);
      const frac = exact - i;
      const a = sourceFor(i);
      const b = sourceFor(Math.min(FRAME_COUNT - 1, i + 1));
      ctx.fillStyle = "#061121";
      ctx.fillRect(0, 0, canvas.clientWidth, canvas.clientHeight);
      if (a) drawSource(a, 1);
      if (b && frac > 0.001) drawSource(b, frac);
    };

    const updateHud = (value: number) => {
      const elevation = `${(value * 24.5).toFixed(1)} m`;
      const percent = Math.round(value * 100);
      if (elevationRef.current) elevationRef.current.textContent = elevation;
      if (elevationMobileRef.current) elevationMobileRef.current.textContent = elevation;
      if (percentRef.current) percentRef.current.textContent = `${percent}%`;
      if (needleRef.current) needleRef.current.style.width = `${percent}%`;
      const nextPhase = phaseIndex(value);
      if (nextPhase !== lastPhase) {
        lastPhase = nextPhase;
        phaseIndexRef.current = nextPhase;
        const item = phasesRef.current[nextPhase];
        if (phaseBadgeRef.current) phaseBadgeRef.current.textContent = `${item.code} / ${item.name}`;
        if (phaseNoteRef.current) phaseNoteRef.current.textContent = item.note;
      }
    };

    const tick = () => {
      if (disposed) return;
      current += (target - current) * (reduced ? 1 : 0.14);
      if (Math.abs(target - current) < 0.0004) current = target;
      paint(current);
      updateHud(current);
      raf = window.requestAnimationFrame(tick);
    };

    const onScroll = () => {
      if (reduced) {
        target = 1;
        return;
      }
      const rect = section.getBoundingClientRect();
      const total = section.offsetHeight - window.innerHeight;
      const scrolled = Math.min(Math.max(-rect.top, 0), Math.max(total, 1));
      target = total <= 0 ? 0 : scrolled / total;
    };

    const decodeNearby = async (center: number) => {
      if (typeof createImageBitmap !== "function") return;
      const start = Math.max(0, center - 10);
      const end = Math.min(FRAME_COUNT - 1, center + 10);
      for (let i = start; i <= end; i += 1) {
        if (bitmaps[i] || !images[i]?.complete) continue;
        try {
          bitmaps[i] = await createImageBitmap(images[i]);
        } catch {
          bitmaps[i] = null;
        }
      }
      for (let i = 0; i < FRAME_COUNT; i += 1) {
        if (Math.abs(i - center) > 18 && bitmaps[i]) {
          bitmaps[i]?.close();
          bitmaps[i] = null;
        }
      }
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("scroll", onScroll, { passive: true });

    for (let i = 1; i <= FRAME_COUNT; i += 1) {
      const img = new Image();
      img.decoding = "async";
      img.src = FRAME_PATH(i);
      img.onload = () => {
        loaded += 1;
        if (loaded === 1 || loaded === FRAME_COUNT) {
          setReady(true);
          paint(reduced ? 1 : 0);
        }
        if (i <= 8 && typeof createImageBitmap === "function") {
          createImageBitmap(img)
            .then((bitmap) => {
              if (!disposed) bitmaps[i - 1] = bitmap;
            })
            .catch(() => undefined);
        }
      };
      images[i - 1] = img;
    }

    onScroll();
    raf = window.requestAnimationFrame(tick);

    const decodeTimer = window.setInterval(() => {
      const center = Math.round(current * (FRAME_COUNT - 1));
      void decodeNearby(center);
    }, 400);

    return () => {
      disposed = true;
      window.cancelAnimationFrame(raf);
      window.clearInterval(decodeTimer);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
      bitmaps.forEach((bitmap) => bitmap?.close());
    };
  }, []);

  useGSAP(
    () => {
      const section = sectionRef.current;
      const hud = hudRef.current;
      if (!section || !hud) return;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced) {
        gsap.set(hud.querySelectorAll("[data-phase]"), { autoAlpha: 0 });
        gsap.set(hud.querySelector("[data-phase='3']"), { autoAlpha: 1 });
        return;
      }

      const phases = hud.querySelectorAll("[data-phase]");
      gsap.set(phases, { autoAlpha: 0, yPercent: 110 });
      gsap.set(phases[0], { autoAlpha: 1, yPercent: 0 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.65,
        },
      });

      tl.to(phases[0], { autoAlpha: 0, yPercent: -110, duration: 0.18 }, 0.18)
        .fromTo(phases[1], { autoAlpha: 0, yPercent: 110 }, { autoAlpha: 1, yPercent: 0, duration: 0.12 }, 0.2)
        .to(phases[1], { autoAlpha: 0, yPercent: -110, duration: 0.18 }, 0.43)
        .fromTo(phases[2], { autoAlpha: 0, yPercent: 110 }, { autoAlpha: 1, yPercent: 0, duration: 0.12 }, 0.45)
        .to(phases[2], { autoAlpha: 0, yPercent: -110, duration: 0.18 }, 0.73)
        .fromTo(phases[3], { autoAlpha: 0, yPercent: 110 }, { autoAlpha: 1, yPercent: 0, duration: 0.12 }, 0.75);
    },
    { scope: sectionRef, dependencies: [locale] },
  );

  useEffect(() => {
    const item = t.sequence.phases[phaseIndexRef.current] ?? t.sequence.phases[0];
    if (phaseBadgeRef.current) phaseBadgeRef.current.textContent = `${item.code} / ${item.name}`;
    if (phaseNoteRef.current) phaseNoteRef.current.textContent = item.note;
  }, [t]);

  const active = t.sequence.phases[0];

  return (
    <section id="cantiere" ref={sectionRef} className="relative h-[560vh] bg-[#061121]">
      <div className="sticky top-0 h-screen overflow-hidden">
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" aria-hidden="true" />
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(6,17,33,0.88)_0%,rgba(6,17,33,0.5)_42%,transparent_72%)] md:bg-[linear-gradient(90deg,rgba(6,17,33,0.82)_0%,rgba(6,17,33,0.42)_38%,transparent_68%)]" />
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(6,17,33,0.72)_0%,rgba(6,17,33,0.28)_28%,transparent_48%,transparent_68%,rgba(6,17,33,0.78)_100%)] md:bg-[linear-gradient(180deg,rgba(6,17,33,0.42)_0%,transparent_24%,transparent_68%,rgba(6,17,33,0.7)_100%)]" />

        <div ref={hudRef} className="relative z-10 flex h-full flex-col justify-between px-5 pb-10 pt-28 md:px-10">
          <div className="site-shell flex items-start justify-between gap-6">
            <div>
              <p className="mono text-[11px] uppercase text-[#8FAAD0]">{t.hero.kicker}</p>
              <h1 className="display mt-4 text-5xl font-extralight tracking-[0.04em] text-white [text-shadow:0_2px_28px_rgba(7,20,38,0.9)] md:text-7xl">
                HMZ S.R.L.
              </h1>
              <div className="relative mt-5 h-[4.6rem] max-w-xl overflow-hidden md:h-[6.4rem]">
                {t.sequence.phases.map((item, index) => (
                  <p
                    key={item.code}
                    data-phase={index}
                    className="display absolute inset-x-0 top-0 text-3xl font-light text-white [text-shadow:0_2px_24px_rgba(7,20,38,0.9)] md:text-5xl"
                  >
                    {item.code} / {item.name}
                  </p>
                ))}
              </div>
              <p ref={phaseNoteRef} className="mt-3 max-w-md text-sm leading-6 text-[#DCE8F8] [text-shadow:0_1px_16px_rgba(7,20,38,0.9)]">
                {active.note}
              </p>
            </div>
            <div className="hidden flex-col items-end gap-4 md:flex">
              <FlagSwitcher />
              <div className="flex items-stretch gap-3">
                <div className="flex flex-col justify-between py-1" aria-hidden="true">
                  {["24.5", "18.0", "12.0", "6.0", "0.0"].map((tick) => (
                    <span key={tick} className="flex items-center gap-2">
                      <span className="mono text-[9px] text-[#8FAAD0]">{tick}</span>
                      <span className="block h-px w-3 bg-white/30" />
                    </span>
                  ))}
                </div>
                <div className="text-right">
                  <p className="mono text-[11px] uppercase text-[#8FAAD0]">{t.sequence.elevation}</p>
                  <p ref={elevationRef} className="mono mt-1 text-3xl text-white">
                    0.0 m
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="site-shell grid gap-4 md:grid-cols-[1fr_auto] md:items-end">
            <div className="max-w-md">
              <p ref={phaseBadgeRef} className="mono text-[11px] text-[#60A5FA]">
                {active.code} / {active.name}
              </p>
              <p className="mono mt-3 text-[11px] uppercase text-[#8FAAD0]">{t.hero.scroll} ↓</p>
            </div>
            <div className="min-w-[220px]">
              <div className="mb-2 flex items-center justify-between">
                <span className="mono text-[11px] uppercase text-[#8FAAD0]">{t.sequence.progress}</span>
                <span ref={percentRef} className="mono text-[12px] text-white">
                  0%
                </span>
              </div>
              <div className="relative h-[3px] overflow-hidden rounded-full bg-white/10">
                <div ref={needleRef} className="h-full bg-[#3B82F6]" style={{ width: "0%" }} />
              </div>
              <p ref={elevationMobileRef} className="mono mt-3 text-right text-sm text-white md:hidden">
                0.0 m
              </p>
              {!ready ? (
                <p className="mono mt-2 text-[10px] uppercase text-[#8FAAD0]">{t.hero.scroll}</p>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
