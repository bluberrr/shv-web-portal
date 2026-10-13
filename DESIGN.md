# SHV Groups design guidelines

How shvgroups.com looks, moves and speaks. Read this before building or writing any page. If something here and a page disagree, the page is wrong.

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

Surfaces are black and white; the dark theme (`theme.css`) handles both modes from the same classes. Colour is used for **meaning**, almost never for decoration.

| Token | Value | Use |
|---|---|---|
| Ink | `#0b0b12` (light) / `#f5f5f7` (dark) | Text, figure strokes |
| Paper | `bg-white` → black in dark | Page and band background |
| Mist | `#f4f4f8` → `#111114` in dark | Filled cards and panels |
| Night | `#06060a` | The one dark panel on a light page (Retained, code) |
| Indigo | `#4436e8` | The primary accent: "Open" status, the main data series, links in figures, list dots |
| Sky | `#2aa7ff` | The second data series, "In research" |
| Violet | `#9b8cff` | Sparingly: "Goal" status |
| Greys | `neutral-400 … 700` | Labels, body, captions |

Rules:
- **No new accent colours per page.** Arena does not get orange. Omega's blue aurora belongs to the Omega launch page only and is not a pattern to copy.
- **No gradient text, no gradient lines, no neon, no glows** behind cards or headings.
- In figures, use only the four shared values (`INK`, `VIOLET` (#4436e8), `SKY`, `MUTE`) from `components/figures/Figures.tsx`. The dark theme recolours them by value, so new colours break dark mode.

---

## 3. Type

Inter everywhere, two weights: **400** for reading, **500** for headings and emphasis. No bold, no italics for decoration, no uppercase.

| Role | Size | Detail |
|---|---|---|
| Page title (h1) | `clamp(40px,6vw,84px)` | `leading-[1.02] tracking-[-0.042em]`, `max-w-[18ch]` |
| Section title (h2) | `clamp(26px,3vw,42px)` | `leading-[1.06] tracking-[-0.03em]`, `max-w-[20ch]` |
| Claim (once per page) | `clamp(28px,3.4vw,48px)` | One sentence that carries the page's position |
| Body | `17px / 1.62` | `text-neutral-600`, measure `max-w-[62ch]` |
| Label | `13–14px` | `text-neutral-400` or `500`. Plain text, sentence case |
| Caption | `13–14px` | `text-neutral-400`, under figures and media |

Rules:
- **Labels are plain grey text.** No coloured "eyebrow" kickers, no little gradient line before them, no letter-spaced uppercase.
- Headings are sentence case and describe what follows.
- Numbers use `tabular-nums` when they sit in rows.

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

- Easing: `cubic-bezier(.16,1,.3,1)` everywhere.
- Reveal on scroll: fade with at most 16px of travel, 900–1100 ms, once. No blur-in on body text.
- Figures draw their strokes once on entry (`fig-draw`); dashed lines fade (`fig-fade`).
- Allowed: replays of real events, shapes forming (the Omega ASCII mark), the homepage canvas, image scale on hover.
- Not allowed: pulsing dots as decoration, floating blobs, swinging spotlights, parallax for its own sake, counters spinning up to a number.
- Everything respects `prefers-reduced-motion` with a finished still state.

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
