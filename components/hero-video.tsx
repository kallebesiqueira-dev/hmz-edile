"use client";

import { useEffect, useRef } from "react";
import { useLanguage } from "@/components/language-provider";
import { whatsappHref } from "@/lib/contact";

const SEAM_SECONDS = 0.35;

type Props = {
  onQuote: () => void;
};

export function HeroVideo({ onQuote }: Props) {
  const { locale, t } = useLanguage();
  const videoRef = useRef<HTMLVideoElement>(null);
  const veilRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    const veil = veilRef.current;
    if (!video || !veil) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0;
    let running = false;

    const setVeil = (amount: number) => {
      veil.style.opacity = String(Math.min(1, Math.max(0, amount)));
    };

    const updateSeam = () => {
      if (!video.duration || Number.isNaN(video.duration)) {
        setVeil(0);
        return;
      }
      const time = video.currentTime;
      const remain = video.duration - time;
      let fade = 0;
      if (time < SEAM_SECONDS) fade = 1 - time / SEAM_SECONDS;
      else if (remain < SEAM_SECONDS) fade = 1 - remain / SEAM_SECONDS;
      setVeil(fade * 0.78);
    };

    const tick = () => {
      if (!running) return;
      updateSeam();
      raf = window.requestAnimationFrame(tick);
    };

    const stopLoop = () => {
      running = false;
      window.cancelAnimationFrame(raf);
    };

    const startLoop = () => {
      if (running || motion.matches || video.paused) return;
      running = true;
      raf = window.requestAnimationFrame(tick);
    };

    const syncMotion = () => {
      if (motion.matches) {
        video.pause();
        video.currentTime = 0;
        stopLoop();
        setVeil(0);
        return;
      }
      const play = video.play();
      if (play) {
        void play.then(startLoop).catch(() => {
          stopLoop();
          setVeil(0);
        });
      } else {
        startLoop();
      }
    };

    const onVisibility = () => {
      if (document.hidden) {
        video.pause();
        stopLoop();
        return;
      }
      syncMotion();
    };

    video.addEventListener("play", startLoop);
    video.addEventListener("pause", stopLoop);
    video.addEventListener("timeupdate", updateSeam);
    document.addEventListener("visibilitychange", onVisibility);
    motion.addEventListener("change", syncMotion);
    syncMotion();

    return () => {
      stopLoop();
      video.removeEventListener("play", startLoop);
      video.removeEventListener("pause", stopLoop);
      video.removeEventListener("timeupdate", updateSeam);
      document.removeEventListener("visibilitychange", onVisibility);
      motion.removeEventListener("change", syncMotion);
    };
  }, []);

  const whatsappMessage =
    locale === "it"
      ? "Buongiorno, vorrei un sopralluogo e un preventivo."
      : "Hello, I would like a site visit and a quote.";

  return (
    <section id="cantiere" className="relative h-[100svh] min-h-[100svh] w-full overflow-hidden bg-[#071426]">
      <video
        ref={videoRef}
        className="absolute inset-0 h-full w-full object-cover"
        src="/video/hero-work.mp4"
        poster="/images/hero-poster.jpg"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
      />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(7,20,38,0.78)_0%,rgba(7,20,38,0.42)_42%,rgba(7,20,38,0.18)_100%)]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-36 bg-[linear-gradient(180deg,rgba(7,20,38,0.62)_0%,transparent_100%)]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[58%] bg-[linear-gradient(180deg,transparent_0%,rgba(7,20,38,0.55)_48%,rgba(7,20,38,0.88)_100%)] md:h-[46%]" />
      <div ref={veilRef} className="pointer-events-none absolute inset-0 bg-[#071426] opacity-0" />

      <div className="relative z-10 flex h-full flex-col justify-end px-5 pb-[max(1.35rem,env(safe-area-inset-bottom))] pt-24 md:justify-end md:px-10 md:pb-16">
        <div className="site-shell max-w-3xl">
          <p className="mono text-[10px] uppercase leading-5 tracking-[0.14em] text-[#DCE8F8] md:text-[11px]">
            {t.hero.kicker}
          </p>
          <h1 className="display mt-3 text-[2.15rem] font-extralight leading-[1.16] tracking-[0.02em] text-white [text-shadow:0_2px_28px_rgba(7,20,38,0.9)] md:mt-4 md:text-6xl">
            {t.hero.title}
          </h1>
          <p className="mt-4 text-base leading-7 text-white md:text-lg">{t.hero.area}</p>
          <p className="mt-1 text-sm leading-6 text-[#DCE8F8] md:text-base">{t.hero.experience}</p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={onQuote}
              className="rounded-full bg-white px-6 py-3 text-sm font-medium text-[#071426]"
            >
              {t.hero.quoteCta}
            </button>
            <a
              href={whatsappHref(whatsappMessage)}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-white/30 bg-[#071426]/35 px-6 py-3 text-center text-sm text-white"
            >
              {t.hero.whatsappCta}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
