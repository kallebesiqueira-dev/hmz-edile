"use client";

import { ModalShell } from "@/components/ModalShell";
import { BUSINESS } from "@/lib/contact";

type Props = {
  open: boolean;
  onClose: () => void;
};

export function VideoModal({ open, onClose }: Props) {
  return (
    <ModalShell open={open} title="Guarda un cantiere" onClose={onClose} wide>
      <div className="overflow-hidden rounded-[22px] bg-black">
        {open ? (
          <video
            className="aspect-video w-full"
            controls
            playsInline
            preload="metadata"
            poster={BUSINESS.videoPoster}
          >
            <source src={BUSINESS.videoSrc} type="video/mp4" />
          </video>
        ) : null}
      </div>
      <p className="mt-4 text-[0.92rem] text-[var(--muted)]">
        Ripresa di un lavoro reale di ristrutturazione interna seguito da {BUSINESS.legalName}.
      </p>
    </ModalShell>
  );
}
