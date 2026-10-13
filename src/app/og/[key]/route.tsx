// src/app/og/[key]/route.tsx
//
// The share image for every page, at /og/<key>. Built once at deploy as a
// static 1200 x 630 JPEG, so previews load instantly and cost nothing.
//
//   media.ts key with a picture  → that picture, converted and framed
//   media.ts key without one     → a branded card titled with its alt text
//   "live" media (Omega)         → a branded card with the ASCII Omega
//   OG_CARDS id (index pages)    → a branded title card
//
// Needs `sharp` (npm i sharp). Next already uses it for image optimisation.
import { ImageResponse } from "next/og";
import sharp from "sharp";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { MEDIA, type MediaAsset } from "../../../content/media";
import { OG_CARDS, OG_SIZE, isCard, isMediaKey, ogKeys } from "../../../lib/og";

export const dynamic = "force-static";
export const dynamicParams = false;
export const runtime = "nodejs";

export function generateStaticParams() {
  return ogKeys().map((key) => ({ key }));
}

const { width: W, height: H } = OG_SIZE;
const INDIGO = "#4436e8";

export async function GET(_req: Request, { params }: { params: Promise<{ key: string }> }) {
  const { key } = await params;
  let jpeg: Buffer | null = null;

  if (isCard(key)) {
    jpeg = await card(OG_CARDS[key]);
  } else if (isMediaKey(key)) {
    const asset: MediaAsset = MEDIA[key];
    if (asset.kind === "live") jpeg = await card({ kicker: "Model", title: asset.alt }, "omega");
    else jpeg = (await picture(asset)) ?? (await card({ kicker: kickerFor(key), title: asset.alt }));
  }
  if (!jpeg) return new Response("Not found", { status: 404 });

  return new Response(new Uint8Array(jpeg), {
    headers: {
      "Content-Type": "image/jpeg",
      "Cache-Control": "public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800",
    },
  });
}

/** The small label above a placeholder card's title, from its media key. */
function kickerFor(key: string) {
  const byPrefix: [string, string][] = [
    ["notebook-", "Notebook"],
    ["press-", "Press"],
    ["event-", "Event"],
    ["division-", "Division"],
    ["research-", "Research"],
    ["eunoia-", "Eunoia"],
  ];
  return byPrefix.find(([p]) => key.startsWith(p))?.[1] ?? "SHV Groups";
}

/* ------------------------------------------------------- real pictures */

const RASTER = /\.(png|jpe?g|webp|gif|avif|svg)$/i;

async function readPublic(src: string) {
  return readFile(path.join(process.cwd(), "public", decodeURIComponent(src))).catch(() => null);
}

/**
 * Fit a picture into 1200 x 630. Pictures already close to that shape fill
 * the frame. Others (tall cards, square marks) sit whole in the centre over
 * a blurred, darkened copy of themselves, the way Apple Music frames
 * artwork, so nothing important is cropped away.
 */
async function picture(asset: MediaAsset): Promise<Buffer | null> {
  const src = asset.kind === "video" ? asset.poster ?? asset.fallbackSrc : asset.src;
  if (!src || !RASTER.test(src)) return null;
  const file = await readPublic(src);
  if (!file) return null;

  try {
    const svg = /\.svg$/i.test(src);
    const open = () => sharp(file, { density: svg ? 288 : undefined, animated: false });
    const kernel = asset.pixelated ? "nearest" : "lanczos3";
    const meta = await open().metadata();
    const ratio = (meta.width ?? 1) / (meta.height ?? 1);

    if (ratio > 1.6 && ratio < 2.2) {
      return await open()
        .resize(W, H, { fit: "cover", position: "attention", kernel })
        .flatten({ background: "#000" })
        .jpeg({ quality: 86, mozjpeg: true })
        .toBuffer();
    }

    const back = await open()
      .resize(W, H, { fit: "cover" })
      .flatten({ background: "#05050a" })
      .blur(48)
      .modulate({ brightness: 0.45, saturation: 1.1 })
      .toBuffer();
    const front = await open()
      .resize(W - 96, H - 64, { fit: "inside", kernel, withoutEnlargement: !asset.pixelated })
      .toBuffer();
    return await sharp(back)
      .composite([{ input: front, gravity: "center" }])
      .jpeg({ quality: 86, mozjpeg: true })
      .toBuffer();
  } catch {
    return null;
  }
}

/* ------------------------------------------------------ branded cards */

async function font(weight: 400 | 500): Promise<ArrayBuffer | null> {
  // Inter, the site's typeface. Fetched at build; if the network is not
  // available the card falls back to the built-in sans and still renders.
  try {
    const css = await fetch(`https://fonts.googleapis.com/css2?family=Inter:wght@${weight}&display=swap`, {
      signal: AbortSignal.timeout(5000),
    }).then((r) => r.text());
    const url = css.match(/src:\s*url\(([^)]+)\)\s*format\('(?:truetype|opentype)'\)/)?.[1];
    if (!url) return null;
    return await fetch(url, { signal: AbortSignal.timeout(5000) }).then((r) => r.arrayBuffer());
  } catch {
    return null;
  }
}

/**
 * The card background: black (or Omega's deep blue) with soft light from
 * the top right. Painted as SVG by sharp, which renders smooth gradients;
 * the card renderer's own radial gradients band and clip.
 */
async function backdrop(omega: boolean) {
  const light = omega ? "#6e8cff" : INDIGO;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
    <defs>
      <linearGradient id="b" x1="0" y1="0" x2="0.45" y2="1">
        <stop offset="0" stop-color="${omega ? "#070a1f" : "#000"}"/>
        <stop offset="0.55" stop-color="${omega ? "#0b1240" : "#000"}"/>
        <stop offset="1" stop-color="${omega ? "#050714" : "#000"}"/>
      </linearGradient>
      <radialGradient id="g" cx="${W - 150}" cy="-40" r="620" gradientUnits="userSpaceOnUse">
        <stop offset="0" stop-color="${light}" stop-opacity="${omega ? 0.42 : 0.55}"/>
        <stop offset="0.45" stop-color="${light}" stop-opacity="${omega ? 0.16 : 0.2}"/>
        <stop offset="1" stop-color="${light}" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <rect width="${W}" height="${H}" fill="url(#b)"/>
    <rect width="${W}" height="${H}" fill="url(#g)"/>
  </svg>`;
  const png = await sharp(Buffer.from(svg)).png().toBuffer();
  return `data:image/png;base64,${png.toString("base64")}`;
}

async function markDataUri() {
  const file = (await readPublic("/media/shv-mark-white.png")) ?? (await readPublic("/media/email/shv-mark-white.png"));
  return file ? `data:image/png;base64,${file.toString("base64")}` : null;
}

/**
 * Omega's mark as characters: an Ω sampled onto a grid and written in 0s
 * and 1s, the same look as the live animation on the site. Digits share one
 * width in almost every font, so the rows line up without a monospace face.
 */
async function asciiOmega(cols: number, rows: number) {
  // The glyph is drawn as geometry rather than typed, so it never depends
  // on which fonts the build machine has.
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="480" height="480">
    <g fill="none" stroke="#fff" stroke-width="13" stroke-linecap="butt">
      <path d="M35.6 76 A33 33 0 1 1 64.4 76" />
      <path d="M35.6 76 L39 86" /><path d="M64.4 76 L61 86" />
    </g>
    <rect x="13" y="82" width="29" height="9" fill="#fff" />
    <rect x="58" y="82" width="29" height="9" fill="#fff" />
  </svg>`;
  const { data } = await sharp(Buffer.from(svg))
    .ensureAlpha()
    .resize(cols, rows, { fit: "fill" })
    .raw()
    .toBuffer({ resolveWithObject: true });
  let seed = 7;
  const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const lines: { on: boolean; text: string }[][] = [];
  for (let y = 0; y < rows; y++) {
    const runs: { on: boolean; text: string }[] = [];
    for (let x = 0; x < cols; x++) {
      const on = data[(y * cols + x) * 4 + 3] > 90;
      const ch = rand() > 0.5 ? "1" : "0";
      const last = runs[runs.length - 1];
      if (last && last.on === on) last.text += ch;
      else runs.push({ on, text: ch });
    }
    lines.push(runs);
  }
  return lines;
}

async function card(c: { kicker: string; title: string }, variant: "default" | "omega" = "default") {
  const omega = variant === "omega";
  const [regular, medium, mark, bg] = await Promise.all([font(400), font(500), markDataUri(), backdrop(omega)]);
  const fonts = [
    ...(regular ? [{ name: "Inter", data: regular, weight: 400 as const, style: "normal" as const }] : []),
    ...(medium ? [{ name: "Inter", data: medium, weight: 500 as const, style: "normal" as const }] : []),
  ];
  const ascii = omega ? await asciiOmega(46, 26) : null;
  const size = c.title.length > 60 ? 54 : c.title.length > 34 ? 64 : 78;

  const image = new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          background: "#000",
          color: "#fff",
          // only name Inter if it loaded; an undefined family breaks the renderer
          ...(regular ? { fontFamily: "Inter" } : {}),
          padding: "64px 72px",
        }}
      >
        <img src={bg} width={W} height={H} alt="" style={{ position: "absolute", top: 0, left: 0 }} />
        {ascii && (
          <div
            style={{
              position: "absolute",
              right: 56,
              top: 70,
              display: "flex",
              flexDirection: "column",
              fontSize: 17,
              lineHeight: "18.6px",
              letterSpacing: 1.2,
            }}
          >
            {ascii.map((runs, y) => (
              <div key={y} style={{ display: "flex" }}>
                {runs.map((r, i) => (
                  <span
                    key={i}
                    style={{ color: r.on ? `rgba(${235 - y * 2},${240 - y * 2.4},255,0.92)` : "rgba(140,160,255,0.07)" }}
                  >
                    {r.text}
                  </span>
                ))}
              </div>
            ))}
          </div>
        )}

        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: "100%" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            {mark && <img src={mark} width={44} height={44} alt="" />}
            <div style={{ fontSize: 28, fontWeight: 500, letterSpacing: -0.5 }}>SHV Groups</div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", maxWidth: omega ? 520 : 940 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 26, color: "rgba(255,255,255,.62)" }}>
              <div style={{ width: 10, height: 10, borderRadius: 10, background: omega ? "#8ea6ff" : INDIGO, display: "flex" }} />
              {c.kicker}
            </div>
            <div
              style={{
                marginTop: 20,
                fontSize: size,
                fontWeight: 500,
                lineHeight: 1.04,
                letterSpacing: size * -0.035,
              }}
            >
              {c.title}
            </div>
          </div>

          <div style={{ display: "flex", fontSize: 22, color: "rgba(255,255,255,.45)" }}>shvgroups.com</div>
        </div>
      </div>
    ),
    { ...OG_SIZE, fonts: fonts.length ? fonts : undefined },
  );

  const png = Buffer.from(await image.arrayBuffer());
  return sharp(png).jpeg({ quality: 90, mozjpeg: true }).toBuffer();
}
