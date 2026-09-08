// src/components/home/FeatureScroll.tsx
//
// One large featured item beside a scrolling column of smaller ones.
// Used by both the research and notebook sections.
//
// TWO THINGS THAT MAKE THIS WORK, AND WHERE TO CHANGE THEM:
//
// 1. FULL BLEED. This section deliberately escapes the site's 1320px column
//    and runs to the viewport edges. Every other section on the page is
//    contained, so this one reads as a change of register rather than as a
//    stray wide row. A section at 1500px looks like a mistake; a section at
//    true full width looks like a decision. Controlled by SHELL below.
//
// 2. NO CARD BACKGROUNDS. The image is the card — it bleeds to its own
//    rounded edge, and the text sits underneath on the page surface. Grey
//    boxes around media are what made this read as a list of tiles.
//
// ── SIZING DIALS ──────────────────────────────────────────────────────────
//   ROW_H      height of the whole row, and the only size you need to touch.
//              The featured image is flex-1 so it fills this; the side column
//              width is derived from it so two square cards stack to match.
// ──────────────────────────────────────────────────────────────────────────
import Link from "next/link";
import { CX } from "../../lib/shv";
import { Media } from "../media/Media";
import type { MediaKey } from "../../content/media";

const SHELL = "mx-auto w-full max-w-none px-5 md:px-8 lg:px-[clamp(40px,4vw,80px)]";

// ── THE SQUARE-CARD MATHS ─────────────────────────────────────────────────
// Two side cards must stack to exactly the height of the featured card, and
// their images must be square. That forces the column WIDTH to be derived
// from the row HEIGHT — a plain fr ratio cannot do it, because a square's
// height is then whatever the ratio happens to produce.
//
//   slot   = (ROW_H − SIDE_GAP) / 2      one card's total height
//   column = slot − TEXT_H               the square image's edge
//
// So: change ROW_H and the column follows. TEXT_H is the space reserved
// under each side image; the title is clamped to two lines to keep it true.
const ROW_H = "clamp(620px, 52vw, 900px)";
const SIDE_GAP = "32px";
const TEXT_H = "78px";
const COLUMN = `calc((${ROW_H} - ${SIDE_GAP}) / 2 - ${TEXT_H})`;
const ROW_HEIGHT = "lg:h-[var(--row-h)]";

export type FeatureItem = {
  title: string;
  href: string;
  tag: string;
  /** Key into content/media.ts — change the picture there, not here. */
  media: MediaKey;
};

export type Featured = FeatureItem & { summary: string };

export function FeatureScroll({
  id,
  heading,
  sub,
  allHref,
  allLabel,
  featured,
  items,
  topPad = true,
}: {
  id?: string;
  heading: string;
  sub?: string;
  allHref: string;
  allLabel: string;
  featured: Featured;
  items: FeatureItem[];
  topPad?: boolean;
}) {
  return (
    <section
      id={id}
      className={topPad ? CX.band : "pb-[clamp(96px,13vw,180px)]"}
    >
      <div className={SHELL}>
        {/* heading row */}
        <div className="mb-[52px] flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="max-w-[20ch] text-[clamp(30px,3.6vw,50px)] font-medium leading-[1.04] tracking-[-0.028em]">
              {heading}
            </h2>
            {sub && (
              <p className="mt-3.5 max-w-[42ch] text-[16px] text-neutral-500">{sub}</p>
            )}
          </div>
          <Link
            href={allHref}
            className="shrink-0 pb-1.5 text-[15px] text-neutral-700 shadow-[inset_0_-1px_0_rgba(11,11,18,.14)] transition-shadow duration-300 hover:shadow-[inset_0_-1px_0_rgba(11,11,18,1)]"
          >
            {allLabel}
          </Link>
        </div>

        {/* Fixed height on desktop so the scroll column matches the featured
            item exactly. Auto height on mobile, where a scroll region inside
            a scrolling page is miserable and it becomes a plain list. */}
        <div
          className={`grid gap-6 ${ROW_HEIGHT} lg:!grid-cols-[minmax(0,1fr)_var(--col-w)] lg:gap-8`}
          style={
            {
              "--row-h": ROW_H,
              "--col-w": COLUMN,
              "--side-gap": SIDE_GAP,
            } as React.CSSProperties
          }
        >
          {/* ---------------- featured ---------------- */}
          <Link href={featured.href} className="group flex min-h-0 flex-col">
            <div className="relative flex-1 overflow-hidden rounded-[14px] max-lg:aspect-[3/2]">
              <Media
                id={featured.media}
                sizes="(max-width: 1024px) 100vw, 62vw"
                className="transition-transform duration-[1200ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.04]"
              />
            </div>
            <div className="pt-7">
              <span className={CX.chip}>
                <span className="h-1.5 w-1.5 rounded-full bg-[#4436e8]" />
                {featured.tag}
              </span>
              <h3 className="mt-4 max-w-[26ch] text-[clamp(26px,2.6vw,44px)] font-medium leading-[1.1] tracking-[-0.028em]">
                {featured.title}
              </h3>
              <p className="mt-4 max-w-[46ch] text-[17px] leading-[1.55] text-neutral-600">
                {featured.summary}
              </p>
            </div>
          </Link>

          {/* ---------------- scrolling column ----------------
              Add entries and the scroll lengthens; the layout does not move. */}
          <div
            className="shv-scroll flex min-h-0 flex-col lg:overflow-y-auto lg:pr-10"
            style={{ gap: "var(--side-gap)" }}
          >
            {items.map((item) => (
              <Link key={item.href} href={item.href} className="group block shrink-0">
                <div
                  className="relative aspect-square overflow-hidden rounded-[12px] max-lg:aspect-[1/1]"
                >
                  <Media
                    id={item.media}
                    sizes="(max-width: 1024px) 100vw, 24vw"
                    className="transition-transform duration-[1200ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.04]"
                  />
                </div>
                {/* clamped to two lines: TEXT_H above assumes it, and a
                    three-line title would push the second card off the row */}
                <h4 className="mt-3.5 line-clamp-2 text-[16px] font-medium leading-[1.3] tracking-[-0.015em] text-neutral-950">
                  {item.title}
                </h4>
                <span className="mt-1 block text-[13px] text-neutral-500">{item.tag}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}