// src/content/press.ts
//
// Every press item lives here. The listing page and each article read from
// this file, and images come from content/media.ts by key, so a new
// announcement is one entry here plus one image there.
//
// Newest first. The first entry is shown as the featured card.
import type { MediaKey } from "./media";

export type PressItem = {
  slug: string;
  title: string;
  dek: string;
  date: string; // ISO, e.g. 2026-10-08
  type: "Announcement" | "Press release" | "Statement";
  /** Image on cards. */
  media: MediaKey;
  /** Image at the top of the article. Falls back to `media`. */
  heroMedia?: MediaKey;
  /**
   * Put this item in the big card of the homepage "From the notebook"
   * section. The newest featured item across press and notebook wins.
   */
  featured?: boolean;
  /** External or legacy route. Omit to use /resources/press/[slug]. */
  href?: string;
  /** Article body, for items rendered by /resources/press/[slug]. */
  body?: PressBlock[];
};

export type PressBlock =
  | { kind: "p"; text: string }
  | { kind: "h"; text: string }
  | { kind: "quote"; text: string; by: string };

export const PRESS: PressItem[] = [
  {
    slug: "nvidia-inception",
    title: "SHV Groups joins NVIDIA Inception",
    dek: "What membership changes for our research on small, efficient general intelligence, and what it does not.",
    date: "2026-10-08",
    type: "Announcement",
    media: "press-nvidia-inception",
    heroMedia: "press-nvidia-inception-hero",
    featured: true,
    body: [
      { kind: "p", text: "SHV Groups has been accepted into NVIDIA Inception, NVIDIA's programme for startups building on accelerated computing." },
      { kind: "p", text: "We are a two person research lab building general intelligence that works as a catalyst for people rather than a replacement for them. We build it small on purpose. Eunoia Omega targets abstract and interactive reasoning under 450 million parameters, with no language pretraining. Eunoia-4B-mini, released open source on Hugging Face, holds goals and constraints together across long multi-step tasks on any base model. Arena, our live platform, puts autonomous agents against each other in public and keeps every match on the record." },
      { kind: "h", text: "Why this matters to us" },
      { kind: "p", text: "Most of the field treats more compute as the route to more capability. Our bet runs the other way: that capability per unit of energy is the number worth optimising, and that reasoning which fits on modest hardware can go places a datacentre never will. Robotics, instruments, on-premise deployments where data cannot leave the building, and eventually hardware with no network behind it at all." },
      { kind: "p", text: "That bet still runs on silicon, and it depends on getting the most out of very little of it. The parts of the programme we intend to use are the ones that serve exactly that: engineering guidance on training at small scale, TensorRT and Triton for serving compact models efficiently, Jetson for putting reasoning at the edge, and introductions through Inception Capital Connect to investors who fund research on a multi-year horizon." },
      { kind: "h", text: "What does not change" },
      { kind: "p", text: "Inception is not funding, and it does not make NVIDIA a partner in our research or an endorser of our claims. Our programmes keep the evaluation protocols and abandonment thresholds we wrote before building them. Results get published whichever way they go, including the ones that do not support us." },
      { kind: "h", text: "What comes next" },
      { kind: "p", text: "The first full Omega training run, and the transfer curve experiment that decides whether our central claim holds. After that, small scale validation of Eunoia Zeta, a four billion parameter research model carrying what both programmes establish, and model services for organisations that cannot use a hosted frontier API." },
      { kind: "quote", by: "Shaurya Verma, Founder, SHV Groups", text: "I started working toward this at fourteen, wanting a machine that could think alongside a person rather than instead of one. Most of what is being built now goes the other way. Being part of Inception gives a very small team access to the kind of engineering depth that usually only large labs have, and we intend to spend it proving that intelligence does not have to be enormous to be useful." },
      { kind: "h", text: "About SHV Groups" },
      { kind: "p", text: "SHV Groups is an AI research lab building safe general intelligence that acts as a catalyst for people. Its research spans abstract reasoning, internal state and world models, with a stated focus on capability per unit of energy. The company convenes Project Tulips, the Eunoia Foundation's AGI Safety and Alignment Committee, whose charter is published in full." },
    ],
  },
  {
    slug: "legal-press",
    title: "Legal press release",
    dek: "Our statement on the legal AI work.",
    date: "2026-09-01",
    type: "Press release",
    media: "press-legal",
    href: "/resources/press/legal-press",
  },
];

export function pressHref(p: PressItem) {
  return p.href ?? `/resources/press/${p.slug}`;
}

export function formatDate(iso: string) {
  return new Date(iso + "T00:00:00").toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}