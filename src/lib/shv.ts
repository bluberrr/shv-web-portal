// src/lib/shv.ts
// One palette, one easing curve, one set of shared class strings.
// Sized in px/clamp on purpose: globals.css scales the root font-size
// (17px -> 20px above 1280), so rem-based type would drift on large screens.

export const PALETTE = {
  violet: "#4436e8",
  violetSoft: "#9b8cff",
  sky: "#2aa7ff",
  deep: "#1b1a5e",
  ink: "#0b0b12",
} as const;

/** The only easing curve on the homepage. */
export const EASE = "cubic-bezier(.16,1,.3,1)";

export const CX = {
  wrap: "mx-auto w-full max-w-[1320px] px-5 md:px-8 lg:px-[72px]",
  band: "py-[clamp(96px,13vw,180px)]",
  h1: "text-[clamp(46px,7.4vw,104px)] font-medium leading-[1.02] tracking-[-0.042em]",
  h2: "text-[clamp(30px,3.6vw,50px)] font-medium leading-[1.04] tracking-[-0.028em]",
  h3: "text-[clamp(20px,1.7vw,23px)] font-medium leading-[1.2] tracking-[-0.02em]",
  lede: "text-[clamp(16.5px,1.4vw,20px)] leading-[1.5] text-neutral-600",
  body: "text-[15px] leading-[1.5] text-neutral-600",
  /** Filled surface, not an outlined box. This is the card fix. */
  card: "flex flex-col overflow-hidden rounded-[26px] bg-[#f4f4f8]",
  chip:
    "inline-flex items-center gap-2 rounded-full bg-black/[0.055] px-3 py-1.5 text-[12.5px] text-neutral-700",
  pill:
    "inline-flex items-center rounded-full bg-neutral-950 px-7 py-3.5 text-[15.5px] font-medium text-white transition-opacity duration-300 hover:opacity-[0.88]",
  pillGhost:
    "inline-flex items-center rounded-full px-7 py-3.5 text-[15.5px] font-medium ring-1 ring-black/10 transition-colors duration-300 hover:bg-black/[0.04]",
} as const;

/**
 * Placeholder artwork. Every card draws from one palette function so the page
 * reads as a single lab even before real media exists. Replace the styled div
 * with next/image or a <video> and keep the frame — nothing else changes.
 */
const ART: ReadonlyArray<readonly [string, string, string]> = [
  ["#4436e8", "#1b1a5e", "#9b8cff"],
  ["#2aa7ff", "#1b1a5e", "#7b5cff"],
  ["#7b5cff", "#2f2a8c", "#b9a6ff"],
  ["#1b1a5e", "#4436e8", "#2aa7ff"],
  ["#4436e8", "#0b0b12", "#7b5cff"],
  ["#9b8cff", "#4436e8", "#2aa7ff"],
  ["#2aa7ff", "#4436e8", "#1b1a5e"],
  ["#7b5cff", "#1b1a5e", "#9b8cff"],
];

export function artStyle(i: number): React.CSSProperties {
  const c = ART[i % ART.length];
  return {
    backgroundImage: [
      `radial-gradient(85% 70% at 22% 18%, ${c[2]}cc 0%, transparent 62%)`,
      `radial-gradient(75% 85% at 78% 72%, ${c[1]} 0%, transparent 66%)`,
      `linear-gradient(148deg, ${c[0]} 0%, ${c[1]} 100%)`,
    ].join(","),
  };
}

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Dark sections flip this; globals.css restyles .site-nav from it. */
export function setNavTheme(dark: boolean): void {
  if (typeof document === "undefined") return;
  document.documentElement.dataset.nav = dark ? "dark" : "light";
}