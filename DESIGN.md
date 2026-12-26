# Calcify International — design system

Dark, precise, alive. Every visual on the site is drawn in code — there are no
image, video or logo files in the repository.

## Brand

- **Logo**: text-only wordmark, `calcify` set tight in Onest 600, closed by a
  chartreuse square (`src/components/ui/Wordmark.tsx`). The square turns 45°
  into a "crystal" on hover. Favicon and share card are generated in code
  (`src/app/icon.tsx`, `src/app/opengraph-image.tsx`).
- **Honesty rule**: no client names, project counts, user numbers or
  certifications until they are real and cleared. `src/lib/content.ts` holds
  all copy; its `facts` describe the offer, and `work` lists concept
  platforms, labelled as concepts.

## Tokens (`src/app/globals.css`)

| Token | Dark | Light | Use |
|---|---|---|---|
| `--c-bg` | `#08080a` | `#f6f5f1` | page |
| `--c-surface` / `--c-surface-2` | `#0f0f12` / `#16161a` | `#ffffff` / `#eeede8` | cards, panels |
| `--c-line` / `--c-line-2` | `#222227` / `#2f2f36` | `#e1dfd8` / `#cfccc3` | hairlines |
| `--c-ink` / `--c-muted` / `--c-subtle` | `#f2f1ec` / `#9a9aa2` / `#7e7e86` | `#121214` / `#55555c` / `#6b6b72` | text |
| `--c-accent` | `#d4ff3f` | `#d4ff3f` | chartreuse **fills** only (buttons, chips, selection); text on it is `--c-on-accent` |
| `--c-accent-ink` | `#d4ff3f` | `#4f6b00` | accent **text** and focus outlines (passes AA on the page) |
| `--c-accent-mark` | `#d4ff3f` | `#7aa800` | small decorative marks: dots, bars, borders, gradients |
| `--accent-rgb` | `212 255 63` | `122 168 0` | translucent accent glows, the Lattice |
| `--c-accent-2` (`--accent-2-rgb`) | `#b9a8ff` | `#5b45c9` | secondary detail, data |
| `--c-amber` / `--c-danger` | `#ffb454` / `#ff7a7a` | `#8f5600` / `#b42323` | warnings, errors |
| `--bg-rgb` / `--surface-rgb` | page / card as rgb | same | translucent veils and frosted panels |
| `--shadow-rgb` × `--shadow-k` | black × 1 | warm brown × 0.35 | drop shadows (`calc(a * var(--shadow-k))`) |

**Light and dark.** `<html data-theme>` picks the palette: a saved choice
(`localStorage["calcify:theme"]`, set by the nav toggle) wins, otherwise the
OS setting. The inline script in `lib/theme.ts` sets it before first paint.
Never hard-code a colour on the page; use a token. Mock product screens
(build window, concept art, service visuals, terminal) carry `.theme-dark`, which
re-applies the dark tokens inside them, so they stay dark in both themes.

**Type**: Onest (display + body), Instrument Serif italic (the one emphasised
phrase per headline, via `<em>`), JetBrains Mono (labels, data, code).

## Motion

- Smooth scrolling: Lenis (`src/components/motion/SmoothScroll.tsx`); anything
  that freezes the page uses `lockScroll` from `src/lib/scroll.ts`.
- Kit in `src/components/motion/`: `RevealText` (line mask reveal), `ScrubText`
  (scroll-lit words), `Scramble` (decoding text), `RollingNumber` (odometer),
  `Magnetic`, `Spotlight` (pointer-lit cards), `Cursor`, `ScrollProgress`.
- Only `transform` and `opacity` are animated on scroll. Canvases pause off
  screen and in hidden tabs.
- `prefers-reduced-motion`: no smooth scroll, no cursor, pinned sections
  unpin, canvases render one still frame.
- Loading: a boot-sequence loader on every full page load (shorter on repeat
  visits, hard-capped) and a wordmark curtain between pages (`src/app/template.tsx`).

## The Lattice (`src/components/Lattice.tsx`)

One living network fixed behind every page (mounted in the root layout, so it
carries on across navigation): three depths with pointer and scroll parallax,
packet trails, broadcast waves, and click-to-send pulses. Sections set its
mood with `data-lattice` and it blends between them as you scroll:
`drift` (heroes), `grid` (a triangular crystal lattice — build, capabilities),
`calm` (dimmed behind long copy), `converge` (orbits around one core — contact).
Sections are transparent so it shows through everywhere.

## Homepage chapters (`src/components/home/`)

1. **Hero** — kinetic headline over the lattice in its `drift` mood.
2. **VelocityMarquee** — disciplines and stack, thrown along by scroll speed.
3. **Manifesto** — scroll-lit statement plus offer facts.
4. **BuildSequence** (`build/`) — pinned: blueprint draws → code types →
   pipeline ships → a live dashboard boots from skeletons and streams sample data.
5. **Capabilities** — bento of spotlight cards with CSS-animated service visuals.
6. **WorkRail** — horizontal pinned rail of concept platforms (`ConceptVisual`).
7. **Process** — timeline whose spine draws as you read.
8. **ClosingCta** — converging lattice and a real mini shell (`CommandLine`).

Inner pages live in `src/components/pages/` and reuse the same parts.
