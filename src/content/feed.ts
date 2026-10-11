// src/content/feed.ts
//
// The homepage "From the notebook" feed: notebook posts and press items
// together, in one stream. Nothing to maintain here. It reads
// content/notebook.ts and content/press.ts and decides the layout itself.
//
// THE BIG CARD goes to the NEWEST item marked `featured: true`, whether it
// is a press item or a notebook post. So publishing a newer featured post
// automatically moves the old one down into the side column.
// If nothing is featured, the newest item that is not an event takes it.
//
// THE SIDE COLUMN is everything else, newest first.
import type { MediaKey } from "./media";
import { NOTEBOOK, postHref, postTag } from "./notebook";
import { PRESS, pressHref } from "./press";

export type FeedItem = {
  key: string;
  title: string;
  dek: string;
  date?: string;
  /** small label on the card: "Announcement", "Essay", "Event · June 2026" */
  tag: string;
  href: string;
  media: MediaKey;
  featured: boolean;
  isEvent: boolean;
};

function allItems(): FeedItem[] {
  const posts: FeedItem[] = NOTEBOOK.map((p) => ({
    key: `notebook:${p.slug}`,
    title: p.title,
    dek: p.dek,
    date: p.date,
    tag: postTag(p),
    href: postHref(p),
    media: p.media,
    featured: !!p.featured,
    isEvent: p.kind === "Event",
  }));
  const press: FeedItem[] = PRESS.map((p) => ({
    key: `press:${p.slug}`,
    title: p.title,
    dek: p.dek,
    date: p.date,
    tag: p.type,
    href: pressHref(p),
    media: p.media,
    featured: !!p.featured,
    isEvent: false,
  }));
  // newest first; undated items after dated ones, in the order they were written
  const time = (x: FeedItem) => (x.date ? Date.parse(x.date) : -Infinity);
  return [...posts, ...press]
    .map((x, i) => ({ x, i }))
    .sort((a, b) => time(b.x) - time(a.x) || a.i - b.i)
    .map(({ x }) => x);
}

export function homeFeed(): { featured: FeedItem | undefined; rest: FeedItem[] } {
  const all = allItems();
  const featured = all.find((x) => x.featured) ?? all.find((x) => !x.isEvent) ?? all[0];
  return { featured, rest: all.filter((x) => x !== featured) };
}