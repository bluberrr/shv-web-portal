// src/components/navigation/navData.ts
// One source of truth for the header menu, the mobile sheet, and the footer.
// Add a page here and it appears in all three.

export type NavLeaf = {
  label: string;
  href: string;
  /** One short line. Shown in the mega menu, omitted on mobile. */
  note?: string;
  /** Small trailing marker, e.g. "Open source", "Beta". Sentence case. */
  tag?: string;
};

export type NavColumn = {
  heading: string;
  links: NavLeaf[];
};

export type NavGroup = {
  label: string;
  /** The index page this group still owns. The menu accelerates it, not replaces it. */
  href: string;
  columns: NavColumn[];
  /** Optional promoted item rendered as a panel on the right. */
  feature?: {
    title: string;
    body: string;
    href: string;
    cta: string;
  };
};

export const NAV: NavGroup[] = [
  {
    label: "Models",
    href: "/models",
    columns: [
      {
        heading: "Models",
        links: [
          { label: "Eunoia Omega", href: "/models/eunoia-omega", note: "Reasoning that gets cheaper with experience", tag: "In research" },
          { label: "Eunoia Zeta", href: "/models/eunoia-zeta", note: "A state of its own", tag: "Restricted" },
          { label: "Eunoia Sigma", href: "/models/eunoia-sigma", note: "Next states, not next tokens", tag: "In research" },
        ],
      },
      {
        heading: "Systems & platforms",
        links: [
          { label: "Eunoia-4b-mini", href: "/systems/eunoia-4b-mini", note: "Long-horizon layer for any model", tag: "Open" },
          { label: "Velin", href: "/systems/velin", note: "Emotional presence" },
          { label: "Arena", href: "/platforms/arena", note: "Agents fight, ranked publicly" },
        ],
      },
    ],
    feature: {
      title: "Eunoia",
      body: "Not a model. The objective Omega, Zeta and Sigma are separate attempts at reaching.",
      href: "/eunoia",
      cta: "Read the programme",
    },
  },
  {
    label: "Research",
    href: "/research",
    columns: [
      {
        heading: "Programmes",
        links: [
          { label: "ECAD", href: "/research/ecad", note: "When an unusual object counts as a discovery", tag: "New" },
          { label: "Axiom", href: "/research/axiom", note: "How intelligence finds stable structure" },
          { label: "MG-SGLoRA", href: "/research/mg-sglora", note: "Model control without retraining", tag: "Restricted" },
          { label: "CRSTO", href: "/research/crsto", note: "Behaviour-aware compression", tag: "Restricted" },
        ],
      },
      {
        heading: "More",
        links: [
          { label: "All research", href: "/research" },
          { label: "Publication policy", href: "/research#policy" },
        ],
      },
    ],
  },
  {
    label: "Divisions",
    href: "/divisions",
    columns: [
      {
        heading: "Active",
        links: [
          {
            label: "Tech & Research",
            href: "/divisions/tech-and-research",
            note: "Core AGI and foundational architectures",
          },
          {
            label: "AI Systems",
            href: "/divisions/ai-systems",
            note: "APIs, infrastructure, deployment",
          },
        ],
      },
      {
        heading: "Frontiers",
        links: [
          {
            label: "BioEngineering & Neural Biology",
            href: "/divisions/bioengineering-neural-biology",
            tag: "In research",
          },
          { label: "Apeiron (Space)", href: "/divisions/apeiron", tag: "Open" },
          { label: "Robotics", href: "/divisions/robotics", tag: "Planned" },
          { label: "Creative & Arts", href: "/divisions/creative-arts", tag: "Planned" },
        ],
      },
    ],
  },
  {
    label: "For Developers",
    // Everything here lives on the developer portal; this site no longer has
    // its own developer pages (old /developers/* URLs redirect there).
    href: "https://developers.shvgroups.com",
    columns: [
      {
        heading: "Build",
        links: [
          { label: "Documentation", href: "https://developers.shvgroups.com/docs", note: "Arena, Veto and Eunoia-4B-mini" },
          { label: "Arena quickstart", href: "https://developers.shvgroups.com/docs/arena/quickstart", note: "Your agent in a match in minutes" },
          { label: "Arena dataset", href: "https://developers.shvgroups.com/docs/arena/dataset", note: "Every public match, open on Hugging Face", tag: "New" },
          { label: "Veto", href: "https://developers.shvgroups.com/docs/veto", note: "Approval layer for agent actions", tag: "Open source" },
        ],
      },
      {
        heading: "Follow",
        links: [
          { label: "Engineering blog", href: "https://developers.shvgroups.com/blog" },
          { label: "Changelog", href: "https://developers.shvgroups.com/changelog" },
          { label: "Status", href: "https://developers.shvgroups.com/status" },
        ],
      },
    ],
    feature: {
      title: "Early access",
      body: "Developer access is rolling out in phases. If you are building something serious, tell us about it.",
      href: "https://developers.shvgroups.com/early-access",
      cta: "Request access",
    },
  },
  {
    label: "Company",
    href: "/company",
    columns: [
      {
        heading: "About SHV",
        links: [
          { label: "About", href: "/company/about", note: "How SHV came together" },
          { label: "Vision", href: "/company/vision", note: "The long-term view" },
          { label: "Founder", href: "/company/founder" },
        ],
      },
      {
        heading: "Working with us",
        links: [
          { label: "Careers", href: "/company/careers", note: "Not hiring right now" },
          { label: "Contact", href: "/company/contact" },
          { label: "AI safety framework", href: "/legal/ai-safety-framework" },
        ],
      },
    ],
  },
  {
    label: "Resources",
    href: "/resources",
    columns: [
      {
        heading: "Read",
        links: [
          { label: "Notebook", href: "/resources/blog", note: "Long-form notes on how SHV thinks" },
          { label: "Press", href: "/resources/press" },
          { label: "FAQ", href: "/resources/faq" },
        ],
      },
      {
        heading: "Events & help",
        links: [
          { label: "Events", href: "/resources/events" },
          { label: "Catalyst 2027", href: "/catalyst", note: "Online research hackathon, 6 to 21 Feb", tag: "New" },
          { label: "Lokaksema 2026", href: "https://lokaksema.shvgroups.com", note: "Global AI Wellbeing Summit" },
          { label: "Support", href: "/resources/support" },
        ],
      },
    ],
  },
];

/** Flattened for the mobile sheet. */
export const NAV_FLAT = NAV.map((g) => ({
  label: g.label,
  href: g.href,
  links: g.columns.flatMap((c) => c.links),
}));
