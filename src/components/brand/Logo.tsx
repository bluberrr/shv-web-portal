// src/components/brand/Logo.tsx
//
// The SHV logos, exactly as supplied in the brand kit (public/brand/).
// Never retype the wordmark or rebuild the lockup: use this.
//
// Each logo renders its ink and its white file; CSS shows the right one for
// the ground it sits on (ink on light, white on dark), so the same
// component works in the light and dark themes and in dark sections.
// Clear space is built into every file, so no extra padding is needed.
//
// Which file at which size (brand guidelines, "Core rules"):
//   lockup         horizontal lockup, 220 px wide and up
//   lockup-small   horizontal lockup, 110 to 219 px wide
//   mark           full mark, 48 px and up
//   mark-small     small mark, 16 to 47 px
//   wordmark       "SHV Groups", text-only placements, 80 px wide and up
//   stacked        mark above wordmark, where width is short
export type LogoKind = "lockup" | "lockup-small" | "mark" | "mark-small" | "wordmark" | "stacked";

const FILES: Record<LogoKind, { ink: string; white: string; ratio: number }> = {
  lockup: { ink: "shv-lockup-horizontal-ink.svg", white: "shv-lockup-horizontal-white.svg", ratio: 4532.25 / 1304 },
  "lockup-small": { ink: "shv-lockup-horizontal-small-ink.svg", white: "shv-lockup-horizontal-small-white.svg", ratio: 4532.25 / 1304 },
  mark: { ink: "shv-mark-ink.svg", white: "shv-mark-white.svg", ratio: 1324 / 1304 },
  "mark-small": { ink: "shv-mark-small-ink.svg", white: "shv-mark-small-white.svg", ratio: 1324 / 1304 },
  wordmark: { ink: "shv-groups-wordmark-ink.svg", white: "shv-groups-wordmark-white.svg", ratio: 3400.26 / 856.87 },
  stacked: { ink: "shv-lockup-stacked-ink.svg", white: "shv-lockup-stacked-white.svg", ratio: 2190.61 / 1779.23 },
};

export function Logo({
  kind = "lockup-small",
  height,
  className = "",
  label = "SHV Groups",
  fluid = false,
}: {
  kind?: LogoKind;
  /** Rendered height in px, clear space included. Width follows the file. */
  height?: number;
  /** Fill the width of the parent instead, keeping the file's proportions. */
  fluid?: boolean;
  className?: string;
  /** Accessible name. Pass "" when the logo sits next to the same words. */
  label?: string;
}) {
  const f = FILES[kind];
  const h = height ?? 40;
  const w = Math.round(h * f.ratio);
  const box = fluid ? { width: "100%", aspectRatio: String(f.ratio) } : { width: w, height: h };
  return (
    <span className={`shv-logo ${fluid ? "block" : "inline-block shrink-0"} ${className}`} style={box} role={label ? "img" : undefined} aria-label={label || undefined}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/brand/${f.ink}`} alt="" aria-hidden width={w} height={h} className="shv-brand shv-on-light h-full w-full" draggable={false} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/brand/${f.white}`} alt="" aria-hidden width={w} height={h} className="shv-brand shv-on-dark h-full w-full" draggable={false} />
    </span>
  );
}
