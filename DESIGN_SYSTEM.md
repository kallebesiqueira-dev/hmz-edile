# HMZ Variant 2 — Design System

Homepage a card flottanti per HMZ s.r.l.s — Abdelaziz Mohamed.

## Palette

| Token | Value | Role |
| --- | --- | --- |
| `--panna` | `#F3F0EA` | Page background |
| `--ivory` | `#FAF8F3` | Floating cards |
| `--ink` | `#171717` | Type and primary buttons |
| `--yellow` | `#FFD000` | Accent, periods, CTA card |
| `--hairline` | `rgba(23,23,23,0.10)` | Dividers |

## Type

Plus Jakarta Sans 400–800. Display titles are heavy, tight, uppercase. Micro-labels are small, uppercase, tracked.

## Structure

Header and footer sit directly on the panna field. Hero, Servizi, Cantieri, Metodo and the yellow CTA are independent floating cards.

## Motion

GSAP + ScrollTrigger. Hero entrance, card reveals, image clip-path, service hover, CTA sequence. `prefers-reduced-motion` leaves content visible.
