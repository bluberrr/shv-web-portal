// src/content/media.ts
//
// THE ONE PLACE YOU CHANGE AN IMAGE.
//
// Every card, header and figure across the site looks its media up here by
// key. Set `src` once and it updates the homepage, the index page, the
// related-items rail and anywhere else that entry appears. An inner page can
// still use extra media of its own — that is the only case where a file path
// belongs in a component.
//
// HOW TO ADD AN IMAGE
//   1. drop the file in  public/media/
//   2. set `src` on the matching entry below
//   3. that is the whole job
//
// Leave `src` undefined and the generated placeholder art is used instead, so
// the site never breaks while assets are still being made.
//
// VIDEO / ANIMATED WEBP
//   kind: "video"  → .mp4, muted looping autoplay, poster optional
//   kind: "image"  → .png .jpg .webp, including ANIMATED webp
//   kind: "live"   → drawn in code, no file. Set `live` to pick the drawing.
//   Animated WebP must be `unoptimized`, or Next flattens it to one frame.
//   Pixel art must set `pixelated`, or the browser smooths the upscale.

export type MediaAsset = {
  /** Path under /public. Omit to fall back to generated art. */
  src?: string;
  /**
   * "live" draws the picture in code instead of loading a file. Set `live`
   * to say which drawing. Used for Omega's ASCII mark.
   */
  kind?: "image" | "video" | "live";
  live?: "omega-ascii";
  /** Poster frame for video. */
  poster?: string;
  /** Fallback still if a video fails to load. */
  fallbackSrc?: string;
  /** Describe the picture. Empty string only if it is purely decorative. */
  alt: string;
  /** Nearest-neighbour scaling. Required for pixel art. */
  pixelated?: boolean;
  /** Animated WebP or GIF — skips Next's optimiser. */
  animated?: boolean;
  /** Palette index for the generated placeholder. */
  seed: number;
};

export const MEDIA = {
  catalyst: { alt: "SHV Catalyst 2027, an online research hackathon", src: "/catalyst/og.jpg", seed: 3 },
  /* ---------------------------------------------------------- models */
  // Live ASCII mark (SHV logo forms, dissolves, becomes Omega), drawn in
  // code. Same animation as the Omega launch page. To go back to the video:
  // kind: "video", src: "/media/omega.mp4"
  "eunoia-omega": {
    alt: "Eunoia Omega",
    kind: "live",
    live: "omega-ascii",
    seed: 0,
  },
  "eunoia-zeta": { alt: "Eunoia Zeta", src: "/media/zeta.png", seed: 0 },
  "eunoia-sigma": { alt: "Eunoia Sigma", src: "/media/sigma.png", seed: 0 },
  "eunoia-agi": { alt: "The Eunoia programme", seed: 3 },

  /* --------------------------------------------------------- systems */
  "eunoia-4b-mini": { alt: "Eunoia-4b-mini", src: "/media/4b.png", seed: 0 },
  velin: { alt: "Velin", src: "/media/v2.png", seed: 0 },

  arena: {
    src: "/video/arena.mp4",
    kind: "video",
    fallbackSrc: "/video/arena.webp",
    alt: "Two agents facing each other in The Cage, drawn as pixel art",
    pixelated: true,
    seed: 4,
  },

  /* -------------------------------------------------------- research */
  "mg-sglora": { alt: "MG-SGLoRA", src: "/media/mg.svg", seed: 0 },
  axiom: { alt: "Axiom", src: "/media/axiom.svg", seed: 0 },
  "research-ecad": {
    alt: "Simulated telescope cutouts: typical galaxies, instrument artifacts and injected anomalies",
    src: "/research/ecad/simulated-sky.png",
    seed: 3,
  },
  crsto: { alt: "CRSTO", src: "/media/crsto.svg", seed: 0 },
  "research-policy": { alt: "Publication policy", seed: 2 },

  /* -------------------------------------------------------- notebook */
  "notebook-brute-force": {
    alt: "The end of brute force",
    src: "/media/brute.webp",
    animated: true,
    seed: 5,
  },
  "notebook-emotional-ai": { alt: "Why emotional AI is more than a feature", seed: 5 },
  "notebook-identity": {
    alt: "The SHV Groups lockup, white on ink",
    src: "/media/identity.png",
    seed: 0,
  },
  // Vincent van Gogh, Almond Blossom, 1890. Van Gogh Museum, Amsterdam. Public domain.
  "notebook-generational": {
    alt: "Almond Blossom by Vincent van Gogh, 1890: white blossom on branching almond boughs against a blue sky",
    src: "/media/almond-blossom.jpg",
    seed: 6,
  },
  "notebook-kingdom-of-science": {
    alt: "Two million years on one line: darkness, a flame kept alive about a million years ago, and the first power stations in 1882",
    src: "/media/kingdom-of-science.jpg",
    seed: 4,
  },
  "notebook-log-bracelet": { alt: "A wooden log and an iron bracelet", seed: 4 },
  "event-lokaksema": { alt: "Lokaksema 2026", seed: 1 },
  // the Arena research post; same film as the Arena card until it has its own
  "notebook-arena": {
    src: "/video/arena.mp4",
    kind: "video",
    fallbackSrc: "/video/arena.mp4",
    alt: "Two agents facing each other in The Cage, drawn as pixel art",
    pixelated: true,
    seed: 4,
  },

  /* ----------------------------------------------------------- press */
  // card image (painted background) and article hero (transparent)
    "press-nvidia-inception": {
    alt: "SHV Groups and the NVIDIA Inception Program logos",
    src: "/media/shvxnvidia.gif",
    animated: true,
    seed: 5,
  },
  "press-nvidia-inception-hero": {
    alt: "SHV Groups and the NVIDIA Inception Program logos",
    src: "/media/shvxnvidia.gif",
    animated: true,
    seed: 5,
  },
  "press-annual-report-2026": {
    alt: "The cover of the SHV Groups 2026 annual report on an ink background",
    src: "/media/annual-report-2026.jpg",
    seed: 1,
  },
  "press-annual-report-2026-hero": {
    alt: "The cover and two inside pages of the SHV Groups 2026 annual report",
    src: "/media/annual-report-2026-hero.png",
    seed: 1,
  },
  "press-legal": {
    alt: "Legal press release",
    src: "/media/Pressreleasepreview.png",
    seed: 3,
  },

  /* ------------------------------------------------------- divisions */
  "division-tech-research": { alt: "Tech & Research", seed: 0 },
  "division-ai-systems": { alt: "AI Systems", seed: 5 },
  "division-bio": { alt: "BioEngineering & Neural Biology", seed: 2 },
  "division-space": { alt: "Space, Defense & Robotics", seed: 3 },
  "division-creative": { alt: "Creative & Arts", seed: 7 },
  "division-apeiron": {
    alt: "An observatory dome open under the southern Milky Way, its telescope pointed at Webb's first deep field",
    src: "/space/posters/apeiron-og.jpg",
    seed: 3,
  },
  "division-robotics": { alt: "Robotics", seed: 4 },
} satisfies Record<string, MediaAsset>;

export type MediaKey = keyof typeof MEDIA;

export function getMedia(key: MediaKey): MediaAsset {
  return MEDIA[key];
}