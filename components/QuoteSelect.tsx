"use client";

import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ChevronDown } from "lucide-react";

type Option = {
  id: string;
  label: string;
};

type Props = {
  label: string;
  value: string;
  options: readonly Option[];
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onChange: (value: string) => void;
};

type MenuBox = {
  top: number;
  left: number;
  width: number;
  maxHeight: number;
  placement: "down" | "up";
};

export function QuoteSelect({ label, value, options, open, onOpenChange, onChange }: Props) {
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const listId = useId();
  const [menuBox, setMenuBox] = useState<MenuBox | null>(null);
  const selected = options.find((option) => option.id === value)?.label ?? value;

  useEffect(() => {
    if (!open) {
      setMenuBox(null);
      return;
    }

    const update = () => {
      const trigger = triggerRef.current;
      if (!trigger) return;
      const rect = trigger.getBoundingClientRect();
      const gap = 6;
      const spaceBelow = window.innerHeight - rect.bottom - 12;
      const spaceAbove = rect.top - 12;
      const placement = spaceBelow < 180 && spaceAbove > spaceBelow ? "up" : "down";
      const maxHeight = Math.max(140, Math.min(280, placement === "down" ? spaceBelow : spaceAbove));
      setMenuBox({
        top: placement === "down" ? rect.bottom + gap : rect.top - gap,
        left: rect.left,
        width: rect.width,
        maxHeight,
        placement,
      });
    };

    update();
    window.addEventListener("resize", update);
    window.addEventListener("scroll", update, true);
    return () => {
      window.removeEventListener("resize", update);
      window.removeEventListener("scroll", update, true);
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;

    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node;
      if (triggerRef.current?.contains(target) || menuRef.current?.contains(target)) return;
      onOpenChange(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      event.preventDefault();
      event.stopPropagation();
      onOpenChange(false);
      triggerRef.current?.focus();
    };

    window.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("keydown", onKey, true);
    return () => {
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("keydown", onKey, true);
    };
  }, [onOpenChange, open]);

  return (
    <div className={`quote-field quote-select ${open ? "is-open" : ""}`}>
      <span className="quote-field-label" id={`${listId}-label`}>
        {label}
      </span>
      <button
        ref={triggerRef}
        type="button"
        className="quote-select-trigger"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-labelledby={`${listId}-label`}
        onClick={() => onOpenChange(!open)}
      >
        <span>{selected}</span>
        <ChevronDown className="quote-select-chevron" aria-hidden="true" />
      </button>
      {open && menuBox
        ? createPortal(
            <div
              ref={menuRef}
              className={`quote-select-menu is-${menuBox.placement}`}
              role="listbox"
              aria-labelledby={`${listId}-label`}
              style={{
                top: menuBox.placement === "down" ? menuBox.top : undefined,
                bottom: menuBox.placement === "up" ? window.innerHeight - menuBox.top : undefined,
                left: menuBox.left,
                width: menuBox.width,
                maxHeight: menuBox.maxHeight,
              }}
            >
              {options.map((option) => {
                const active = option.id === value;
                return (
                  <button
                    key={option.id}
                    type="button"
                    role="option"
                    aria-selected={active}
                    className={`quote-select-option ${active ? "is-active" : ""}`}
                    onClick={() => {
                      onChange(option.id);
                      onOpenChange(false);
                      triggerRef.current?.focus();
                    }}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>,
            document.body,
          )
        : null}
    </div>
  );
}
