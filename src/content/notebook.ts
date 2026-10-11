// src/content/notebook.ts
//
// EVERY NOTEBOOK POST, IN ONE LIST.
//
// Add a post here and it appears everywhere on its own:
//   · the homepage "From the notebook" section (big card or side column)
//   · the /resources/blog index
//   · its own article page at /resources/blog/<slug>, if it has a `body`
//
// WHICH POST GETS THE BIG CARD
//   1. a post with `featured: true` (if several, the newest of them)
//   2. otherwise the newest post that is not an event
// Everything else fills the side column, newest first.
//
// A post with its own hand-built page (like The End of Brute Force) sets
// `href` to that page and leaves out `body`. It still appears in the feed.
import type { MediaKey } from "./media";

export type NotebookBlock =
  | { kind: "p"; text: string }
  | { kind: "h"; text: string }
  | { kind: "quote"; text: string; by?: string };

export type NotebookPost = {
  slug: string;
  title: string;
  /** One or two sentences. Shown under the big card and on the index. */
  dek: string;
  /** ISO date, YYYY-MM-DD. Posts without one sort after dated posts. */
  date?: string;
  /** Short label on the card: "Notebook", "Argument", "Event" ... */
  kind: "Notebook" | "Argument" | "Essay" | "Event";
  /** Key into content/media.ts. Change the picture there. */
  media: MediaKey;
  author?: string;
  /** Pin this post to the big card. */
  featured?: boolean;
  /** Its own page or an outside link. Omit to use /resources/blog/<slug>. */
  href?: string;
  /** Article text, for posts rendered by the shared template. */
  body?: NotebookBlock[];
};

export const NOTEBOOK: NotebookPost[] = [
  {
    slug: "why-emotional-ai-is-more-than-a-feature",
    title: "Why emotional AI is more than a feature",
    dek: "Presence is not an interface polish step. If a system is going to sit beside someone for years, the layer that carries tone and memory has to be built at the same depth as everything else.",
    kind: "Notebook",
    media: "notebook-emotional-ai",
    author: "Shaurya Verma",
    featured: true,
    body: [
      { kind: "p", text: "Most systems treat emotional intelligence as an extra mode or a gesture in the interface. SHV treats it as a first-class layer of the system." },
      { kind: "p", text: "When an AI is aware of tone, attachment and moments of crisis, it has to carry responsibility for that awareness. That changes modelling choices, deployment decisions, and who is given access." },
    ],
  },
  {
    slug: "the-end-of-brute-force-ai",
    title: "The end of brute force: why the future of AI isn't bigger models",
    dek: "Why the next era of AI will be defined by efficient architectures instead of brute-force scaling.",
    date: "2026-03-13",
    kind: "Essay",
    media: "notebook-brute-force",
    author: "Shaurya Verma",
    href: "/resources/blog/The-End-of-Brute-Force-AI",
  },
  {
    slug: "designing-eunoia-from-theory-to-architecture",
    title: "Designing Eunoia as a generational engine",
    dek: "Eunoia is designed as an evolving engine, not a single frozen checkpoint.",
    kind: "Notebook",
    media: "notebook-generational",
    author: "Shaurya Verma",
    body: [
      { kind: "p", text: "The core idea behind Eunoia is generational: each version inherits from the last, but is allowed to grow, branch and experiment." },
      { kind: "p", text: "That requires careful tracking of behaviour and safety constraints across generations, so that progress never means forgetting or destabilising what came before." },
    ],
  },
  {
    slug: "a-wooden-log-and-an-iron-bracelet",
    title: "A wooden log and an iron bracelet",
    dek: "Why general intelligence may be a property of the whole system rather than of any single model inside it.",
    kind: "Argument",
    media: "notebook-log-bracelet",
    href: "/eunoia",
  },

];

/* --------------------------------------------------------------- helpers */

const time = (p: NotebookPost) => (p.date ? Date.parse(p.date) : -Infinity);

/** All posts, newest first. Undated posts keep their order, after dated ones. */
export function notebookSorted(): NotebookPost[] {
  return NOTEBOOK.map((p, i) => ({ p, i }))
    .sort((a, b) => time(b.p) - time(a.p) || a.i - b.i)
    .map(({ p }) => p);
}

/** The big-card post, and everything else in display order. */
export function notebookFeed(): { featured: NotebookPost | undefined; rest: NotebookPost[] } {
  const all = notebookSorted();
  const featured = all.find((p) => p.featured) ?? all.find((p) => p.kind !== "Event") ?? all[0];
  return { featured, rest: all.filter((p) => p !== featured) };
}

export function postHref(p: NotebookPost) {
  return p.href ?? `/resources/blog/${p.slug}`;
}

/** The small label under a card: "Event · June 2026", "Essay", ... */
export function postTag(p: NotebookPost) {
  if (p.kind === "Event" && p.date) {
    const d = new Date(p.date + "T00:00:00");
    return `Event · ${d.toLocaleDateString("en-GB", { month: "long", year: "numeric" })}`;
  }
  return p.kind;
}

export function postDate(p: NotebookPost) {
  if (!p.date) return "";
  return new Date(p.date + "T00:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
}