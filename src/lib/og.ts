// src/lib/og.ts
//
// SHARE IMAGES (the picture WhatsApp, LinkedIn, X, Slack, iMessage and
// Google show when someone pastes a link).
//
// Every page points at /og/<key>, where <key> is either:
//   · a key from content/media.ts. The picture you set there becomes the
//     share image, converted to a 1200 x 630 JPEG at build time. Change the
//     picture in media.ts and the share image follows on the next deploy.
//   · a card id from OG_CARDS below, for pages without a picture of their
//     own (index pages, legal pages). These are drawn as branded title cards.
//
// A media entry with no file yet (a placeholder), a video with no still, or
// a "live" drawing gets a branded card too, titled with its `alt` text, so
// a share never shows a blank box.
//
// Why convert at all: LinkedIn, WhatsApp and Facebook do not reliably show
// .webp, .svg or animated images in previews, and want roughly 1.91 : 1.
import { MEDIA, type MediaKey } from "../content/media";

export const OG_SIZE = { width: 1200, height: 630 } as const;

/** Branded title cards for pages that have no picture of their own. */
export const OG_CARDS = {
  home: { kicker: "AI research lab", title: "Where intelligence meets presence." },
  models: { kicker: "Models", title: "Three models. Three different bets." },
  systems: { kicker: "Systems", title: "Built to be used, not just published." },
  research: { kicker: "Research", title: "We publish when there are results." },
  divisions: { kicker: "Divisions", title: "One company, several frontiers." },
  notebook: { kicker: "Notebook", title: "From the notebook." },
  press: { kicker: "Press", title: "Announcements and statements." },
  developers: { kicker: "For developers", title: "One thing you can use today." },
  eunoia: { kicker: "The programme", title: "Eunoia is not a model." },
  tulips: { kicker: "Eunoia Foundation", title: "Project Tulips" },
  charter: { kicker: "Project Tulips", title: "The charter." },
  join: { kicker: "Project Tulips", title: "Join the committee." },
  privacy: { kicker: "Legal", title: "Privacy Policy" },
  terms: { kicker: "Legal", title: "Terms of Use" },
} as const satisfies Record<string, { kicker: string; title: string }>;

export type OgCardId = keyof typeof OG_CARDS;
export type OgKey = MediaKey | OgCardId;

export function isCard(key: string): key is OgCardId {
  return key in OG_CARDS;
}

export function isMediaKey(key: string): key is MediaKey {
  return key in MEDIA;
}

/** Every share image the site can serve. Built once, at deploy. */
export function ogKeys(): OgKey[] {
  return [...(Object.keys(OG_CARDS) as OgCardId[]), ...(Object.keys(MEDIA) as MediaKey[])];
}

/** Site-relative URL of a share image. metadataBase makes it absolute. */
export function ogPath(key: OgKey) {
  return `/og/${key}`;
}

/** Text that describes the share image, for screen readers and crawlers. */
export function ogAlt(key: OgKey) {
  if (isCard(key)) return `${OG_CARDS[key].title.replace(/\.$/, "")} · SHV Groups`;
  return MEDIA[key].alt || "SHV Groups";
}
