"use client";

import Image from "next/image";
import { useLocale } from "@/lib/i18n";

type Props = {
  compact?: boolean;
};

export function BrandLockup({ compact = false }: Props) {
  const { copy } = useLocale();

  if (compact) {
    return (
      <a href="#top" className="inline-flex items-center" aria-label={copy.brandHome}>
        <Image
          src="/images/hmz/hmz-logo-edilizia-finiture.png"
          alt="HMZ Edilizia e Finiture"
          width={758}
          height={632}
          className="h-14 w-auto object-contain md:h-16"
          sizes="180px"
          quality={100}
        />
      </a>
    );
  }

  return (
    <a href="#top" className="inline-flex items-center" aria-label={copy.brandHome}>
      <Image
        src="/images/hmz/hmz-logo-mark.png"
        alt="HMZ"
        width={760}
        height={531}
        priority
        className="h-7 w-auto object-contain md:h-8"
        sizes="64px"
        quality={100}
      />
    </a>
  );
}
