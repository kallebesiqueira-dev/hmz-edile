"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { CAROUSEL_ITEMS } from "@/data/projects";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { useLocale } from "@/lib/i18n";

const PHOTO_SIZE: Record<string, { width: number; height: number }> = {
  "/images/hmz/hmz-project-wall-01.webp": { width: 1672, height: 941 },
  "/images/hmz/hmz-hero-cantiere-01.webp": { width: 1672, height: 941 },
  "/images/hmz/hmz-cartongesso-01.webp": { width: 1448, height: 1086 },
  "/images/hmz/hmz-bagno-01.webp": { width: 1448, height: 1086 },
  "/images/hmz/hmz-detail-wall-01.webp": { width: 1254, height: 1254 },
  "/images/hmz/hmz-project-ceiling-02.webp": { width: 1672, height: 941 },
  "/images/hmz/hmz-project-interior-03.webp": { width: 1672, height: 941 },
  "/images/hmz/hmz-isolamento-01.webp": { width: 1448, height: 1086 },
  "/images/hmz/hmz-finiture-01.webp": { width: 1448, height: 1086 },
};

type Props = {
  index: number | null;
  onClose: () => void;
  onIndex: (index: number) => void;
};

function curtainPath(side: number) {
  return `inset(0% ${side}% 0% ${side}% round 16px)`;
}

function wipePath(hidden: number, goingNext: boolean) {
  return goingNext
    ? `inset(0% 0% 0% ${hidden}% round 16px)`
    : `inset(0% ${hidden}% 0% 0% round 16px)`;
}

function setClip(node: HTMLElement, value: string) {
  node.style.clipPath = value;
}

function photoSize(src: string) {
  return PHOTO_SIZE[src] ?? { width: 1600, height: 1200 };
}

function fittedSize(src: string) {
  const natural = photoSize(src);
  const mobile = window.matchMedia("(max-width: 980px)").matches;
  const maxW = window.innerWidth * 0.9;
  const maxH = window.innerHeight * (mobile ? 0.68 : 0.78);
  const scale = Math.min(maxW / natural.width, maxH / natural.height);
  return {
    width: Math.round(natural.width * scale),
    height: Math.round(natural.height * scale),
  };
}

function preloadAround(index: number) {
  const total = CAROUSEL_ITEMS.length;
  [index, (index + 1) % total, (index - 1 + total) % total].forEach((itemIndex) => {
    const image = new window.Image();
    image.src = CAROUSEL_ITEMS[itemIndex].src;
  });
}

export function PhotoLightbox({ index, onClose, onIndex }: Props) {
  const { copy } = useLocale();
  const [present, setPresent] = useState(index !== null);
  const [visibleIndex, setVisibleIndex] = useState(index ?? 0);
  const [incomingIndex, setIncomingIndex] = useState<number | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const metaRef = useRef<HTMLDivElement>(null);
  const timeline = useRef<gsap.core.Timeline | null>(null);
  const swipeX = useRef<number | null>(null);
  const visibleRef = useRef(visibleIndex);
  const closing = useRef(false);
  const opened = useRef(false);
  const item = CAROUSEL_ITEMS[visibleIndex];
  const incoming = incomingIndex === null ? null : CAROUSEL_ITEMS[incomingIndex];
  const captionIndex = incomingIndex ?? visibleIndex;
  const captionCopy = copy.works.items[captionIndex] ?? copy.works.items[0];
  const itemCopy = copy.works.items[visibleIndex] ?? copy.works.items[0];
  const incomingCopy = incomingIndex === null ? null : (copy.works.items[incomingIndex] ?? copy.works.items[0]);
  const total = String(CAROUSEL_ITEMS.length).padStart(2, "0");
  const current = String(captionIndex + 1).padStart(2, "0");

  visibleRef.current = visibleIndex;

  useEffect(() => {
    if (index !== null) {
      closing.current = false;
      setPresent(true);
      preloadAround(index);
      if (!present) {
        setVisibleIndex(index);
        setIncomingIndex(null);
      }
      return;
    }
    if (!present || closing.current) return;
    closing.current = true;
    const root = rootRef.current;
    const frame = frameRef.current;
    const meta = metaRef.current;
    const image = frame?.querySelector("img");
    timeline.current?.kill();
    if (prefersReducedMotion() || !root || !frame) {
      setPresent(false);
      closing.current = false;
      opened.current = false;
      return;
    }
    timeline.current = gsap.timeline({
      defaults: { ease: "power2.inOut" },
      onComplete: () => {
        setPresent(false);
        setIncomingIndex(null);
        closing.current = false;
        opened.current = false;
      },
    });
    const curtain = { side: 0 };
    timeline.current
      .to(meta, { autoAlpha: 0, y: 8, duration: 0.28 }, 0)
      .to(image ?? frame, { scale: 1.04, duration: 0.45 }, 0)
      .to(
        curtain,
        {
          side: 50,
          duration: 0.45,
          ease: "power2.inOut",
          onUpdate: () => setClip(frame, curtainPath(curtain.side)),
        },
        0,
      )
      .to(
        root,
        {
          autoAlpha: 0,
          backgroundColor: "rgba(10, 10, 10, 0)",
          backdropFilter: "blur(0px)",
          duration: 0.45,
        },
        0,
      );
  }, [index, present]);

  useLayoutEffect(() => {
    if (!present || index === null) return;
    const root = rootRef.current;
    const frame = frameRef.current;
    const meta = metaRef.current;
    if (!root || !frame || !meta) return;

    const size = fittedSize(CAROUSEL_ITEMS[index].src);
    const image = frame.querySelector<HTMLElement>("[data-photo-current] img");

    if (prefersReducedMotion()) {
      gsap.set(root, { autoAlpha: 1, backgroundColor: "rgba(10, 10, 10, 0.9)", backdropFilter: "blur(26px)" });
      gsap.set(frame, { width: size.width, height: size.height });
      setClip(frame, curtainPath(0));
      gsap.set(meta, { autoAlpha: 1, y: 0 });
      if (image) gsap.set(image, { scale: 1 });
      setVisibleIndex(index);
      setIncomingIndex(null);
      opened.current = true;
      return;
    }

    if (opened.current && visibleRef.current === index && incomingIndex === null) {
      gsap.set(frame, { width: size.width, height: size.height });
      return;
    }

    if (opened.current && visibleRef.current !== index && !closing.current) {
      setIncomingIndex(index);
      return;
    }

    if (opened.current) return;

    timeline.current?.kill();
    gsap.set(frame, { width: size.width, height: size.height });
    setClip(frame, curtainPath(50));
    gsap.set(meta, { autoAlpha: 0, y: 10 });
    if (image) gsap.set(image, { scale: 1.06 });
    const curtain = { side: 50 };
    timeline.current = gsap.timeline({ defaults: { ease: "power3.out" } });
    timeline.current
      .fromTo(
        root,
        { autoAlpha: 0, backgroundColor: "rgba(10, 10, 10, 0)", backdropFilter: "blur(0px)" },
        { autoAlpha: 1, backgroundColor: "rgba(10, 10, 10, 0.9)", backdropFilter: "blur(26px)", duration: 0.45, ease: "power2.out" },
        0,
      )
      .to(
        curtain,
        {
          side: 0,
          duration: 0.8,
          ease: "power3.out",
          onUpdate: () => setClip(frame, curtainPath(curtain.side)),
        },
        0.04,
      )
      .to(image ?? frame, { scale: 1, duration: 0.8 }, 0.04)
      .to(meta, { autoAlpha: 1, y: 0, duration: 0.5, ease: "power2.out" }, 0.32)
      .add(() => {
        opened.current = true;
      });
  }, [incomingIndex, index, present]);

  useEffect(() => {
    if (incomingIndex === null || !present) return;
    const frame = frameRef.current;
    const meta = metaRef.current;
    const nextLayer = frame?.querySelector<HTMLElement>("[data-photo-incoming]");
    const nextImage = nextLayer?.querySelector("img");
    if (!frame || !meta || !nextLayer) return;

    const from = visibleRef.current;
    const forward = (incomingIndex - from + CAROUSEL_ITEMS.length) % CAROUSEL_ITEMS.length;
    const backward = (from - incomingIndex + CAROUSEL_ITEMS.length) % CAROUSEL_ITEMS.length;
    const goingNext = forward <= backward;
    const size = fittedSize(CAROUSEL_ITEMS[incomingIndex].src);

    timeline.current?.kill();
    if (prefersReducedMotion()) {
      setVisibleIndex(incomingIndex);
      setIncomingIndex(null);
      return;
    }

    const wipe = { hidden: 100 };
    setClip(nextLayer, wipePath(100, goingNext));
    gsap.set(nextLayer, { autoAlpha: 1 });
    if (nextImage) gsap.set(nextImage, { scale: 1.04 });

    timeline.current = gsap.timeline({
      defaults: { ease: "power3.out" },
      onComplete: () => {
        setVisibleIndex(incomingIndex);
        setIncomingIndex(null);
      },
    });
    timeline.current
      .to(meta, { autoAlpha: 0, y: 6, duration: 0.22, ease: "power2.in" }, 0)
      .to(frame, { width: size.width, height: size.height, duration: 0.7 }, 0)
      .to(
        wipe,
        {
          hidden: 0,
          duration: 0.72,
          ease: "power3.out",
          onUpdate: () => setClip(nextLayer, wipePath(wipe.hidden, goingNext)),
        },
        0,
      )
      .to(nextImage ?? nextLayer, { scale: 1, duration: 0.72 }, 0)
      .to(meta, { autoAlpha: 1, y: 0, duration: 0.36, ease: "power2.out" }, 0.34);
  }, [incomingIndex, present]);

  useEffect(() => {
    if (!present) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") onIndex((visibleRef.current + 1) % CAROUSEL_ITEMS.length);
      if (event.key === "ArrowLeft") onIndex((visibleRef.current - 1 + CAROUSEL_ITEMS.length) % CAROUSEL_ITEMS.length);
    };
    const onResize = () => {
      const frame = frameRef.current;
      if (!frame) return;
      const size = fittedSize(CAROUSEL_ITEMS[visibleRef.current].src);
      gsap.set(frame, { width: size.width, height: size.height });
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
      document.body.style.overflow = previous;
    };
  }, [onClose, onIndex, present]);

  useEffect(() => {
    return () => {
      timeline.current?.kill();
    };
  }, []);

  if (!present || !item) return null;

  const go = (next: number) => onIndex((next + CAROUSEL_ITEMS.length) % CAROUSEL_ITEMS.length);
  const size = photoSize(item.src);
  const incomingSize = incoming ? photoSize(incoming.src) : null;

  return (
    <div ref={rootRef} className="photo-lightbox" onClick={onClose} role="presentation">
      <button type="button" className="photo-lightbox-close" onClick={onClose} aria-label={copy.lightbox.close}>
        <X className="h-4 w-4" />
      </button>
      <button
        type="button"
        className="photo-lightbox-nav photo-lightbox-prev"
        aria-label={copy.lightbox.previous}
        onClick={(event) => {
          event.stopPropagation();
          go(visibleIndex - 1);
        }}
      >
        <ArrowLeft className="h-4 w-4" />
      </button>
      <div
        className="photo-lightbox-stage"
        role="dialog"
        aria-modal="true"
        aria-label={captionCopy.alt}
        onClick={(event) => event.stopPropagation()}
        onPointerDown={(event) => {
          swipeX.current = event.clientX;
        }}
        onPointerUp={(event) => {
          if (swipeX.current === null) return;
          const delta = event.clientX - swipeX.current;
          swipeX.current = null;
          if (Math.abs(delta) < 48) return;
          go(delta < 0 ? visibleIndex + 1 : visibleIndex - 1);
        }}
      >
        <div ref={frameRef} className="photo-lightbox-frame">
          <div className="photo-lightbox-layer" data-photo-current>
            <Image src={item.src} alt={itemCopy.alt} width={size.width} height={size.height} sizes="90vw" priority />
          </div>
          {incoming && incomingSize ? (
            <div className="photo-lightbox-layer photo-lightbox-layer-incoming" data-photo-incoming>
              <Image
                src={incoming.src}
                alt={incomingCopy?.alt ?? incoming.alt}
                width={incomingSize.width}
                height={incomingSize.height}
                sizes="90vw"
                priority
              />
            </div>
          ) : null}
        </div>
        <div ref={metaRef} className="photo-lightbox-meta">
          <p className="photo-lightbox-index">
            {current} / {total}
          </p>
          <p className="photo-lightbox-title">{captionCopy.title}</p>
          <p className="photo-lightbox-caption">{captionCopy.subtitle}</p>
        </div>
      </div>
      <button
        type="button"
        className="photo-lightbox-nav photo-lightbox-next"
        aria-label={copy.lightbox.next}
        onClick={(event) => {
          event.stopPropagation();
          go(visibleIndex + 1);
        }}
      >
        <ArrowRight className="h-4 w-4" />
      </button>
    </div>
  );
}
