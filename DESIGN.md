# SHV Groups design guidelines

How shvgroups.com looks, moves and speaks. Read this before building or writing any page. If something here and a page disagree, the page is wrong.

The full brand book is `public/brand/SHV-Brand-Guidelines.pdf` (version 1.1, October 2026). This file is the part of it that matters when building the site. Where they differ, the brand book wins.

The short version: **a research lab, not a startup landing page.** The site earns attention by being specific, calm and exact. Most "AI-made" websites look alike because they reach for the same effects to fake importance. We don't need to fake it.

---

## 1. Principles

1. **Specific beats impressive.** A real number with its source, a real transcript, a real diagram of how something works. Never a vague claim dressed up with effects.
2. **Quiet by default, loud once.** One strong moment per page (a hero visual, a figure, a single large sentence). Everything else stays calm so that moment lands.
3. **Same thing, same place.** Pages share one grammar (section 6). Someone comparing two pages should find the facts in the same spot.
4. **Motion explains, never decorates.** Animation shows something happening: a line drawing, a match replaying, a shape forming. Nothing pulses, floats or glows just to look alive.
5. **Say what we don't know.** Limits, placeholders and "not yet published" are part of the design. They read as confidence.

---

## 2. Colour

Ink and paper first. One accent carries the brand; a second blue is kept for data. The dark theme (`theme.css`) handles both modes from the same classes. Colour is for **meaning**, almost never decoration.

| Token | Value | Use |
|---|---|---|
| ink | `#0B0B12` | Text, the mark, dark sections |
| paper | `#FFFFFF` | Ground |
| mist | `#F4F4F8` (dark: `#111114`) | Filled panels and cards |
| ink-2 | `#4A4A58` | Body text |
| ink-3 | `#8B8B99` | Captions at 24 px and up, non-text marks |
| violet | `#4436E8` | The accent: links, key actions, "Open" status, the main data series |
| violet-soft | `#9B8CFF` | Accent on dark grounds; replaces violet for text and links in dark mode |
| sky | `#2AA7FF` | Charts and graphics only. Never text on paper (2.6:1) |
| deep | `#1B1A5E` | Full-bleed dark sections, with white text |

Proportion: roughly 70% paper and mist, 20% ink, 8% violet or deep, 2% sky. One accent per view.

Rules:
- **No new accent colours per page or product.** Arena does not get orange. Omega's blue aurora belongs to the Omega launch page only.
- **No gradients on text, no glows, no outlined cards with coloured borders.**
- In figures, use only the shared values (`INK`, `VIOLET`, `SKY`, `MUTE`) from `components/figures/Figures.tsx`. The dark theme recolours them by value.

---

## 3. Type

**SHV Sans**, our own typeface, for everything. Loaded from `public/fonts` by `src/app/fonts.css`; every Tailwind family is `var(--font-sans)`. Hindi and Bengali come from matched Noto files under the same family name, so they need nothing extra. SHV Sans is proprietary: never ship the OTF or TTF files to the browser.

Weights: Regular 400 for reading, Medium 500 for labels and most headings on the site, SemiBold 600 for the largest headings where the brand book's table asks for it. Light only at 20 px and above. Italics for emphasis and titles of works, never whole paragraphs. Figures are tabular already.

| Role | Size / line height | Weight | Tracking |
|---|---|---|---|
| Display (one per page) | 46 to 104 px / 1.02 | 600 | -0.03em |
| Page title (h1) | `clamp(40px,6vw,84px)` / 1.04 | 500 or 600 | -0.025em to -0.04em |
| Section title (h2) | 30 to 50 px / 1.06 | 500 or 600 | -0.02em to -0.03em |
| Card title (h3) | 23 px / 1.2 | 500 | -0.01em |
| Lede | 20 px / 1.5 | 400 | 0 |
| Body | 17 px / 1.55 | 400 | 0 |
| Small body, captions | 15 px / 1.5 | 400 | 0 |
| Label | 13 px / 1.4 | 500 | 0.01em |

Rules:
- **Labels are plain grey text.** No coloured eyebrows, no gradient lines, no letter-spaced uppercase.
- Sentence case everywhere, including headings and buttons. Capitals only for names and acronyms.
- Line length 50 to 75 characters (`max-w-[62ch]`).

---

## Logo

Always `<Logo>` from `components/brand/Logo.tsx`, which uses the files in `public/brand` exactly as supplied. It shows the ink file on light grounds and the white file on dark ones by itself.

| Placement | Kind | Size |
|---|---|---|
| Header, mobile menu | `lockup-small` | 110 to 219 px wide |
| Footer brand row, documents | `lockup` | 220 px wide and up |
| Square or narrow space | `stacked` | |
| Text-only placement, footer base | `wordmark` | 80 px wide and up |
| Alone | `mark` 48 px and up, `mark-small` 16 to 47 px | |

- Clear space (one large node) is built into every file. Do not crop it off or put things inside it.
- **Never retype "SHV Groups" as the logo**, in any font, including letter-spaced capitals. Use the wordmark file.
- Never stretch, rotate, recolour, outline, add effects to or rebuild the logo, and never invert it with CSS filters. Product names (Eunoia, Velin, Arena) sit beside the lockup in SHV Sans, never fused to it.
- The violet mark only on paper or mist. On photographs, only over a calm area with at least 4.5:1 contrast.
- Logo files and rules for the press are on `/resources/press#brand`.

---

## 4. Layout and surfaces

- Width: `mx-auto max-w-[1320px] px-5 md:px-8 lg:px-[72px]` (`CX.wrap`).
- Sections are `Band`s with `py-[clamp(72px,9vw,128px)]`, alternating `paper` and `mist` when a change of surface helps.
- Left-aligned text. Centre only a hero or a closing line, and then only if the whole block is centred.
- **Cards are filled surfaces** (`bg-[#f4f4f8]`, radius 26, or 22 for panels). No outline rings, no borders combined with fills, no shadows, no inner glows.
- Hover: the surface shifts one step (`#ececf4`), or the image scales to `1.035` over 1200 ms. Nothing lifts or glows.
- **The image is the card.** On index pages the picture carries the card and the text sits under it on the page.
- Hairlines (`border-black/[0.09]`) divide rows of facts; they replace boxes.

---

## 5. Data, figures and numbers

- **Facts row:** `SpecStrip`. A grey label above a 16px value, hairlines above and below. This replaces "stat cards".
- **Headline numbers:** when a few numbers deserve size, set them in a row on the page surface between hairlines: value `clamp(40px,5vw,60px)` medium, grey label beneath. No tiles, no backgrounds, at most four.
- **Comparisons:** `Metrics` rows (hairline table), not a grid of cards.
- **Figures:** hand-drawn SVG following the rules at the top of `Figures.tsx`. No chart chrome, no legend boxes, labels next to what they describe, one accent carrying the meaning, curves as beziers, stroke-draw on entry.
- **Every number has a source:** a citation, a public record, or "computed, not measured" in the caption.

---

## 6. Page grammar

Inner pages use `components/page/PageKit.tsx`, in roughly this order:

1. `PageHero`: status chip and grey label, title, lede, one or two actions.
2. `SpecStrip`: the facts.
3. The problem: `SectionTitle` + `Prose` (+ `MediaFrame` or a figure).
4. The position: `Claim`, once.
5. How it works, or how anyone would know it's wrong: prose, figure, `Metrics`.
6. Limits: `NotFor`, `Disclosure` (mist panel beside a night panel).
7. Related: `Related` or `TwoPaths`.

**Status** is always `StatusChip` (`Open`, `In research`, `Restricted`, `Planned`, `Goal`). Never invent new badge styles.

A launch page may add one signature visual and a sticky section bar (as Omega and Arena do). It still uses this grammar underneath.

---

## 7. Motion

- Easing: `cubic-bezier(.16,1,.3,1)` everywhere. Durations: 400 ms for small things, 700 ms for sections, 1200 ms for full-screen sequences.
- Reveal on scroll: fade with at most 16px of travel, 900–1100 ms, once. No blur-in on body text.
- Figures draw their strokes once on entry (`fig-draw`); dashed lines fade (`fig-fade`).
- Allowed: replays of real events, shapes forming (the Omega ASCII mark), the homepage canvas, image scale on hover.
- Not allowed: pulsing dots as decoration, floating blobs, swinging spotlights, parallax for its own sake, counters spinning up to a number.
- Never spin the mark continuously. Motion grows from the centre outward, the way the mark does.
- Everything respects `prefers-reduced-motion`: replace movement with a 200 ms fade or a finished still state.

---

## 8. Writing

The voice is a researcher explaining their work to a smart outsider: plain, specific, unhurried.

**Do**
- Lead with what the thing is and what it does, in ordinary words.
- Use "we" and say who did what.
- Give the number, the date, the source.
- Say what is unknown, unfinished or retained.
- British spelling (optimise, behaviour).
- Headings that tell the reader what the section contains: "How a match works", "What counts as cheating".

**Don't** (these are what make a page read as machine-written)
- **No em dashes.** Use a full stop, a comma, a colon or brackets.
- No paired slogans: "Benchmarks can be memorised. Opponents can't.", "Not X. Y." These are a giveaway.
- No pithy one-line headings built for effect: "A fight with a right answer.", "Bring an agent.", "Who is fighting."
- No rhetorical questions, no "imagine…", no "here's the thing".
- No groups of three for rhythm ("faster, smarter, safer").
- No hype words: revolutionary, unleash, seamless, cutting-edge, game-changing, supercharge, next-level, empower, unlock, journey, elevate.
- No "it's not just X, it's Y".
- No "VS", no emoji, no exclamation marks.
- Don't open sections with a one-word fragment for drama.

**Test:** read a sentence aloud. If it sounds like an advert or a keynote, rewrite it as you would explain it to a colleague.

---

## 9. Patterns that make a site look generated (avoid)

- Synthwave grid floors, spotlight beams, aurora blobs behind every section
- Gradient headline text
- Coloured eyebrow labels with a line or dot before every section
- Feature grids of icon + title + blurb, or numbered tiles (01, 02, 03 …)
- 4-up stat tiles with huge numbers and tiny captions, each in its own box
- Outlined cards with a coloured glow on the "featured" one
- Pills and chips for every fact
- Centred everything
- A hero with a badge, a giant word, a tagline and two buttons, with nothing specific to show

What we do instead: show the real thing (a diagram of the mechanism, a replay of a real match, the actual numbers) inside the site's own quiet grammar.

---

## 10. Checklist before shipping a page

- [ ] Uses PageKit components; no one-off card or badge styles
- [ ] Only indigo / sky / violet as accents; looks right in dark and light
- [ ] No em dashes, no slogans, headings say what follows
- [ ] Every number has a source or is marked as computed
- [ ] One signature moment at most; the rest is calm
- [ ] Motion explains something; reduced motion shows a finished state
- [ ] Works at 390px wide with no sideways scroll (figures may scroll inside their frame)
- [ ] `pageMeta()` set: title, description, path, share image from `media.ts`
