// src/content/catalog.ts
//
// All inner-page content in one place. Pages are generated from this, so
// adding a model is a data entry, not a new route.
//
// EDITORIAL RULE FOR THIS FILE:
// publish the problem, the bet, and the test. Never the mechanism.
// Nothing here should let a reader reconstruct how anything works. If a line
// would help someone rebuild it, it belongs in the internal report instead.
import type { Status } from "../components/page/PageKit";
import type { MediaKey } from "./media";

export type Spec = { label: string; value: string };

export type Entry = {
  slug: string;
  name: string;
  kicker: string;
  lede: string;
  status: Status;
  specs: Spec[];
  /** The situation that makes this worth building. Public. */
  problem: { title: string; paras: string[] };
  /** The position taken. A stance, not a method. Public. */
  bet: { claim: string; cite?: string; paras?: string[] };
  /** How anyone would know if it is wrong. */
  test?: { title: string; paras?: string[]; points?: string[] };
  notFor?: { title?: string; items: string[] };
  disclosure: { released: string[]; retained: string[]; note?: string };
  /** Key into content/media.ts. Change the picture there, not here. */
  media: MediaKey;
};

/* ============================================================ MODELS */

export const MODELS: Entry[] = [
  {
    slug: "eunoia-omega",
    name: "Eunoia Omega",
    kicker: "Abstract and interactive reasoning",
    lede:
      "Reasoning that should get cheaper the more of it you do, at a fraction of the scale the field currently assumes is necessary.",
    status: "In research",
    specs: [
      { label: "Parameter budget", value: "≤ 450M" },
      { label: "Language pretraining", value: "None" },
      { label: "Domain", value: "Abstract & interactive reasoning" },
      { label: "Evaluation", value: "ARC-AGI 1, 2 and 3" },
      { label: "Cost target", value: "Under $10 per run" },
      { label: "Availability", value: "Not released" },
    ],
    problem: {
      title: "Every competitive system starts each problem from zero.",
      paras: [
        "The systems currently leading interactive reasoning benchmarks pair a frontier language model with an external harness. They work, but their priors about how environments behave come from web-scale pretraining, and their weights are frozen. Published evaluation runs cost between $400 and $2,986.",
        "The consequence is the part we find scientifically decisive: a frozen system rediscovers that obstacles block movement on its fortieth environment exactly as expensively as on its first. Cost per environment does not fall with experience. Human learners do not behave this way.",
      ],
    },
    bet: {
      claim: "Capability comes from the form of the representation, not the size of the model that produces it.",
      paras: [
        "If that holds, the representation can be built directly and at small scale, without first acquiring a trillion parameters of unrelated knowledge, and it can be made to improve with experience, which a frozen prior cannot.",
        "Omega is the attempt to test that proposition rather than argue it.",
      ],
    },
    test: {
      title: "The claim, stated before the model existed.",
      paras: [
        "Cost per environment should decrease as environments accumulate. Frozen-weight systems should stay flat. That difference is measurable on the metric the benchmark already defines, it is independent of leaderboard position, and it cannot be bought with scale.",
        "We wrote the evaluation protocol, the seed discipline, and the abandonment threshold for every component before construction began. If the transfer curve is flat across five seeds, the claim is unsupported and we will publish it as unsupported.",
      ],
      points: [
        "No configuration comparison is drawn from a single run.",
        "Every reported score carries seed-level dispersion, not a point estimate.",
        "An effect smaller than seed dispersion is not an effect and is not reported.",
        "The protocol is versioned and is not modified mid-programme.",
      ],
    },
    notFor: {
      title: "What we are not claiming",
      items: [
        "No trained results exist. Nothing here is a statement about achieved performance.",
        "We are not aware of any published from-scratch attempt at this benchmark in this parameter regime, so our own score targets are hypotheses without calibration.",
        "A null result on the primary claim is a publishable outcome and will be reported as one.",
      ],
    },
    disclosure: {
      released: [
        "Evaluation protocol and its version history",
        "Benchmark results, including negative ones",
        "Training curves, hardware and compute",
        "Ablations and error analysis",
      ],
      retained: [
        "Corpus contents and generator internals",
        "Cleaning, deduplication and admission pipelines",
        "Representation design and program space",
        "Preprocessing code and source manifests",
      ],
      note: "This boundary is fixed in advance and enforced by provenance records, not by discretion.",
    },
    media: "eunoia-omega",
  },
  {
    slug: "eunoia-zeta",
    name: "Eunoia Zeta",
    kicker: "Internal state",
    lede:
      "Most models process from input to output. Zeta is built around a state that keeps changing on its own, and treats the settling of that state as the thinking.",
    status: "Restricted",
    specs: [
      { label: "Domain", value: "Reasoning under internal state" },
      { label: "Stage", value: "Design and pilot" },
      { label: "Disclosure", value: "Thesis only" },
      { label: "Availability", value: "Not released" },
    ],
    problem: {
      title: "There is no state to consult.",
      paras: [
        "A language model asked whether a plan will work retrieves the shape of text that usually follows that question. Nothing is simulated. No internal model is consulted. There is no point at which something does not sit right.",
        "A person answering the same question runs the plan forward and notices discomfort when it clashes with what they expect. That discomfort is information: compressed experience surfacing as a state that changes how the rest of the thinking goes.",
        "The gap is structural, not a matter of degree. Current systems go from input to output. What we want goes from state, through input, to a changed state, with the output as a consequence.",
      ],
    },
    bet: {
      claim: "Thinking is state evolution, not sequence generation.",
      paras: [
        "Zeta treats the language interface as the edge of the system rather than the system itself. The work is in what happens between reading and answering.",
      ],
    },
    test: {
      title: "What has to be shown first.",
      paras: [
        "Before anything is scaled, a small model built this way has to beat a conventional one of the same size on tasks that genuinely require an evolving internal state, such as tracking entities across a long narrative, holding constraints, noticing contradictions at distance.",
        "That experiment gates the programme. If it does not clear, the approach is diagnosed or dropped rather than scaled in hope.",
      ],
    },
    notFor: {
      title: "What this page deliberately does not cover",
      items: [
        "Zeta contains our most sensitive work and this page carries the thesis only.",
        "No architecture, training procedure, or component design is described here, and none will be published while the work is in progress.",
        "We would rather publish nothing than publish something we later have to walk back.",
      ],
    },
    disclosure: {
      released: [
        "The problem it exists to address",
        "The position we are taking on it",
        "Results, once there are results",
      ],
      retained: [
        "The entire architecture and every component of it",
        "Training procedure and objectives",
        "Internal experiments and their outcomes",
        "Everything else",
      ],
      note: "This is the tightest boundary we hold. It will loosen when the work is finished, not before.",
    },
    media: "eunoia-zeta",
  },
  {
    slug: "eunoia-sigma",
    name: "Eunoia Sigma",
    kicker: "World model",
    lede:
      "A system that predicts what happens next in the world rather than what word comes next in a sentence.",
    status: "In research",
    specs: [
      { label: "Domain", value: "World modelling and planning" },
      { label: "Stage", value: "Research" },
      { label: "Memory", value: "Episodic, semantic, procedural" },
      { label: "Availability", value: "Not released" },
    ],
    problem: {
      title: "Fluency without grounding.",
      paras: [
        "Language models are extraordinarily good at producing text and structurally unable to check it against anything. There is no model of the situation being described, so a confident sentence and a false one are produced by the same process.",
        "Memory has the same shape of problem. Context windows are wide but shallow. There is no continuity between one conversation and the next, and nothing accumulates.",
      ],
    },
    bet: {
      claim: "Ground the system in a model of the world, and let it plan before it speaks.",
      paras: [
        "Sigma predicts next states rather than next tokens, keeps what it learns across sessions, and evaluates a plan before committing to it. Alignment then operates on plans rather than on wording, which is a far more meaningful place to intervene.",
      ],
    },
    test: {
      title: "What would count as working.",
      points: [
        "Predictions about how a situation develops that hold up when the situation develops.",
        "Continuity that survives across sessions rather than resetting.",
        "Plans that can be rejected internally before they are acted on.",
        "Failures that stay contained in one subsystem rather than taking down the whole response.",
      ],
    },
    disclosure: {
      released: [
        "The problem framing and design principles",
        "Evaluation approach",
        "Results when they exist",
      ],
      retained: [
        "Architecture and component design",
        "Training procedure and data",
        "Memory and planning internals",
      ],
    },
    media: "eunoia-sigma",
  },
];

/* =========================================================== SYSTEMS */

export const SYSTEMS: Entry[] = [
  {
    slug: "eunoia-4b-mini",
    name: "Eunoia-4b-mini",
    kicker: "Long-horizon reasoning layer",
    lede:
      "A compact reasoning model with an external control layer that keeps goals, constraints and structure intact across long multi-step tasks, and recovers when a step fails instead of looping on it.",
    status: "Open",
    specs: [
      { label: "Parameters", value: "~4B" },
      { label: "Base model", value: "Qwen3-4B-Instruct-2507" },
      { label: "Architecture", value: "Transformer + external controller" },
      { label: "Licence", value: "Apache 2.0" },
      { label: "Language", value: "English" },
      { label: "Availability", value: "Available now" },
    ],
    problem: {
      title: "Instruction fades as decoding continues.",
      paras: [
        "Ask for exactly seven steps, no bullets, future tense, calm tone. Somewhere past the third step the model stops holding all four at once. By the sixth it is producing good prose that answers a slightly different question than the one asked.",
        "This is not a knowledge failure and more parameters do not reliably fix it. The instruction, the constraints and the content all enter as one undifferentiated stream, and the further decoding goes, the less the instruction weighs.",
        "Anyone who has shipped an agent has watched this happen and has worked around it with retries, chunking and prompt repetition.",
      ],
    },
    bet: {
      claim: "Compress behaviour, not intelligence.",
      cite: "Eunoia-4b-mini",
      paras: [
        "The layer does not try to make a model know more. It makes a model keep doing what it was told, for as long as the task runs. Reasoning structure is low-entropy and survives compression; fluency is not what we are protecting.",
        "It is not a smaller brain. It is a more disciplined one.",
      ],
    },
    notFor: {
      items: [
        "Encyclopedic knowledge. The layer adds none.",
        "Multilingual coverage. Out of scope.",
        "Creative prose. If anything, discipline works against it.",
        "Short outputs. There is nothing to drift from in three sentences.",
      ],
    },
    disclosure: {
      released: [
        "The harness and its full source",
        "Configurations and routing policy shell",
        "The evaluation benchmark",
        "The reference build on Hugging Face",
      ],
      retained: [
        "CRSTO, our behaviour-aware compression research",
        "Adapter evolution logic",
        "Routing heuristic tuning",
        "Control-loop heuristics",
      ],
      note: "Open shell, private recipe. You can run it, change it, and put your own model under it without our internals.",
    },
    media: "eunoia-4b-mini",
  },
  {
    slug: "velin",
    name: "Velin",
    kicker: "Emotional presence",
    lede:
      "A presence system built for relationships that last, where memory, tone and continuity are one layer rather than three features.",
    status: "Planned",
    specs: [
      { label: "Domain", value: "Emotional presence" },
      { label: "Stage", value: "In development" },
      { label: "Form", value: "Product and API" },
      { label: "Availability", value: "Not yet open" },
    ],
    problem: {
      title: "Presence is treated as a finishing step.",
      paras: [
        "Most systems that people talk to for months were designed to handle single exchanges well and had warmth added afterwards, at the surface. The result is a system that is pleasant in any given conversation and has no idea it has had a thousand of them.",
        "If something is going to sit beside a person for years, the layer that carries tone, memory and continuity has to be built at the same depth as everything else, not applied to the outside of it.",
      ],
    },
    bet: {
      claim: "Presence is infrastructure, not interface.",
      paras: [
        "Velin is built around attachment that holds up over time rather than responses that read well in isolation, and around handling difficult moments carefully rather than fluently.",
      ],
    },
    notFor: {
      title: "How we are approaching this",
      items: [
        "Systems people become attached to carry real responsibility, and we would rather be slow than casual about it.",
        "Access will be limited at first, and to partners who can be specific about who is on the other side of it.",
        "Safety behaviour in sensitive moments is part of the product, not a filter on top of it.",
      ],
    },
    disclosure: {
      released: [
        "Design principles and safety approach",
        "Evaluation methodology",
        "Access terms",
      ],
      retained: [
        "Model architecture and training",
        "Memory and attachment internals",
      ],
    },
    media: "velin",
  },
];

/* ========================================================== RESEARCH */

export type Paper = {
  slug: string;
  title: string;
  area: string;
  status: Status;
  summary: string;
  paras: string[];
  disclosure?: { released: string[]; retained: string[]; note?: string };
  media: MediaKey;
};

export const RESEARCH: Paper[] = [
  {
    // has its own page at src/app/research/ecad (not the generic template)
    slug: "ecad",
    title: "Evidence-Carrying Anomaly Discovery",
    area: "Apeiron, Cosmology and Astrophysics",
    status: "Open",
    summary:
      "When does an unusual object in a telescope survey count as a discovery? A method with a stated error rate, a simulation study, and a pre-registered protocol.",
    paras: [],
    media: "research-ecad",
  },
  {
    slug: "axiom",
    title: "Axiom",
    area: "Foundational research",
    status: "In research",
    summary:
      "How advanced intelligence converges toward stable structure as complexity increases.",
    paras: [
      "Axiom is the longest-running line of work at SHV and the one the other programmes borrow from. It asks a structural question rather than a performance one: as a system is asked to handle more, what makes its internal organisation settle rather than fragment?",
      "It is foundational work. It does not have a product attached to it and is not expected to produce one soon.",
    ],
    media: "axiom",
  },
  {
    slug: "mg-sglora",
    title: "MG-SGLoRA",
    area: "Model control",
    status: "Restricted",
    summary:
      "Steering a trained model without retraining it: sparse to apply, and reversible.",
    paras: [
      "Adapting a model after training usually means either an expensive fine-tune or a fragile prompt. MG-SGLoRA is our approach to changing behaviour with a small, conditional, reversible intervention instead.",
      "It underpins several other systems here, which is also why the method itself is not published in full.",
    ],
    disclosure: {
      released: ["What it is for", "Where it is used", "Measured effects"],
      retained: ["The method", "Adapter evolution logic", "Tuning procedure"],
    },
    media: "mg-sglora",
  },
  {
    slug: "crsto",
    title: "CRSTO",
    area: "Compression",
    status: "Restricted",
    summary:
      "Behaviour-aware compression: shrink a model without losing the discipline that made it useful.",
    paras: [
      "Standard compression treats every parameter as interchangeable and asks how much can be removed before accuracy drops. CRSTO asks a different question: which behaviour has to survive, and what can be given up to protect it.",
      "It is the research that makes the long-horizon layer viable at small scale. The recipe stays internal.",
    ],
    disclosure: {
      released: ["What it is for", "Which systems use it", "Measured effects"],
      retained: ["The compression procedure", "Selection criteria", "All implementation detail"],
    },
    media: "crsto",
  },
];

export const ALL = [...MODELS, ...SYSTEMS];

export function findEntry(slug: string): Entry | undefined {
  return ALL.find((e) => e.slug === slug);
}

/** Where an entry's page lives. Systems and models are on different routes. */
export function hrefFor(e: Entry): string {
  return SYSTEMS.some((s) => s.slug === e.slug)
    ? `/systems/${e.slug}`
    : `/models/${e.slug}`;
}
