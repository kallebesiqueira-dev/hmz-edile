"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import Image from "next/image";
import { prefersReducedMotion } from "@/lib/gsap";

const EDGE_LAYERS = 16;
const THICKNESS = 14;

function nearestFront(angle: number) {
  return Math.round(angle / 360) * 360;
}

export function LogoMedallion() {
  const rotorRef = useRef<HTMLDivElement>(null);
  const sheenRef = useRef<HTMLSpanElement>(null);
  const rotation = useRef(0);
  const tilt = useRef(0);
  const hoverYaw = useRef(0);
  const velocity = useRef(0);
  const dragging = useRef(false);
  const hovering = useRef(false);
  const settling = useRef(false);
  const pendingHover = useRef(false);
  const tiltTarget = useRef(0);
  const yawTarget = useRef(0);
  const lastX = useRef(0);
  const lastY = useRef(0);
  const lastT = useRef(0);
  const moved = useRef(0);
  const frame = useRef(0);
  const intro = useRef<{ start: number; from: number; duration: number } | null>(null);
  const hoverSpin = useRef<{ start: number; from: number; to: number; duration: number } | null>(null);
  const introPlayed = useRef(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const [grabbing, setGrabbing] = useState(false);

  const startHoverSpin = (clientX: number) => {
    const node = rootRef.current;
    if (!node || prefersReducedMotion()) return;
    const rect = node.getBoundingClientRect();
    const direction = clientX < rect.left + rect.width / 2 ? 1 : -1;
    const from = rotation.current;
    hoverSpin.current = {
      start: performance.now(),
      from,
      to: nearestFront(from) + 360 * direction,
      duration: 1050,
    };
    settling.current = false;
    velocity.current = 0;
  };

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
        hoverYaw.current += (0 - hoverYaw.current) * Math.min(1, dt * 6);
        if (progress >= 1) {
          rotation.current = intro.current.from + 360;
          intro.current = null;
          if (pendingHover.current && hovering.current) {
            pendingHover.current = false;
            startHoverSpin(lastX.current);
          }
        }
      } else if (hoverSpin.current && !dragging.current) {
        const progress = Math.min(1, (now - hoverSpin.current.start) / hoverSpin.current.duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        rotation.current = hoverSpin.current.from + (hoverSpin.current.to - hoverSpin.current.from) * eased;
        velocity.current = 0;
        if (progress >= 1) {
          rotation.current = hoverSpin.current.to;
          hoverSpin.current = null;
          settling.current = !hovering.current;
        }
      } else if (!dragging.current) {
        if (settling.current) {
          const target = nearestFront(rotation.current);
          rotation.current += (target - rotation.current) * Math.min(1, dt * 5.5);
          velocity.current = 0;
          if (Math.abs(target - rotation.current) < 0.4) {
            rotation.current = target;
            settling.current = false;
          }
        } else {
          rotation.current += velocity.current * dt;
          velocity.current *= Math.pow(0.035, dt);
          if (Math.abs(velocity.current) < 8) velocity.current = 0;
        }
      }

      const tiltGoal = dragging.current ? tilt.current : hovering.current ? tiltTarget.current : 0;
      const yawGoal = dragging.current || !hovering.current ? 0 : yawTarget.current;
      if (!dragging.current) {
        tilt.current += (tiltGoal - tilt.current) * Math.min(1, dt * 8);
        hoverYaw.current += (yawGoal - hoverYaw.current) * Math.min(1, dt * 8);
      }

      const sway =
        !reduce && !dragging.current && !intro.current && !hoverSpin.current && !hovering.current && velocity.current === 0 && !settling.current
          ? Math.sin(now / 1400) * 7
          : 0;
      const rotor = rotorRef.current;
      if (rotor) {
        rotor.style.transform = `rotateX(${tilt.current.toFixed(2)}deg) rotateY(${(rotation.current + hoverYaw.current + sway).toFixed(2)}deg)`;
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

  const onPointerEnter = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || prefersReducedMotion()) return;
    hovering.current = true;
    lastX.current = event.clientX;
    lastY.current = event.clientY;
    lastT.current = performance.now();
    if (intro.current || dragging.current) {
      pendingHover.current = true;
      return;
    }
    startHoverSpin(event.clientX);
  };

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    dragging.current = true;
    intro.current = null;
    hoverSpin.current = null;
    pendingHover.current = false;
    settling.current = false;
    introPlayed.current = true;
    velocity.current = 0;
    moved.current = 0;
    lastX.current = event.clientX;
    lastY.current = event.clientY;
    lastT.current = performance.now();
    setGrabbing(true);
  };

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const now = performance.now();
    if (dragging.current) {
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
      return;
    }

    if (!hovering.current || event.pointerType !== "mouse" || prefersReducedMotion()) return;
    const node = rootRef.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const nx = (event.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const ny = (event.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    yawTarget.current = Math.max(-1, Math.min(1, nx)) * 16;
    tiltTarget.current = Math.max(-1, Math.min(1, -ny)) * 12;

    const dx = event.clientX - lastX.current;
    const dt = Math.max(0.008, (now - lastT.current) / 1000);
    const speed = Math.abs(dx) / dt;
    if (!hoverSpin.current && !intro.current && speed > 420) {
      settling.current = false;
      velocity.current = Math.max(-520, Math.min(520, velocity.current + dx * 7));
    }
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

  const onPointerLeave = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse") return;
    hovering.current = false;
    pendingHover.current = false;
    tiltTarget.current = 0;
    yawTarget.current = 0;
    if (!dragging.current && !intro.current) settling.current = true;
  };

  return (
    <div
      ref={rootRef}
      className={`logo-medallion ${grabbing ? "is-grabbing" : ""}`}
      onPointerEnter={onPointerEnter}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onPointerLeave={onPointerLeave}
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
