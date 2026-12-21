"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { useLanguage } from "@/components/language-provider";

const SEAM_SECONDS = 0.35;

export function HeroVideo() {
  const { t } = useLanguage();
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

  return (
    <section id="cantiere" className="relative h-[calc(100svh-1rem)] min-h-[calc(100svh-1rem)] w-full overflow-hidden bg-[#071426] sm:h-[calc(100svh-1.5rem)] sm:min-h-[calc(100svh-1.5rem)] md:h-[calc(100svh-2rem)] md:min-h-[calc(100svh-2rem)] lg:h-[calc(100svh-2.5rem)] lg:min-h-[calc(100svh-2.5rem)]">
      <video
        ref={videoRef}
        className="absolute inset-0 h-full w-full object-cover object-[73%_center] sm:object-[68%_center] md:object-center"
        src="/video/hero-work.mp4"
        poster="/images/hero-poster.jpg"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
      />
      <Image
        src="/images/hero-poster.jpg"
        alt=""
        fill
        sizes="100vw"
        className="hidden object-cover object-[73%_center] sm:object-[68%_center] md:object-center motion-reduce:block"
      />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-[linear-gradient(180deg,rgba(7,20,38,0.38)_0%,transparent_100%)]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-[linear-gradient(180deg,transparent_0%,rgba(7,20,38,0.72)_100%)] sm:h-44" />
      <div ref={veilRef} className="pointer-events-none absolute inset-0 bg-[#071426] opacity-0" />

      <p className="absolute inset-x-4 bottom-20 z-10 text-center text-base leading-[1.2] tracking-[0.03em] text-white [text-shadow:0_2px_18px_rgba(7,20,38,0.92)] sm:inset-x-8 sm:bottom-10 sm:text-xl md:text-2xl">
        {t.hero.signature}
      </p>
    </section>
  );
}
