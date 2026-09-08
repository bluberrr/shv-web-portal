// src/content/divisions.ts
//
// Hospitality removed. Status is honest per division: two are active, the rest
// carry vision written as vision, never as capability. Every "Planned"
// division opens by saying so, because a page that reads as active work when
// it isn't is the one thing that costs a young lab its credibility.
import type { Status } from "../components/page/PageKit";
import type { Block } from "../components/page/Blocks";
import type { MediaKey } from "./media";

export type Division = {
  slug: string;
  name: string;
  short: string;
  status: Status;
  lede: string;
  summary: string;
  media: MediaKey;
  blocks: Block[];
};

export const DIVISIONS: Division[] = [
  /* ------------------------------------------------------ ACTIVE */
  {
    slug: "tech-and-research",
    name: "SHV Tech & Research",
    short: "Tech & Research",
    status: "Open",
    summary: "The core lab. Models, architectures, and the research they come out of.",
    lede:
      "The core lab. Every model on this site was designed here, and most of them were broken here first, on purpose, before anyone else saw them.",
    media: "division-tech-research",
    blocks: [
      {
        kind: "prose",
        title: "What this division is responsible for.",
        paras: [
          "Tech & Research owns the intelligence itself — the models, the research programmes behind them, and the standards that decide when something is ready to leave the lab.",
          "It is deliberately slow. Work here is measured against whether a claim survives its own falsification test, not against a release schedule.",
        ],
      },
      {
        kind: "cards",
        title: "What is being built here.",
        tone: "mist",
        items: [
          {
            title: "Eunoia Omega",
            body: "Abstract and interactive reasoning at sub-billion scale, with a pre-registered claim about cost falling as experience accumulates.",
            media: "eunoia-omega",
          },
          {
            title: "Eunoia Zeta",
            body: "A system built around an internal state that evolves on its own, where the settling of that state is the thinking.",
            media: "velin",
          },
          {
            title: "Eunoia Sigma",
            body: "A world model that predicts what happens next in a situation rather than what word comes next in a sentence.",
            media: "eunoia-sigma",
          },
        ],
      },
      {
        kind: "prose",
        title: "How work leaves this division.",
        paras: [
          "Nothing moves to AI Systems on enthusiasm. A programme ships when it has results that survive the evaluation protocol written before it started, and it is abandoned when it hits a threshold that was also fixed in advance.",
          "Both outcomes are published. A claim that fails its own test is still a finding, and burying it would make every other number we report worth less.",
        ],
      },
    ],
  },
  {
    slug: "ai-systems",
    name: "SHV AI Systems",
    short: "AI Systems",
    status: "Open",
    summary: "Turning research into things people can actually run.",
    lede:
      "The distance between a result and a system somebody can depend on is most of the work. This division covers that distance.",
    media: "division-ai-systems",
    blocks: [
      {
        kind: "prose",
        title: "Research that nobody can run is not finished.",
        paras: [
          "AI Systems takes what comes out of the lab and makes it into something with an interface, a failure mode you can plan around, and a version number.",
          "Today that means the long-horizon reasoning layer, its open repository, and the reference build. The API surface for the larger models comes later, and we would rather say so than publish a page describing endpoints that do not exist.",
        ],
      },
      {
        kind: "split",
        title: "What is live now.",
        tone: "mist",
        media: "axiom",
        ratio: "4/5",
        caption: "Media slot — the layer in use",
        paras: [
          "Eunoia-4b-mini is open source and works on any base model. It is the one thing here you can install this afternoon.",
          "Everything else on the platform roadmap — console, keys, SDKs — is in progress and marked as such wherever it appears.",
        ],
      },
      {
        kind: "prose",
        title: "Deployment on your terms.",
        paras: [
          "Some of the organisations we expect to work with cannot send data anywhere. On-premise and tightly controlled deployments are treated as a first-class case rather than an exception, and that constraint shapes what we build rather than being bolted on afterwards.",
        ],
      },
    ],
  },

  /* -------------------------------------------------- IN RESEARCH */
  {
    slug: "bioengineering-neural-biology",
    name: "SHV BioEngineering & Neural Biology",
    short: "BioEngineering & Neural Biology",
    status: "In research",
    summary: "Learning from biology, and eventually giving something back to it.",
    lede:
      "Biology solved continual learning, energy efficiency and graceful failure long before we started trying. This division studies how — and asks what intelligence could eventually give back.",
    media: "division-bio",
    blocks: [
      {
        kind: "prose",
        title: "Where this division actually is.",
        paras: [
          "This is a research direction, not a laboratory with wet benches. Today the work is computational: what biological learning tells us about building systems that keep learning without erasing what they knew.",
          "The vision below is vision. It is written here because it explains why the division exists and what it is aiming at, not because any of it is underway.",
        ],
      },
      {
        kind: "claim",
        tone: "mist",
        text: "A brain rewires itself for eighty years without ever being retrained from scratch.",
      },
      {
        kind: "split",
        title: "What biology already solved.",
        media: "eunoia-sigma",
        ratio: "4/5",
        caption: "Media slot — neural structure",
        paras: [
          "A model updated on something new tends to lose what it knew before. Biological systems do not have this problem in the same way: they consolidate, prune, replay, and keep going, at a power budget that would not run a light bulb.",
          "That is not a metaphor we find pretty. It is a set of mechanisms that work, in a system that has been under selection pressure far longer than our field has existed, and it is the direct source of how Eunoia Sigma is designed.",
        ],
      },
      {
        kind: "cards",
        title: "What we want intelligence to be able to do here.",
        intro:
          "None of this is work in progress. It is what the division is pointed at, stated plainly so it can be judged later.",
        tone: "mist",
        items: [
          {
            title: "Understand disease as a system",
            body: "Most serious illness is not one broken part but a system that has settled into a bad state. Reasoning that holds a whole system in view is the kind of tool that problem has been waiting for.",
            media: "eunoia-zeta",
          },
          {
            title: "Compress the research cycle",
            body: "The slow step in medicine is rarely the idea — it is the years between having one and knowing whether it was right. Anything that shortens that loop is worth more than another model that writes well.",
            media: "division-ai-systems",
          },
          {
            title: "Extend what a person can do",
            body: "Long term, the interface between biological and artificial systems is where this division points. That work is decades out and we treat it accordingly.",
            media: "crsto",
          },
        ],
      },
      {
        kind: "prose",
        title: "The standard we intend to hold.",
        paras: [
          "Health is the domain where overclaiming does the most damage, and it is the domain where it is most tempting. Nothing from this division will be described as a medical capability until it has been through people whose job is to say no.",
          "Until then, this page describes an intention. We would rather be judged on that later than be believed now.",
        ],
      },
    ],
  },

  /* ------------------------------------------------------ PLANNED */
  {
    slug: "space-defense-robotics",
    name: "SHV Space, Defense & Robotics",
    short: "Space, Defense & Robotics",
    status: "Planned",
    summary: "Intelligence for places where nobody can help you.",
    lede:
      "The environments where autonomy matters most are the ones where asking for instructions is not an option. This division does not exist yet — this is what it is for.",
    media: "division-space",
    blocks: [
      {
        kind: "prose",
        title: "Nothing here has started.",
        paras: [
          "No work is underway in this division. There is no team, no programme, and nothing to request access to. What follows is why we intend to build it, written now so it can be held against us later.",
        ],
      },
      {
        kind: "claim",
        tone: "ink",
        text: "A probe at Jupiter is forty minutes from an answer. It has to decide alone.",
      },
      {
        kind: "split",
        title: "Space is an autonomy problem before it is a rocket problem.",
        media: "division-ai-systems",
        ratio: "4/5",
        caption: "Media slot — spacecraft or deep-space imagery",
        paras: [
          "Every kilometre of distance makes remote control less viable. Beyond a certain range a craft is not being operated at all — it is being trusted, and everything it does between transmissions it does on its own judgement.",
          "That is the same problem we are already working on: reasoning that holds across a long horizon, adapts to an environment nobody could fully specify in advance, and does not drift from what it was sent to do. We are approaching it through benchmarks today because that is where it can be measured. The application is elsewhere.",
        ],
      },
      {
        kind: "cards",
        title: "Where we think this leads.",
        intro: "Four directions, in rough order of how soon they could matter.",
        tone: "mist",
        items: [
          {
            title: "Earth observation",
            body: "Satellites already record far more of this planet than anyone will ever look at. The bottleneck is not sensing, it is judgement — knowing which few frames out of millions someone needs to see today.",
            media: "eunoia-zeta",
          },
          {
            title: "Climate systems",
            body: "Climate is the long-horizon problem: slow, coupled, and punishing to model. Systems that reason about how a situation develops rather than how a sentence continues are the right shape of tool for it.",
            media: "eunoia-sigma",
          },
          {
            title: "Robotics",
            body: "A model that reasons well and cannot act changes nothing physical. Robotics is where a world model stops being a claim and starts being testable against the floor.",
            media: "crsto",
          },
          {
            title: "Deep-space autonomy",
            body: "Missions that operate for years past the point of useful contact, making decisions their designers could not have enumerated. The furthest out, and the reason the rest is worth doing.",
            media: "division-space",
          },
        ],
      },
      {
        kind: "points",
        title: "On the defense part of the name.",
        intro:
          "It sits in the division title, so it deserves a direct answer rather than a paragraph that avoids the question.",
        items: [
          "Any work in this area will operate under human control, with review that can stop it.",
          "We will publish what we are prepared to defend, and decline work we are not.",
          "Autonomy in high-stakes environments is a safety problem before it is a capability problem, and we intend to treat it in that order.",
          "None of this is active. When it is, this page changes and says so.",
        ],
      },
    ],
  },
  {
    slug: "creative-arts",
    name: "SHV Creative & Arts",
    short: "Creative & Arts",
    status: "Planned",
    summary: "Tools for people who make things, built to keep them in the work.",
    lede:
      "Not yet a working division. The intent is tools that extend what a person can make, without quietly becoming the author.",
    media: "division-creative",
    blocks: [
      {
        kind: "prose",
        title: "Nothing here has started.",
        paras: [
          "No work is underway. This page states an intent so it can be judged when there is something to judge.",
        ],
      },
      {
        kind: "prose",
        title: "The position.",
        tone: "mist",
        paras: [
          "Most creative tooling in this field is pointed at replacing the slow part of making something, which is usually the part where the decisions happen. We are interested in the opposite: tools that carry the tedium and leave the judgement where it was.",
          "The test we would want to be held to is whether the person using it still recognises the result as theirs.",
        ],
      },
    ],
  },
];

export function findDivision(slug: string) {
  return DIVISIONS.find((d) => d.slug === slug);
}