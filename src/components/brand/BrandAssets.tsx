// src/components/brand/BrandAssets.tsx
//
// "Our logo" on the Press page: the logo files, the rules from the brand
// guidelines, and what needs permission. Everything here comes from
// public/brand (copied from the brand kit) and SHV-Brand-Guidelines.pdf.
import type { ReactNode } from "react";
import { Band, SectionTitle, Prose } from "../page/PageKit";
import { CX } from "../../lib/shv";

const INK = "#0B0B12";
const PAPER = "#FFFFFF";

type Asset = { name: string; file: string; ground: "paper" | "ink"; note: string; tall?: boolean };

const ASSETS: Asset[] = [
  { name: "Horizontal lockup", file: "shv-lockup-horizontal-ink", ground: "paper", note: "Ink, for light grounds" },
  { name: "Horizontal lockup", file: "shv-lockup-horizontal-white", ground: "ink", note: "White, for dark grounds" },
  { name: "Stacked lockup", file: "shv-lockup-stacked-ink", ground: "paper", note: "Ink, where width is short", tall: true },
  { name: "Mark", file: "shv-mark-ink", ground: "paper", note: "Ink, 48 px and up", tall: true },
  { name: "Mark", file: "shv-mark-white", ground: "ink", note: "White, 48 px and up", tall: true },
  { name: "Mark", file: "shv-mark-violet", ground: "paper", note: "Violet, on white or light grey only", tall: true },
  { name: "Wordmark", file: "shv-groups-wordmark-ink", ground: "paper", note: "Ink, for text-only placements" },
  { name: "Wordmark", file: "shv-groups-wordmark-white", ground: "ink", note: "White, for text-only placements" },
  { name: "Small mark", file: "shv-mark-small-ink", ground: "paper", note: "Ink, 16 to 47 px", tall: true },
];

const RULES: { rule: string; detail: ReactNode }[] = [
  {
    rule: "Clear space",
    detail: "Keep one large node of space on every side, about a fifth of the mark's height. Every file already includes it, so place the file as it is and keep other things outside its edges.",
  },
  {
    rule: "Size",
    detail:
      "The full mark from 48 px (12 mm), the small mark from 16 to 47 px. The horizontal lockup from 220 px (55 mm) wide, the small lockup from 110 to 219 px, and the mark alone below that. The wordmark on its own from 80 px (20 mm) wide.",
  },
  {
    rule: "Colour",
    detail:
      "Ink on white or light grounds, white on black, dark or SHV Violet grounds. The violet mark only on white or light grey. On a photograph, only over a calm, even area with at least 4.5:1 contrast; otherwise put it on a solid ink or white field.",
  },
  {
    rule: "Next to another logo",
    detail:
      "Use the lockup, never the mark alone. Set the other logo to the same height as our wordmark, with a thin rule between them and one large node of space on either side. Co-branded material needs our permission first.",
  },
  {
    rule: "Never",
    detail:
      "Stretch, rotate, recolour, outline, add shadows or effects to, or redraw the logo. Retype the wordmark in any font. Add words to it, including our product names. Place it on a busy image or in low contrast.",
  },
];

const ALLOWED = [
  "News stories, articles, reviews and posts about SHV Groups or our work",
  "Research papers, talks and teaching material that discuss our work",
  "Linking to shvgroups.com or to one of our products",
];

const ASK_FIRST = [
  "Advertising, merchandise, or anything you sell",
  "Co-branded material, or listing us as a partner, sponsor or supporter",
  "Anything that suggests we endorse you, your product or your event",
  "Using our logo inside your own product, app or website interface",
  "Changed versions of the logo",
];

function Tile({ a }: { a: Asset }) {
  return (
    <figure>
      <div
        className="grid aspect-[16/10] place-items-center overflow-hidden rounded-[26px] px-[12%]"
        style={{ backgroundColor: a.ground === "ink" ? INK : PAPER }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`/brand/${a.file}.svg`} alt={`SHV Groups ${a.name.toLowerCase()}, ${a.note.split(",")[0].toLowerCase()}`} className={a.tall ? "h-[72%] w-auto" : "h-auto w-full"} loading="lazy" />
      </div>
      <figcaption className="mt-4 flex items-baseline justify-between gap-4">
        <span>
          <span className="block text-[16px] font-medium tracking-[-0.01em] text-neutral-950">{a.name}</span>
          <span className="mt-0.5 block text-[14px] text-neutral-500">{a.note}</span>
        </span>
        <span className="flex shrink-0 gap-3 text-[14px]">
          <a href={`/brand/${a.file}.svg`} download className="text-neutral-600 shadow-[inset_0_-1px_0_rgba(11,11,18,.18)] transition-shadow hover:shadow-[inset_0_-1px_0_rgba(11,11,18,1)]">
            SVG
          </a>
          <a href={`/brand/png/${a.file}.png`} download className="text-neutral-600 shadow-[inset_0_-1px_0_rgba(11,11,18,.18)] transition-shadow hover:shadow-[inset_0_-1px_0_rgba(11,11,18,1)]">
            PNG
          </a>
        </span>
      </figcaption>
    </figure>
  );
}

export function BrandAssets() {
  return (
    <>
      <Band id="brand">
        <SectionTitle>Our logo</SectionTitle>
        <Prose>
          <p>
            You can use our logo to refer to SHV Groups when you write or speak about our work. Use the files below exactly
            as they are. Anything beyond that, set out further down, needs our written permission first.
          </p>
        </Prose>
        <div className="mt-9 flex flex-wrap gap-3">
          <a href="/brand/SHV-Groups-logos.zip" download className={CX.pill}>
            Download all logos
          </a>
          <a href="/brand/SHV-Brand-Guidelines.pdf" target="_blank" rel="noopener noreferrer" className={CX.pillGhost}>
            Brand guidelines
          </a>
        </div>
        <p className="mt-3.5 text-[14px] text-neutral-400">ZIP, 2.3 MB: every logo as SVG and PNG, and a short guide. Guidelines are a PDF, 0.7 MB.</p>

        <div className="mt-14 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {ASSETS.map((a) => (
            <Tile key={a.file} a={a} />
          ))}
        </div>

        <div className="mt-[clamp(64px,8vw,104px)]">
          <h3 className="text-[clamp(20px,1.8vw,24px)] font-medium tracking-[-0.025em] text-neutral-950">How to use it</h3>
          <div className="mt-7 border-t border-black/[0.09]">
            {RULES.map((r) => (
              <div key={r.rule} className="grid gap-2 border-b border-black/[0.09] py-6 sm:grid-cols-[minmax(0,0.55fr)_minmax(0,1.6fr)] sm:gap-8">
                <div className="text-[16px] font-medium tracking-[-0.01em] text-neutral-950">{r.rule}</div>
                <div className="max-w-[68ch] text-[15.5px] leading-[1.6] text-neutral-600">{r.detail}</div>
              </div>
            ))}
          </div>
        </div>
      </Band>

      <Band tone="mist">
        <SectionTitle>When you need permission</SectionTitle>
        <Prose>
          <p>
            Editorial use is fine without asking. For anything else, write to us before you publish, and wait for a written
            yes.
          </p>
        </Prose>
        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          <div className="rounded-[22px] bg-white p-8">
            <h3 className="text-[17px] font-medium tracking-[-0.02em]">You can, without asking</h3>
            <ul className="mt-5 space-y-3">
              {ALLOWED.map((t) => (
                <li key={t} className="text-[16px] leading-[1.5] text-neutral-600">
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-[22px] bg-[#06060a] p-8 text-white">
            <h3 className="text-[17px] font-medium tracking-[-0.02em]">Ask us first</h3>
            <ul className="mt-5 space-y-3">
              {ASK_FIRST.map((t) => (
                <li key={t} className="text-[16px] leading-[1.5] text-white/60">
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-10 grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <Prose>
            <p>
              To ask, write to contact@shvgroups.com with who you are, where the logo will appear, how it will be used and
              for how long. A mock-up helps.
            </p>
            <p className="text-[15px] text-neutral-500">
              The SHV Groups name, mark, wordmark and the SHV Sans typeface belong to SHV Groups Pvt. Ltd. SHV Sans is not
              licensed for use outside SHV Groups. Permission to use the logo can be withdrawn.
            </p>
          </Prose>
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <a
              href="mailto:contact@shvgroups.com?subject=Permission%20to%20use%20the%20SHV%20Groups%20logo"
              className={CX.pill}
            >
              Ask for permission
            </a>
          </div>
        </div>
      </Band>
    </>
  );
}
