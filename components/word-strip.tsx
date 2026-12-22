"use client";

import { useLanguage } from "@/components/language-provider";

export function WordStrip() {
  const { copy } = useLanguage();

  return (
    <section className="word-strip" aria-hidden="true">
      <div className="word-strip-inner" data-slide>
        {copy.wordStrip}
      </div>
    </section>
  );
}
