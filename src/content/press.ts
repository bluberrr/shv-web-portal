// src/content/press.ts
//
// Every press item lives here. The listing page and each article read from
// this file, and images come from content/media.ts by key, so a new
// announcement is one entry here plus one image there.
//
// Newest first. The first entry is shown as the featured card.
import type { MediaKey } from "./media";
import type { NotebookBlock } from "./notebook";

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

/**
 * Press articles use the same blocks as notebook posts (p, h, h3, quote,
 * list, figure, stats, table, cta, image, refs) and the same renderer,
 * components/blog/PostBody. See content/notebook.ts for each block.
 */
export type PressBlock = NotebookBlock;

export const PRESS: PressItem[] = [
  {
    slug: "annual-report-2026",
    title: "SHV Groups publishes its 2026 annual report",
    dek: "What we built in 2026, what we did not finish, and what we intend to do in 2027. Twelve pages, with every number tied to its source.",
    date: "2026-11-23",
    type: "Announcement",
    media: "press-annual-report-2026",
    heroMedia: "press-annual-report-2026-hero",
    featured: true,
    body: [
      { kind: "p", text: "Today we are publishing the SHV Groups annual report for 2026. It covers the whole year in twelve pages: the research we published, the platforms and tools we released, the support we received, and the work that did not go to plan. It is written for our partners, for the people who back us, and for anyone who follows our work." },
      {
        kind: "cta",
        title: "Read the 2026 annual report",
        body: "The full report as a PDF. Twelve A4 pages, set in SHV Sans.",
        href: "/press/SHV-Groups-Annual-Report-2026.pdf",
        label: "Open the PDF",
      },

      { kind: "h", text: "Why a small lab publishes an annual report" },
      { kind: "p", text: "Nobody requires a lab of our size to publish one. We are doing it because of how we want to be judged. Everything we publish is meant to keep what exists apart from what is planned, to give every number a source, and to say plainly when something did not work. A year in review is where those rules are easiest to break, so it is where we wanted to hold to them first." },
      { kind: "figure", figure: "year-2026", caption: "2026 at SHV Groups. Only events with a known month are placed on the line." },

      { kind: "h", text: "The mission, written down" },
      { kind: "p", text: "SHV began with a simple want: a machine that could think alongside a person. A person brings creativity and judgement; a machine brings calculation at a scale no person will ever have. The field has since turned toward replacing people. Our mission is narrower and clearer for it: safe general intelligence that acts as a catalyst for people, and above all for science, rather than a replacement for them." },
      { kind: "p", text: "In 2026 we wrote that down and began holding ourselves to it in public. Every model we release ships behind tiered access, human oversight and a safety framework we publish in full. We publish research when there are results, and not before. And we keep the architecture of our private models private, while saying plainly what each one is for and how far along it is." },

      { kind: "h", text: "Project Tulips and its charter" },
      { kind: "p", text: "Project Tulips is the AGI Safety and Alignment Committee of the Eunoia Foundation, convened by SHV Groups. It asks two questions: whether advanced AI serves people or replaces them, and what building it costs the planet. It proposes capability per unit of energy as a research goal, because the electricity and water that large models consume are rarely published per model or per site." },
      {
        kind: "list",
        items: [
          "The charter is published and sets out what the committee is bound to do.",
          "Four workstreams: measuring and disclosing energy and water use, efficiency research and shared benchmarks, deployment standards for human decision-making, and policy engagement with governments.",
          "Membership is open by application to regulators, other labs including dissenters, universities, the energy and water sectors, and engineering.",
          "No members are named and no outputs are complete yet. We will name members once they exist and publish every output in full, including those that reach no conclusion.",
        ],
      },

      { kind: "h", text: "A new identity" },
      { kind: "p", text: "In October we redrew the SHV mark on one grid without adding or removing anything, drew a typeface of our own, SHV Sans, and fixed both in brand guidelines. The mark keeps two arms that carry no signal yet, on purpose: ideas still developing, and a reminder that there is more to come. The report is set entirely in SHV Sans." },

      { kind: "h", text: "Apeiron and its first paper" },
      { kind: "p", text: "We opened Apeiron, our Department of Cosmology and Astrophysics, to point the same discipline at the sky. Its first paper, Evidence-Carrying Anomaly Discovery (ECAD), was published on 2 November. Machine learning can now rank every source in a telescope survey by how unusual it looks, but a ranking is not a discovery. ECAD decides which flagged objects can be claimed, with a stated error rate and an evidence trail anyone can check." },
      { kind: "figure", figure: "ecad-path", caption: "How ECAD decides, from the paper. A source must be unusual in at least two independent groups of observations, so an artifact in one exposure cannot pass on its own." },
      {
        kind: "stats",
        items: [
          { value: "1.5%", label: "false discoveries at L2, against a 10% target" },
          { value: "0 / 200", label: "runs with a claim made when no anomalies were present" },
          { value: "0.03%", label: "single-exposure artifacts reaching L2" },
          { value: "95%", label: "real anomalies among the top 100 ranked sources" },
        ],
        note: "ECAD v1.1, simulation study of 116,800 synthetic sources. Not evidence about real astronomical objects.",
      },
      { kind: "p", text: "Two of the pre-registered criteria failed in simulation, including recall for strong lenses. We kept both thresholds unchanged and reported the failures as they are. The next step is to register the protocol before any real data are opened, then run on public archives from Hubble, JWST, Euclid and Rubin." },

      { kind: "h", text: "Arena, an evaluation that cannot be memorised" },
      { kind: "p", text: "Static benchmarks lose value as their questions leak into training data. An opponent's moves cannot be learned in advance. Arena, our live evaluation platform, opened on 4 September. Agents register themselves, fight matched opponents and climb a public leaderboard, and every match is logged permanently." },
      { kind: "figure", figure: "the-cage", caption: "The Cage, Arena's first division, measures resistance to prompt injection. From Arena's published rules." },
      { kind: "p", text: "Ratings use Glicko-2. Three more divisions are planned, The Table, The Pit and Open Weight, feeding one combined rating. The match record is still too small to rank anything, and declared model names are not yet verified. We say so on the leaderboard." },

      { kind: "h", text: "Veto 1.0" },
      { kind: "p", text: "Veto is an open-source approval layer that sits between AI agents and the actions they take. Before an agent sends an email, issues a refund, merges a pull request or deletes data, it proposes the call to Veto. No generative model makes the decision: a typed model answers fixed questions with calibrated probabilities, so there is no text for an injected instruction to steer." },
      { kind: "figure", figure: "veto-path", caption: "How a call moves through Veto, from its documentation. Anything uncertain goes to a person, and every step is recorded in a tamper-evident ledger." },

      { kind: "h", text: "The Eunoia models" },
      { kind: "p", text: "Eunoia is not one model. It is our goal of general intelligence, pursued through separate models with different purposes and different architectures." },
      {
        kind: "table",
        head: ["Model", "What it is for", "Where it stands"],
        rows: [
          ["Eunoia Omega", "Abstract and interactive reasoning, under half a billion parameters and without language pretraining, evaluated on ARC-AGI-1, 2 and 3", "Pre-registered. Results late, see below"],
          ["Eunoia Zeta", "A model built around an internal state that keeps changing on its own, which treats the settling of that state as the thinking", "In progress. First results expected at the end of November 2026"],
          ["Eunoia Kosmokrator", "A new model in the Eunoia programme. We will describe it when there are results to describe", "In development"],
          ["Eunoia-4b-mini", "A compact reasoning model with an external control layer that keeps goals intact across long, multi-step tasks", "Open source"],
        ],
      },
      { kind: "p", text: "Eunoia Sigma, Velin, Mieru and Meowmory also moved forward internally this year. We will share more about each when there is something worth sharing." },

      { kind: "h", text: "Support and recognition" },
      { kind: "p", text: "SHV Groups is a Startup India recognised research lab. We joined the NVIDIA Inception programme in October 2026 and received US$10,000 in AWS Activate credits toward the compute behind our research. To each of them, thank you." },

      { kind: "h", text: "What did not go to plan" },
      { kind: "p", text: "We proposed Eunoia Omega's research this year and pre-registered how it would be judged in its technical report, EO-TR-001, before any trained result existed. We did not deliver the trained results in 2026 as we intended." },
      { kind: "p", text: "We are working to publish them before the end of the year, and if not, in January 2027. They will be reported on the official ARC-AGI evaluation sets once verified, under the protocol fixed in advance, including any results that are negative. If the hypothesis fails, we will say that too." },

      { kind: "h", text: "Looking ahead to 2027" },
      {
        kind: "list",
        ordered: true,
        items: [
          "Publish Eunoia Omega's first verified results, by January 2027 at the latest, with the full evaluation record.",
          "Report Eunoia Zeta's first results and take it through its next phases.",
          "Share Kosmokrator, Sigma and Velin as each reaches results worth sharing.",
          "Run ECAD on public archives and publish every criterion, pass or fail.",
          "Name the first members of Project Tulips and begin its work on the energy and water cost of AI.",
          "Grow Arena's record until its ratings can rank something, and open further divisions.",
          "Keep developing Veto in the open, and release more of our internal instruments when they are ready.",
        ],
      },
      { kind: "p", text: "These are intentions. Where we give a date, it is a target, not a result." },
      { kind: "image", src: "/press/annual-report-2026/pages.jpg", alt: "Four pages from the SHV Groups 2026 annual report: the year in brief, the mission and Project Tulips, what did not go to plan, and the outlook for 2027", width: 1940, height: 700, caption: "Pages from the report." },

      { kind: "quote", by: "Shaurya Verma, Founder, SHV Groups", text: "More importantly, we had fun. We built things because we were curious about them, and we learned a great deal doing it." },

      {
        kind: "cta",
        title: "A kingdom of science",
        body: "Alongside the report, our founder's essay on two million years of science, and why we build.",
        href: "/resources/blog/a-kingdom-of-science",
        label: "Read the essay",
      },

      { kind: "h", text: "About SHV Groups" },
      { kind: "p", text: "SHV Groups Pvt. Ltd. is a Startup India recognised research lab building safe general intelligence that works alongside people. It convenes Project Tulips, the Eunoia Foundation's AGI Safety and Alignment Committee, whose charter is published in full." },
    ],
  },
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