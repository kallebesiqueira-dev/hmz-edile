"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import { useLanguage } from "@/components/language-provider";
import { assistantWhatsappText, matchAssistantTopic, type AssistantChip, type AssistantTopic } from "@/lib/assistant";
import { whatsappHref } from "@/lib/contact";

const TOPICS: AssistantChip[] = ["services", "area", "experience", "quote", "contact"];

export function AssistantWidget() {
  const { locale, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState("");
  const [topic, setTopic] = useState<AssistantTopic>("fallback");
  const [context, setContext] = useState("");

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const answer = t.assistant.answers[topic];
  const whatsapp = useMemo(
    () => whatsappHref(assistantWhatsappText(locale, context || answer)),
    [answer, context, locale],
  );

  function ask(nextTopic: AssistantTopic, nextContext: string) {
    setTopic(nextTopic);
    setContext(nextContext);
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    const question = draft.trim();
    if (!question) return;
    ask(matchAssistantTopic(question), question);
    setDraft("");
  }

  return (
    <div className="fixed right-4 bottom-4 z-50 sm:right-6 sm:bottom-6">
      {open ? (
        <div
          className="mb-3 w-[calc(100vw-2rem)] max-w-[340px] rounded-[24px] border border-white/14 bg-[#0B1E38] p-4 text-[#DCE8F8] shadow-[0_18px_50px_rgba(0,0,0,0.45)]"
          role="dialog"
          aria-label={t.assistant.title}
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="mono text-[10px] uppercase tracking-[0.14em] text-[#8FAAD0]">{t.assistant.kicker}</p>
              <p className="display mt-1 text-lg leading-[1.16] text-white">{t.assistant.title}</p>
            </div>
            <button type="button" onClick={() => setOpen(false)} className="mono text-[11px] uppercase text-white">
              {t.assistant.close}
            </button>
          </div>

          <p className="mt-3 text-sm leading-6 text-[#DCE8F8]">{answer}</p>

          <div className="mt-3 flex flex-wrap gap-2">
            {TOPICS.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => ask(item, t.assistant.chips[item])}
                className={`rounded-full border px-3 py-1.5 text-left text-[11px] leading-4 ${
                  topic === item ? "border-[#60A5FA] bg-[#10294C] text-white" : "border-white/14 bg-[#071426] text-[#DCE8F8]"
                }`}
              >
                {t.assistant.chips[item]}
              </button>
            ))}
          </div>

          <form className="mt-3 flex gap-2" onSubmit={onSubmit}>
            <input
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              placeholder={t.assistant.placeholder}
              aria-label={t.assistant.placeholder}
              className="min-w-0 flex-1 rounded-full border border-white/14 bg-[#071426] px-3 py-2 text-sm text-white outline-none focus:border-[#60A5FA]"
            />
            <button type="submit" className="rounded-full bg-white px-3 py-2 text-xs font-medium text-[#071426]">
              {t.assistant.send}
            </button>
          </form>

          <a
            href={whatsapp}
            target="_blank"
            rel="noreferrer"
            className="mt-3 block rounded-full bg-white px-4 py-2.5 text-center text-sm font-medium !text-[#071426]"
          >
            {t.assistant.whatsapp}
          </a>
        </div>
      ) : null}

      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-label={open ? t.assistant.close : t.assistant.open}
        className="ml-auto flex items-center gap-2 rounded-full border border-white/14 bg-[#0B1E38] px-3.5 py-2.5 text-xs text-white shadow-[0_12px_30px_rgba(0,0,0,0.4)]"
      >
        <span className="h-2 w-2 rounded-full bg-[#60A5FA]" />
        {t.assistant.button}
      </button>
    </div>
  );
}
