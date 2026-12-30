// src/content/catalyst.ts
//
// Everything the Catalyst page says, in one place. Edit here, not in the
// components. Dates are Indian Standard Time.
//
// When registration opens: set REGISTER_URL to the event's registration page
// and the page switches its buttons from "Stay updated" to "Register" by
// itself on 11 January. Partners, judges, mentors and prize amounts stay
// "To be announced" until each is confirmed in writing; add them to TBA below
// when they are.

export const REGISTER_URL: string | null = null;
export const CONTACT = "contact@shvgroups.com";

/** Adds the research period to Google Calendar. */
export const CALENDAR_URL =
  "https://calendar.google.com/calendar/render?action=TEMPLATE" +
  "&text=" + encodeURIComponent("SHV Catalyst 2027") +
  "&dates=20270206/20270222" +
  "&details=" + encodeURIComponent("Online research hackathon by SHV Groups, 6 to 21 February 2027 (IST). Submissions close 21 February, 23:59 IST.\nhttps://www.shvgroups.com/catalyst") +
  "&location=" + encodeURIComponent("Online");

export const DATES = {
  registrationOpens: "2027-01-11T00:00:00+05:30",
  registrationCloses: "2027-02-04T23:59:00+05:30",
  kickoff: "2027-02-06T00:00:00+05:30",
  submissionsClose: "2027-02-21T23:59:00+05:30",
  results: "2027-03-08T00:00:00+05:30",
} as const;

export const FACTS = [
  { label: "Dates", value: "6 to 21 February 2027" },
  { label: "Format", value: "Online" },
  { label: "Entry", value: "Free" },
  { label: "Teams", value: "One to four people" },
  { label: "Tracks", value: "Four" },
];

export const QUESTIONS = [
  "Where does a person working with an AI system achieve more than either could alone?",
  "How does that person stay meaningfully in control when the system acts?",
];

export const STANDARDS = [
  { k: "The question", v: "Clear, specific, and not already answered." },
  { k: "The test", v: "Fair, with baselines and enough samples." },
  { k: "The results", v: "Conclusions that match the data, failures included." },
  { k: "The repository", v: "Someone else can rerun it and get the same numbers." },
];

export type Track = {
  id: "a" | "b" | "c" | "d";
  letter: string;
  name: string;
  photo: "cock34" | "chess41" | "micro0" | "scope40";
  /** object-position for the photo, so the subject stays in frame */
  focus: string;
  question: string;
  why: string;
  build?: { lead: string; items: string[] };
  strong: string;
  note?: string;
  /** one line on why this photo stands for the track */
  caption: string;
};

export const TRACKS: Track[] = [
  {
    id: "a",
    letter: "A",
    name: "Oversight and control of agents",
    photo: "cock34",
    caption: "Pilots and autopilots: decades of practice at staying in charge of an automated system.",
    focus: "50% 58%",
    question: "How can people approve, steer, interrupt and audit autonomous agents without losing most of their usefulness?",
    why: "Agents increasingly take real actions: running code, sending messages, changing files. Most oversight today is either total, where a person approves every step, or absent. There is little evidence on what works between those two.",
    build: {
      lead: "A control mechanism for an agent, and an experiment that measures its effect. For example:",
      items: [
        "An approval layer that decides which tool calls need human sign-off, measured by how many risky actions it catches against how many interruptions it causes",
        "An agent loop that a person can pause, correct and resume mid-task",
        "An audit trail that lets a reviewer reconstruct why an agent acted as it did",
        "Red-team tasks that test whether an oversight mechanism can be bypassed",
      ],
    },
    strong: "A measured trade-off between safety and task success on a defined set of tasks, with the cost to the human stated.",
  },
  {
    id: "b",
    letter: "B",
    name: "Human and AI teaming",
    photo: "chess41",
    caption: 'In "centaur" chess, players teamed with engines once outplayed the engines on their own.',
    focus: "50% 55%",
    question: "On which tasks does a person working with an AI system outperform both the person and the system alone, and why?",
    why: "Claims that AI makes people more productive are common. Controlled evidence of when it helps, and when it makes people worse, is rare.",
    build: {
      lead: "A task, a way of working with a model, and a small controlled study. For example:",
      items: [
        "Comparing a person alone, a model alone and a person with a model on coding, data analysis, mathematics or scientific tasks",
        "Interfaces that show model uncertainty, and whether they reduce over-reliance",
        "Measuring when people accept wrong model answers, and what prevents it",
        "Studies with simulated users where human participants are not available, with their limits stated",
      ],
    },
    strong: "A measured gain from working together, or a clear finding that there is none, with the study design and its limits explained.",
    note: "Studies with human participants must obtain informed consent and collect no personal data they do not need.",
  },
  {
    id: "c",
    letter: "C",
    name: "Evaluations and harnesses",
    photo: "micro0",
    caption: "A result is only as good as the instrument that measured it.",
    focus: "50% 35%",
    question: "Which important capabilities are poorly measured today, and how can they be measured reliably?",
    why: "Benchmarks shape what the field builds. Many capabilities that matter for working alongside people, such as long-horizon planning and reliable tool use, have weak or saturated benchmarks.",
    build: {
      lead: "A new benchmark or a reusable evaluation harness, run against at least two models. For example:",
      items: [
        "Long-horizon planning tasks with outcomes that can be checked automatically",
        "Tool-use reliability: how often an agent completes multi-step tool tasks without silent errors",
        "Physical and spatial reasoning tasks",
        "Contamination checks for existing benchmarks",
        "A harness that makes an existing benchmark cheap and easy to rerun",
      ],
    },
    strong: "A benchmark that separates models meaningfully, resists shortcuts, documents how its data was made, and can be rerun by others from the repository alone.",
  },
  {
    id: "d",
    letter: "D",
    name: "Open research",
    photo: "scope40",
    caption: "Point the instrument somewhere no one has looked yet.",
    focus: "60% 62%",
    question: "Any rigorous project within the theme that does not fit the other tracks.",
    why: "Directions include interpretability methods that help people understand model decisions, small efficient models that people can run on their own hardware, and alignment methods centred on the people who use the system.",
    strong: "The same standard as the other tracks: a clear question, a fair test and an honest report.",
  },
];

/** What every team submits, shown as the repository it lives in. */
export const SUBMISSION = [
  { path: "LICENSE", note: "Any open-source licence you choose" },
  { path: "report.pdf", note: "Two to four pages, on the Catalyst template" },
  { path: "eval/", note: "An evaluation someone else can rerun" },
  { path: "README.md", note: "The exact commands to rerun it" },
  { path: "DISCLOSURE.md", note: "Every model, dataset and API used, and how AI assistants were used" },
  { path: "video.mp4", note: "Optional, up to three minutes", optional: true },
];

export type Milestone = { date: string; end?: string; label: string; kind: "point" | "span"; phase: "reg" | "event" | "judge" | "after" };
export const TIMELINE: Milestone[] = [
  { date: "2027-01-11", end: "2027-02-04", label: "Registration open", kind: "span", phase: "reg" },
  { date: "2027-02-06", label: "Live kickoff: the theme, track briefings and talks", kind: "point", phase: "event" },
  { date: "2027-02-06", end: "2027-02-21", label: "Research period, with mentor office hours", kind: "span", phase: "event" },
  { date: "2027-02-13", label: "Optional mid-point check-in with mentors", kind: "point", phase: "event" },
  { date: "2027-02-21", label: "Submissions close, 23:59 IST", kind: "point", phase: "event" },
  { date: "2027-02-22", end: "2027-03-01", label: "First-round judging of every submission", kind: "span", phase: "judge" },
  { date: "2027-03-02", label: "Finalists notified", kind: "point", phase: "judge" },
  { date: "2027-03-06", label: "Live finalist presentations", kind: "point", phase: "judge" },
  { date: "2027-03-08", label: "Results announced", kind: "point", phase: "after" },
  { date: "2027-03-15", label: "Certificates issued", kind: "point", phase: "after" },
  { date: "2027-03-31", label: "Compendium of the strongest reports published", kind: "point", phase: "after" },
];

export const RUBRIC = [
  { name: "Research question", weight: 20, detail: "A clear, specific question that is not already answered, placed against existing work" },
  { name: "Rigour of method", weight: 25, detail: "A fair test, with baselines, controls and enough samples to support the claims" },
  { name: "Evidence and results", weight: 20, detail: "Results reported with their uncertainty, failures included, conclusions that match the data" },
  { name: "Reproducibility", weight: 15, detail: "A judge can rerun the evaluation from the repository and get the reported numbers" },
  { name: "Relevance to the theme", weight: 10, detail: "The work shows how AI can extend what people do, or keep people in control" },
  { name: "Clarity of the report", weight: 10, detail: "Short, precise and easy to follow, with its limits stated" },
];

export const JUDGING_STEPS = [
  { title: "Eligibility", body: "Organisers confirm each submission has a report, a public repository and a licence. Incomplete submissions are not scored." },
  { title: "First round", body: "Two reviewers score each submission independently. Where their totals differ by more than 20 points, a third reviewer scores it." },
  { title: "Reproduction", body: "The top 20 submissions are rerun from their repositories to check that the reported numbers hold." },
  { title: "Finalists", body: "Eight to twelve submissions present for 10 minutes and take 5 minutes of questions, live on 6 March." },
  { title: "Results", body: "Winners are announced on 8 March, with the reasons for each award." },
];

export const AWARDS = [
  { name: "Overall winner" },
  { name: "Best submission in each track", note: "Four awards" },
  { name: "Most rigorous negative result" },
  { name: "Partner awards", note: "To be announced" },
  { name: "Publication in the Catalyst 2027 compendium", note: "For the strongest reports" },
  { name: "A certificate for every valid submission" },
];

export const ELIGIBILITY = [
  "Anyone, anywhere in the world. Entry is free.",
  "Participants are 18 or older, or have written consent from a parent or guardian.",
  "Teams have one to four people, and each person is on one team only.",
  "No research experience is required. A clear question and a willingness to test it fairly are enough.",
  "SHV Groups staff and judges may not compete. Partner employees may compete, but cannot win a prize judged by their own organisation.",
];

export const RULES: { title: string; items: string[] }[] = [
  {
    title: "The work",
    items: [
      "All work submitted for judging is done during the research period, 6 to 21 February 2027. Earlier work may be built on if the report says what existed beforehand.",
      "Any model, dataset, API or tool may be used if the team has the right to use it, and all of them are listed in the report.",
      "Teams disclose how they used AI assistants, for code and for writing.",
      "Projects designed to cause harm, deceive people, or get around security or safety controls on systems the team does not own are not eligible.",
      "Personal data is used only with the consent of the people it describes. Studies with human participants obtain informed consent.",
    ],
  },
  {
    title: "Submission",
    items: [
      "Submissions close on Sunday 21 February 2027 at 23:59 IST. Late submissions are not judged.",
      "The repository must not change after the deadline until judging ends. Judges review the last commit before the deadline.",
    ],
  },
  {
    title: "Prizes",
    items: [
      "Prizes are provided by partners and announced before registration closes.",
      "Delivery depends on the providing partner's terms and on local law, including tax.",
      "SHV Groups may withhold a prize from a submission that breaks these rules.",
    ],
  },
  {
    title: "Conduct",
    items: [
      "Every Catalyst space, live sessions included, is expected to be respectful and free of harassment.",
      "Harassment, discrimination, plagiarism and attempts to influence judging lead to removal from the event.",
      `Reports go to the organisers at ${CONTACT} and are handled in confidence.`,
    ],
  },
  {
    title: "Judging",
    items: [
      "The rubric is fixed before registration closes and does not change afterwards.",
      "Judges declare any personal or professional link to a team before scoring and do not score that team.",
      "Mentors do not review teams they advised.",
    ],
  },
  {
    title: "Changes",
    items: [
      "SHV Groups may change dates or rules if it has to. Changes are announced on this page and to everyone on the updates list, and never apply to work already submitted.",
    ],
  },
];

export const PUBLIC = {
  released: [
    "Every repository and technical report, under the licence its authors chose",
    "The judging rubric, before registration closes",
    "Finalists, winners and the reasons for each award",
    "The compendium of the strongest reports, with authors credited",
    "Benchmarks from Track C, as public resources, with their authors' agreement",
  ],
  retained: [
    "Participants' contact details, unless a participant opts in to sharing them with partners",
    "Individual reviewers' scores and notes",
    "Any personal data collected in Track B studies",
  ],
  note: "Teams keep full ownership of their work and can opt out of the compendium.",
};

export const TBA = [
  { name: "Partners", body: "Organisations supporting the first edition with compute, mentors, prizes or reach." },
  { name: "Judges", body: "Researchers and engineers with published or shipped work in the areas the tracks cover." },
  { name: "Mentors", body: "Office hours during the research period, open to every team, not only finalists." },
  { name: "Prizes", body: "Amounts, once each providing partner has confirmed them in writing." },
];

export const FAQ: { q: string; a: string }[] = [
  { q: "Do I need research experience?", a: "No. You need a clear question and a willingness to test it fairly. Mentors are there to help you shape both." },
  { q: "Can I take part on my own?", a: "Yes. Teams can have one to four people, and there will be a place to find teammates once registration opens." },
  { q: "How much time will it take?", a: "The research period is two weeks. Most teams spend a few hours a day. Live sessions are recorded, so you can follow them later." },
  { q: "Which models and tools can I use?", a: "Any model, dataset, API or tool you have the right to use, open or commercial. List all of them in your report." },
  { q: "Will compute be provided?", a: "We are working on compute credits for teams, and what is confirmed will be listed here. Many strong projects, particularly in Tracks B and C, need little compute." },
  { q: "Can I use AI assistants to write code or the report?", a: "Yes, as long as you say how you used them." },
  { q: "Can I build on something I started earlier?", a: "Yes, if your report says clearly what existed before 6 February and what you did during the event." },
  { q: "What if my results are negative?", a: "Report them. A carefully tested negative result scores as highly as a positive one, and there is an award for the most rigorous one." },
  { q: "Who owns my work?", a: "You do. You choose the open-source licence, and you can opt out of the compendium." },
  { q: "Do I need a human study for Track B?", a: "No. Studies with simulated users are accepted if you state their limits. If you do run a study with people, you must obtain their informed consent." },
  { q: "Is there an age limit?", a: "Participants must be 18 or older, or have written consent from a parent or guardian." },
  { q: "Will I get a certificate?", a: "Every valid submission receives a certificate of completion from SHV Groups." },
  { q: "How do I register?", a: "Registration opens on 11 January 2027. Leave your email in Stay updated and we will write to you the day it opens." },
];
