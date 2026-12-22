"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import Image from "next/image";
import { prefersReducedMotion } from "@/lib/gsap";

const EDGE_LAYERS = 16;
const THICKNESS = 14;

export function LogoMedallion() {
  const rotorRef = useRef<HTMLDivElement>(null);
  const sheenRef = useRef<HTMLSpanElement>(null);
  const rotation = useRef(0);
  const tilt = useRef(0);
  const velocity = useRef(0);
  const dragging = useRef(false);
  const lastX = useRef(0);
  const lastY = useRef(0);
  const lastT = useRef(0);
  const moved = useRef(0);
  const frame = useRef(0);
  const intro = useRef<{ start: number; from: number; duration: number } | null>(null);
  const introPlayed = useRef(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const [grabbing, setGrabbing] = useState(false);

  useEffect(() => {
    const reduce = prefersReducedMotion();
    let last = performance.now();

    const paint = (now: number) => {
      const dt = Math.min(0.032, (now - last) / 1000);
      last = now;

      if (intro.current && !dragging.current) {
        const progress = Math.min(1, (now - intro.current.start) / intro.current.duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        rotation.current = intro.current.from + 360 * eased;
        velocity.current = 0;
        tilt.current += (0 - tilt.current) * Math.min(1, dt * 6);
        if (progress >= 1) {
          rotation.current = intro.current.from + 360;
          intro.current = null;
        }
      } else if (!dragging.current) {
        rotation.current += velocity.current * dt;
        velocity.current *= Math.pow(0.035, dt);
        if (Math.abs(velocity.current) < 8) velocity.current = 0;
        tilt.current += (0 - tilt.current) * Math.min(1, dt * 6);
      }

      const sway =
        !reduce && !dragging.current && !intro.current && velocity.current === 0 ? Math.sin(now / 1400) * 7 : 0;
      const rotor = rotorRef.current;
      if (rotor) {
        rotor.style.transform = `rotateX(${tilt.current.toFixed(2)}deg) rotateY(${(rotation.current + sway).toFixed(2)}deg)`;
      }
      const sheen = sheenRef.current;
      if (sheen) {
        const shift = ((rotation.current % 360) + 360) % 360;
        sheen.style.background = `radial-gradient(circle at ${28 + Math.sin((shift * Math.PI) / 180) * 22}% ${24 + Math.cos((shift * Math.PI) / 180) * 16}%, rgba(255,255,255,0.55), rgba(255,255,255,0) 42%)`;
      }
      frame.current = requestAnimationFrame(paint);
    };

    frame.current = requestAnimationFrame(paint);
    return () => cancelAnimationFrame(frame.current);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const node = rootRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (introPlayed.current || dragging.current) return;
        if (!entries.some((entry) => entry.isIntersecting && entry.intersectionRatio >= 0.55)) return;
        introPlayed.current = true;
        intro.current = { start: performance.now(), from: rotation.current, duration: 2100 };
        velocity.current = 0;
      },
      { threshold: [0.55] },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    dragging.current = true;
    intro.current = null;
    introPlayed.current = true;
    velocity.current = 0;
    moved.current = 0;
    lastX.current = event.clientX;
    lastY.current = event.clientY;
    lastT.current = performance.now();
    setGrabbing(true);
  };

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!dragging.current) return;
    const now = performance.now();
    const dx = event.clientX - lastX.current;
    const dy = event.clientY - lastY.current;
    const dt = Math.max(0.008, (now - lastT.current) / 1000);
    rotation.current += dx * 0.55;
    tilt.current = Math.max(-14, Math.min(14, tilt.current - dy * 0.12));
    velocity.current = (dx * 0.55) / dt;
    moved.current += Math.abs(dx) + Math.abs(dy);
    lastX.current = event.clientX;
    lastY.current = event.clientY;
    lastT.current = now;
  };

  const endDrag = (event: PointerEvent<HTMLDivElement>) => {
    if (!dragging.current) return;
    dragging.current = false;
    setGrabbing(false);
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    if (moved.current < 6) velocity.current = 420;
    else velocity.current = Math.max(-980, Math.min(980, velocity.current));
  };

  return (
    <div
      ref={rootRef}
      className={`logo-medallion ${grabbing ? "is-grabbing" : ""}`}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      role="img"
      aria-label="Logo HMZ, trascina per ruotare"
    >
      <div ref={rotorRef} className="logo-medallion-rotor">
        {Array.from({ length: EDGE_LAYERS }, (_, index) => {
          const z = -THICKNESS / 2 + (THICKNESS * index) / (EDGE_LAYERS - 1);
          return <span key={index} className="logo-medallion-edge" style={{ transform: `translateZ(${z.toFixed(2)}px)` }} />;
        })}
        <span className="logo-medallion-face logo-medallion-front">
          <Image
            src="/images/hmz/hmz-logo-yellow-badge.jpg"
            alt=""
            width={1254}
            height={1254}
            className="logo-medallion-image"
            sizes="160px"
            quality={100}
            draggable={false}
          />
          <span ref={sheenRef} className="logo-medallion-sheen" />
        </span>
        <span className="logo-medallion-face logo-medallion-back">
          <span className="logo-medallion-back-mark">HMZ</span>
          <span className="logo-medallion-back-meta">Milano · Dal 2015</span>
        </span>
      </div>
    </div>
  );
}
