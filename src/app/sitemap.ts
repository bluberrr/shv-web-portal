// src/app/sitemap.ts → /sitemap.xml
//
// Built from the content files, so a new model, paper, division, press item
// or notebook post is listed the moment it is added. Only the hand-made
// pages below need adding by hand.
import type { MetadataRoute } from "next";
import { MODELS, SYSTEMS, RESEARCH } from "../content/catalog";
import { DIVISIONS } from "../content/divisions";
import { PRESS, pressHref } from "../content/press";
import { NOTEBOOK, postHref } from "../content/notebook";
import { absolute } from "../lib/seo";

type Entry = MetadataRoute.Sitemap[number];

/** Pages that are not generated from a content file. */
const PAGES: { path: string; priority: number; freq: Entry["changeFrequency"] }[] = [
  { path: "/catalyst", priority: 0.8, freq: "weekly" },
  { path: "/catalyst/partners", priority: 0.6, freq: "weekly" },
  { path: "/", priority: 1, freq: "weekly" },
  { path: "/models", priority: 0.9, freq: "monthly" },
  { path: "/systems", priority: 0.8, freq: "monthly" },
  { path: "/research", priority: 0.8, freq: "monthly" },
  { path: "/eunoia", priority: 0.8, freq: "monthly" },
  { path: "/platforms/arena", priority: 0.8, freq: "weekly" },
  { path: "/divisions", priority: 0.6, freq: "monthly" },
  { path: "/resources/blog", priority: 0.7, freq: "weekly" },
  { path: "/resources/press", priority: 0.7, freq: "weekly" },
  { path: "/resources/events", priority: 0.5, freq: "monthly" },
  { path: "/tulips", priority: 0.6, freq: "monthly" },
  { path: "/tulips/charter", priority: 0.5, freq: "yearly" },
  { path: "/tulips/join", priority: 0.5, freq: "yearly" },
  // pages that live in your own code (company section)
  { path: "/company/about", priority: 0.6, freq: "monthly" },
  { path: "/company/vision", priority: 0.5, freq: "monthly" },
  { path: "/company/founder", priority: 0.5, freq: "monthly" },
  { path: "/company/careers", priority: 0.5, freq: "monthly" },
  { path: "/company/contact", priority: 0.5, freq: "yearly" },
  { path: "/legal/privacy", priority: 0.3, freq: "yearly" },
  { path: "/legal/terms", priority: 0.3, freq: "yearly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const seen = new Set<string>();
  const out: MetadataRoute.Sitemap = [];
  const add = (path: string, priority: number, changeFrequency: Entry["changeFrequency"], date?: string) => {
    if (/^https?:/.test(path) || seen.has(path)) return;
    seen.add(path);
    out.push({ url: absolute(path), lastModified: date ? new Date(date + "T00:00:00Z") : now, changeFrequency, priority });
  };

  PAGES.forEach((p) => add(p.path, p.priority, p.freq));
  MODELS.forEach((m) => add(`/models/${m.slug}`, 0.9, "monthly"));
  SYSTEMS.forEach((s) => add(`/systems/${s.slug}`, 0.8, "monthly"));
  RESEARCH.forEach((r) => add(`/research/${r.slug}`, 0.7, "monthly"));
  DIVISIONS.forEach((d) => add(`/divisions/${d.slug}`, 0.5, "monthly"));
  PRESS.forEach((p) => add(pressHref(p), 0.7, "yearly", p.date));
  NOTEBOOK.forEach((p) => add(postHref(p), 0.7, "yearly", p.date));
  return out;
}
