# HMZ s.r.l.s — Design System

Residential works site for HMZ s.r.l.s — Abdelaziz Mohamed. The system is a deep navy field, white architectural ink, and cobalt signals. It is documented here and implemented as CSS tokens in `app/tokens.css`.

Sistema per HMZ s.r.l.s — Abdelaziz Mohamed. Campo blu notte, inchiostro bianco e segnali cobalto. I token vivono in `app/tokens.css`.

## Design plan

The page is a single vertical sequence, not a brochure grid copied from another studio.

1. **Hero** — looping renovation video inside the framed shell, with only the small right-side signature.
2. **Impresa** — editorial statement and the verified facts: 2015, 3 years, Milan, five services.
3. **Servizi** — five service plates opening into a split lightbox.
4. **Metodo** — four practical chapters on a scroll timeline.
5. **Preventivo** — service selection and a request drawer that opens WhatsApp, phone or email.
6. **Chiusura** — closing statement and contact CTA, then a structured footer. The copyright bar is the last line of the page.

## Color architecture

| Token | Value | Role |
| --- | --- | --- |
| `--navy-void` | `#061121` | Page and hero stage |
| `--navy` | `#071426` | Secondary field |
| `--panel` | `#0B1E38` | Cards and drawer |
| `--panel-raised` | `#10294C` | Spec sheet and active nav |
| `--indigo` | `#132B4F` | Horizon atmosphere |
| `--ink` | `#FFFFFF` | Headlines and key figures |
| `--body` | `#DCE8F8` | Body copy |
| `--label` | `#8FAAD0` | Technical labels |
| `--accent` | `#3B82F6` | Progress and active marks |
| `--accent-soft` | `#60A5FA` | Secondary signal |
| `--hairline` | `rgba(255,255,255,0.14)` | Dividers and card edges |

Contrast target is WCAG AA or better: white or `#DCE8F8` on navy, navy `#071426` on white controls.

## Typography

- Display: **Jost** 200–500. Hero and section titles use weight 300 with open tracking.
- UI and body: **Plus Jakarta Sans** 400–600.
- Measures: **IBM Plex Mono** 400–500, tabular numerals, for elevation, percentages, phase codes, and quote figures.

Fluid scale:

- Kicker: `0.6875rem`
- Body: `clamp(0.95rem, 0.9rem + 0.2vw, 1.05rem)`
- Section title: `clamp(2.4rem, 1.6rem + 2.6vw, 4.6rem)`
- Display: `clamp(3.2rem, 2rem + 4vw, 6.4rem)`

## Grid and spacing

The architectural shell is `--shell`, about 1180px, with a 12-column grid and `1.25rem` gutters. Sections keep `--nav-offset` top padding so the floating navigation never covers a title. Mobile collapses the shell margin to 14px per side.

## Surfaces

- Glass cards: layered panel gradient, hairline border, 18px blur, inset highlight.
- Photographic plates: full-bleed image, no blur veil, hover scale `1.04`.
- Spec sheet: raised cobalt panel, white figures, mono labels.
- Controls: inactive states are navy with hairline borders; active states are white pills with navy text.

## Motion

GSAP and ScrollTrigger drive the page. Curves:

- `power4.out` for masked title lifts and clip-path reveals
- `expo.out` for rules, drawers, and plate settles
- `none` with scrub for gallery parallax and timeline progress

`prefers-reduced-motion` pauses the Hero video on the poster, skips scrubbed choreography, and leaves content visible.

## Components

- **Navigation pill** — brand, section links, SVG flags, quote action.
- **Hero video** — looping renovation footage and the small right-side signature only.
- **Assistant** — compact bottom-right widget with verified answers and WhatsApp handoff.
- **Fact strip** — four verified facts.
- **Service plate** — photograph, service name, area, lightbox trigger.
- **Method chapter** — code, badges, statement, three measures.
- **Quote controls** — the five real services.
- **Drawer** — prefilled service summary and WhatsApp, phone and email actions.
- **Footer** — closing CTA, brand / navigation / contacts grid, copyright bar with back to top.

## Architecture

`app/page.tsx` mounts `LanguageProvider` and `HomePage`. Copy lives in `lib/i18n.ts`. Contact details live in `lib/contact.ts`. The Hero video is `components/hero-video.tsx`, fed by `public/video/hero-work.mp4`. Service photographs live in `public/images/`.
