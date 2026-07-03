# Abhishek Malangaonkar — portfolio-v2


A pure-white, blue-aurora rebuild of the portfolio using the brand palette
`#1B4EF5 · #3874FF · #5996FF · #F4CEFF`, with low-opacity animated backgrounds
and distinct transitions per section.

## Quick start

```bash
npm install
npm start        # dev server on http://localhost:3000
npm run build    # production build in /build
```

## Stack

| Package | Used for |
|---|---|
| `gsap` (+ ScrollTrigger) | Hero load timeline, split-text reveals, scroll-scrubbed timeline line, count-ups |
| `framer-motion` | React motions: variants, springs, AnimatePresence lightbox, layout pill in nav |
| `three` + `@react-three/fiber` + `@react-three/drei` | 3D particle constellation background |
| `lenis` | Smooth scrolling, synced with ScrollTrigger |

## React Bits components (local, `src/lib/reactbits/`)

- `SplitText` — GSAP per-char/word masked reveal on scroll
- `BlurText` — word-by-word blur-in (framer-motion)
- `AnimatedContent` — directional scroll-reveal wrapper
- `TiltedCard` — pointer-driven 3D tilt + spring physics + glare (the 3D card animation)
- `SpotlightCard` — cursor-following radial glow
- `Magnet` — magnetic hover pull
- `CountUp` — scroll-triggered number count-up
- `ShinyText` / `GradientText` — animated text effects

## Animation map (each section is different)

| Section | Transition |
|---|---|
| Background | WebGL particle field (opacity .45) + drifting gradient blobs (opacity ~.2) + faint dot grid on pure white |
| Header | Blur-glass on scroll, magnetic links, spring `layoutId` active pill, mobile slide-in drawer |
| Hero | GSAP load timeline → char-split name → floating 3D tilt profile card with orbit rings → count-up stats |
| Skills | Staggered scale-in → 3D tilt + cursor spotlight cards |
| Experience | Scroll-scrubbed drawn timeline line, alternating left/right slide-in cards |
| Certifications | Spring-staggered magnetic badge chips |
| Articles | Masonry gallery, hover zoom + overlay, AnimatePresence fullscreen lightbox |
| Contact | Magnetic contact cards, staggered rise |
| Connect | 3D tilt social cards with arrow micro-interaction |
| Footer | Column reveals, gradient logo, newsletter |

## Responsiveness

Media queries at 900/860/820/640/560/480/420px: hero stacks (visual first),
timeline collapses to a single left rail, masonry 3→2→1 columns, nav becomes a
drawer, stat grid 4→2. `prefers-reduced-motion` disables smoothing/animation
and keyboard focus rings are visible throughout.

## Structure

```
src/
├── App.js                    # section orchestration, scroll-spy, Lenis scrollTo
├── hooks/useSmoothScroll.js  # Lenis ↔ GSAP ScrollTrigger sync
├── lib/reactbits/            # animation primitives + shared CSS
├── styles/global.css         # design tokens (colors, type, spacing, shadows)
└── components/               # one folder per section (JS + CSS)
```
