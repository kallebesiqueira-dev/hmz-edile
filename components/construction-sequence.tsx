"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { FlagSwitcher } from "@/components/flag-switcher";
import { useLanguage } from "@/components/language-provider";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const FRAME_COUNT = 121;
const FRAME_PATH = (index: number) =>
  `/frames/construction/frame-${String(index).padStart(3, "0")}.webp`;
const LERP = 0.22;
const STAGE = "#071426";
const LOAD_CONCURRENCY = 10;
const DESKTOP_PIN = 2800;
const MOBILE_PIN = 2200;
const LANDSCAPE_FOCUS_Y = 0.88;
const PORTRAIT_FOCUS_X = 0.58;

type FrameSource = ImageBitmap | HTMLImageElement;

function phaseIndex(progress: number) {
  if (progress < 0.2) return 0;
  if (progress < 0.45) return 1;
  if (progress < 0.75) return 2;
  return 3;
}

function pinDistance() {
  return window.innerWidth >= 768 ? DESKTOP_PIN : MOBILE_PIN;
}

function sourceSize(source: FrameSource) {
  if (source instanceof HTMLImageElement) {
    return {
      sw: source.naturalWidth || source.width || 1280,
      sh: source.naturalHeight || source.height || 720,
    };
  }
  return { sw: source.width, sh: source.height };
}

async function decodeFrame(index: number): Promise<FrameSource> {
  const url = FRAME_PATH(index + 1);
  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`Frame ${index + 1} failed`);
    const blob = await response.blob();
    if (typeof createImageBitmap === "function") {
      return await createImageBitmap(blob);
    }
  } catch {
    // Fall through to HTMLImageElement decoding.
  }

  const image = new Image();
  image.decoding = "async";
  image.src = url;
  if (typeof image.decode === "function") {
    await image.decode();
  } else {
    await new Promise<void>((resolve, reject) => {
      image.onload = () => resolve();
      image.onerror = () => reject(new Error(`Frame ${index + 1} failed`));
    });
  }
  return image;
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
  const framesRef = useRef<Array<FrameSource | null>>(Array.from({ length: FRAME_COUNT }, () => null));
  const targetFrameRef = useRef(0);
  const currentFrameRef = useRef(0);
  const phasesRef = useRef(t.sequence.phases);
  const phaseIndexRef = useRef(0);
  phasesRef.current = t.sequence.phases;

  useEffect(() => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    const hud = hudRef.current;
    if (!canvas || !section || !hud) return;

    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const frames = framesRef.current;
    let raf = 0;
    let disposed = false;
    let lastDrawn = -1;
    let lastPhase = -1;
    let dirty = true;
    let cssWidth = 0;
    let cssHeight = 0;
    let refreshTimer = 0;
    let running = false;
    let heroVisible = true;

    const syncCanvasSize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const nextWidth = Math.max(1, canvas.clientWidth || section.clientWidth || window.innerWidth);
      const nextHeight = Math.max(1, canvas.clientHeight || section.clientHeight || window.innerHeight);
      const storeWidth = Math.max(1, Math.round(nextWidth * dpr));
      const storeHeight = Math.max(1, Math.round(nextHeight * dpr));
      const sizeChanged = canvas.width !== storeWidth || canvas.height !== storeHeight;
      cssWidth = nextWidth;
      cssHeight = nextHeight;
      if (sizeChanged) {
        canvas.width = storeWidth;
        canvas.height = storeHeight;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      dirty = true;
      return sizeChanged;
    };

    const nearestSource = (index: number): FrameSource | null => {
      if (frames[index]) return frames[index];
      for (let offset = 1; offset < FRAME_COUNT; offset += 1) {
        const before = index - offset;
        const after = index + offset;
        if (before >= 0 && frames[before]) return frames[before];
        if (after < FRAME_COUNT && frames[after]) return frames[after];
      }
      return null;
    };

    const drawVignette = () => {
      const top = ctx.createLinearGradient(0, 0, 0, cssHeight * 0.22);
      top.addColorStop(0, "rgba(7, 20, 38, 0.5)");
      top.addColorStop(1, "rgba(7, 20, 38, 0)");
      ctx.fillStyle = top;
      ctx.fillRect(0, 0, cssWidth, cssHeight * 0.22);

      const bottom = ctx.createLinearGradient(0, cssHeight * 0.62, 0, cssHeight);
      bottom.addColorStop(0, "rgba(7, 20, 38, 0)");
      bottom.addColorStop(1, "rgba(7, 20, 38, 0.72)");
      ctx.fillStyle = bottom;
      ctx.fillRect(0, cssHeight * 0.62, cssWidth, cssHeight * 0.38);
    };

    const paint = (frameIndex: number) => {
      const source = nearestSource(frameIndex);
      ctx.fillStyle = STAGE;
      ctx.fillRect(0, 0, cssWidth, cssHeight);
      if (!source) return;

      const { sw, sh } = sourceSize(source);
      const scale = Math.max(cssWidth / sw, cssHeight / sh);
      const dw = sw * scale;
      const dh = sh * scale;
      const portrait = cssHeight / cssWidth > 1.05;
      const focusX = portrait ? PORTRAIT_FOCUS_X : 0.5;
      let dx = cssWidth * 0.5 - focusX * dw;
      dx = Math.min(0, Math.max(cssWidth - dw, dx));

      const overflowY = dh - cssHeight;
      let dy = 0;
      if (overflowY <= 0.5) {
        dy = cssHeight - dh;
      } else if (portrait) {
        dy = (cssHeight - dh) / 2;
      } else {
        dy = -overflowY * LANDSCAPE_FOCUS_Y;
      }

      ctx.drawImage(source, dx, dy, dw, dh);
      drawVignette();
    };

    const updateHud = (progress: number) => {
      const elevation = `${(progress * 24.5).toFixed(1)} m`;
      const percent = Math.round(progress * 100);
      if (elevationRef.current) elevationRef.current.textContent = elevation;
      if (elevationMobileRef.current) elevationMobileRef.current.textContent = elevation;
      if (percentRef.current) percentRef.current.textContent = `${percent}%`;
      if (needleRef.current) needleRef.current.style.width = `${percent}%`;

      const nextPhase = phaseIndex(progress);
      if (nextPhase === lastPhase) return;
      lastPhase = nextPhase;
      phaseIndexRef.current = nextPhase;
      const item = phasesRef.current[nextPhase];
      if (phaseBadgeRef.current) phaseBadgeRef.current.textContent = `${item.code} / ${item.name}`;
      if (phaseNoteRef.current) phaseNoteRef.current.textContent = item.note;

      const nodes = hud.querySelectorAll<HTMLElement>("[data-phase]");
      nodes.forEach((node, index) => {
        const active = index === nextPhase;
        gsap.to(node, {
          autoAlpha: active ? 1 : 0,
          yPercent: active ? 0 : index < nextPhase ? -110 : 110,
          duration: reduced ? 0 : 0.42,
          ease: "power3.out",
          overwrite: true,
        });
      });
    };

    const currentRounded = () =>
      Math.max(0, Math.min(FRAME_COUNT - 1, Math.round(currentFrameRef.current)));

    const redrawNow = () => {
      syncCanvasSize();
      paint(currentRounded());
      lastDrawn = currentRounded();
      dirty = false;
    };

    const scheduleRefresh = () => {
      window.clearTimeout(refreshTimer);
      refreshTimer = window.setTimeout(() => {
        if (!disposed) ScrollTrigger.refresh();
      }, 120);
    };

    const startLoop = () => {
      if (disposed || running || !heroVisible || document.hidden) return;
      running = true;
      raf = window.requestAnimationFrame(tick);
    };

    const stopLoop = () => {
      running = false;
      window.cancelAnimationFrame(raf);
    };

    const onViewportChange = () => {
      redrawNow();
    };

    const onWindowResize = () => {
      redrawNow();
      scheduleRefresh();
    };

    const tick = () => {
      if (disposed || !running) return;
      const target = reduced ? FRAME_COUNT - 1 : targetFrameRef.current;
      currentFrameRef.current += (target - currentFrameRef.current) * (reduced ? 1 : LERP);
      if (Math.abs(target - currentFrameRef.current) < 0.001) {
        currentFrameRef.current = target;
      }

      if (canvas.clientWidth !== cssWidth || canvas.clientHeight !== cssHeight) {
        syncCanvasSize();
      }

      const rounded = currentRounded();
      if (dirty || rounded !== lastDrawn) {
        paint(rounded);
        lastDrawn = rounded;
        dirty = false;
      }

      const progress = FRAME_COUNT <= 1 ? 0 : currentFrameRef.current / (FRAME_COUNT - 1);
      updateHud(progress);
      raf = window.requestAnimationFrame(tick);
    };

    const loadAll = async () => {
      try {
        frames[0] = await decodeFrame(0);
      } catch {
        frames[0] = null;
      }
      if (disposed) {
        if (frames[0] instanceof ImageBitmap) frames[0].close();
        frames[0] = null;
        return;
      }
      dirty = true;

      const remaining = Array.from({ length: FRAME_COUNT - 1 }, (_, index) => index + 1);
      const yieldToMain = () =>
        new Promise<void>((resolve) => {
          if (typeof window.requestIdleCallback === "function") {
            window.requestIdleCallback(() => resolve(), { timeout: 140 });
          } else {
            window.setTimeout(() => resolve(), 16);
          }
        });

      for (let start = 0; start < remaining.length; start += LOAD_CONCURRENCY) {
        if (disposed) return;
        if (start > 0) await yieldToMain();
        const batch = remaining.slice(start, start + LOAD_CONCURRENCY);
        const decoded = await Promise.all(
          batch.map(async (index) => {
            try {
              return [index, await decodeFrame(index)] as const;
            } catch {
              return [index, null] as const;
            }
          }),
        );
        if (disposed) {
          decoded.forEach(([, source]) => {
            if (source instanceof ImageBitmap) source.close();
          });
          return;
        }
        decoded.forEach(([index, source]) => {
          frames[index] = source;
        });
        dirty = true;
      }
    };

    syncCanvasSize();
    const observer = new ResizeObserver(() => {
      onViewportChange();
    });
    observer.observe(canvas);
    observer.observe(section);
    window.addEventListener("resize", onWindowResize);
    window.visualViewport?.addEventListener("resize", onWindowResize);

    const visibility = new IntersectionObserver(
      ([entry]) => {
        heroVisible = Boolean(entry?.isIntersecting);
        if (heroVisible) startLoop();
        else stopLoop();
      },
      { threshold: 0.01 },
    );
    visibility.observe(section);

    const onDocumentVisibility = () => {
      if (document.hidden) stopLoop();
      else startLoop();
    };
    document.addEventListener("visibilitychange", onDocumentVisibility);

    if (reduced) {
      targetFrameRef.current = FRAME_COUNT - 1;
      currentFrameRef.current = FRAME_COUNT - 1;
    }

    void loadAll();
    startLoop();

    return () => {
      disposed = true;
      stopLoop();
      window.clearTimeout(refreshTimer);
      observer.disconnect();
      visibility.disconnect();
      document.removeEventListener("visibilitychange", onDocumentVisibility);
      window.removeEventListener("resize", onWindowResize);
      window.visualViewport?.removeEventListener("resize", onWindowResize);
      frames.forEach((source, index) => {
        if (source instanceof ImageBitmap) source.close();
        frames[index] = null;
      });
    };
  }, []);

  useGSAP(
    () => {
      const section = sectionRef.current;
      const hud = hudRef.current;
      if (!section || !hud) return;
      const phases = hud.querySelectorAll("[data-phase]");
      gsap.set(phases, { autoAlpha: 0, yPercent: 110 });
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      gsap.set(phases[reduced ? phases.length - 1 : 0], { autoAlpha: 1, yPercent: 0 });

      ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: () => `+=${pinDistance()}`,
        pin: true,
        pinSpacing: true,
        scrub: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          targetFrameRef.current = reduced ? FRAME_COUNT - 1 : self.progress * (FRAME_COUNT - 1);
        },
        onRefresh: () => {
          const canvas = canvasRef.current;
          if (!canvas) return;
          canvas.style.width = "100%";
          canvas.style.height = "100%";
        },
      });
      ScrollTrigger.refresh();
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
    <section id="cantiere" ref={sectionRef} className="relative h-[100dvh] min-h-[100svh] w-full overflow-hidden bg-[#071426]">
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(7,20,38,0.62)_0%,rgba(7,20,38,0.22)_36%,transparent_64%)] md:bg-[linear-gradient(90deg,rgba(7,20,38,0.55)_0%,rgba(7,20,38,0.18)_32%,transparent_58%)]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-[linear-gradient(180deg,rgba(7,20,38,0.5)_0%,transparent_100%)]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[42%] bg-[linear-gradient(180deg,transparent_0%,rgba(7,20,38,0.55)_58%,rgba(7,20,38,0.88)_100%)] md:hidden" />

      <div ref={hudRef} className="relative z-10 flex h-full flex-col justify-between px-5 pb-[max(1.1rem,env(safe-area-inset-bottom))] pt-24 md:px-10 md:pb-10 md:pt-28">
        <div className="site-shell flex items-start justify-between gap-6">
          <div className="max-w-[min(100%,36rem)]">
            <p className="mono text-[10px] uppercase leading-4 text-[#8FAAD0] md:text-[11px]">{t.hero.kicker}</p>
            <h1 className="display mt-3 text-[2.6rem] font-extralight leading-[1.16] tracking-[0.04em] text-white [text-shadow:0_2px_28px_rgba(7,20,38,0.9)] md:mt-4 md:text-7xl">
              HMZ S.R.L.
            </h1>
            <div className="relative mt-4 h-[4.4rem] max-w-xl overflow-hidden pb-[0.18em] pt-[0.08em] md:mt-5 md:h-[7.4rem]">
              {t.sequence.phases.map((item, index) => (
                <p
                  key={item.code}
                  data-phase={index}
                  className="display absolute inset-x-0 top-0 text-[1.7rem] font-light leading-[1.16] text-white [text-shadow:0_2px_24px_rgba(7,20,38,0.9)] md:text-5xl"
                >
                  {item.code} / {item.name}
                </p>
              ))}
            </div>
            <p ref={phaseNoteRef} className="mt-2 max-w-md text-sm leading-6 text-[#DCE8F8] [text-shadow:0_1px_16px_rgba(7,20,38,0.9)] md:mt-3">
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

        <div className="site-shell grid gap-3 md:grid-cols-[1fr_auto] md:items-end md:gap-4">
          <div className="max-w-md">
            <p ref={phaseBadgeRef} className="mono text-[11px] text-[#60A5FA]">
              {active.code} / {active.name}
            </p>
            <p className="mono mt-2 text-[11px] uppercase text-[#8FAAD0] md:mt-3">{t.hero.scroll} ↓</p>
          </div>
          <div className="min-w-0 md:min-w-[220px]">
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
          </div>
        </div>
      </div>
    </section>
  );
}
