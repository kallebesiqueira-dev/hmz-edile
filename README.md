# HMZ — Edilizia & Finiture · Variant 2

Sito di **HMZ s.r.l.s — Abdelaziz Mohamed**. Lavori residenziali a Milano e provincia: ristrutturazioni di interni, bagni e appartamenti, cartongesso, cappotto termico, finiture e riparazioni. In Italia dal 2015, impresa da 3 anni.

Questa variante ricostruisce la homepage a card flottanti su fondo panna, con motion GSAP. I recapiti reali restano in `lib/contact.ts`.

## Stack

- Next.js 15 App Router, React 19, TypeScript
- Tailwind CSS v4
- GSAP 3 + ScrollTrigger
- Lucide React
- `next/image`

## Contatti reali

- Telefono / WhatsApp: `+39 366 166 3347`
- Email: `edilehmz@gmail.com`
- Area: Milano e provincia
- Video cantiere: `public/video/hero-work.mp4`

Non è presente una P.IVA nel repository: il footer mostra la ragione sociale reale, senza numeri inventati.

## Foto

Le 9 fotografie stanno in `public/images/hmz/`.

## Sviluppo

```bash
npm install
npm run dev
```

```bash
npm run lint
npx tsc --noEmit
npm run build
```
