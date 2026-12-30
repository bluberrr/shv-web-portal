// src/content/catalyst-partners.ts
//
// Copy for shvgroups.com/catalyst/partners. Edit here; the page reads it.
// Nothing on this page names a partner. Confirmed partners are added to
// TBA in content/catalyst.ts and announced on the Catalyst page.
import type { PhotoName } from "./catalyst-photos";

export type Way = {
  id: string;
  title: string;
  line: string;
  give: string;
  enables: string;
  suits: string;
  photo: PhotoName;
  focus: string;
  inks: "violet" | "blue" | "mono";
};

export const WAYS: Way[] = [
  {
    id: "compute",
    title: "Compute",
    line: "GPU hours or cloud credits for the teams whose questions need them.",
    give: "Credits or hours, allocated by us against a published, needs-based process.",
    enables: "Experiments in oversight and evaluation at a scale most students and independent researchers never reach.",
    suits: "Cloud providers, GPU clouds, research computing centres",
    photo: "cables",
    focus: "50% 45%",
    inks: "blue",
  },
  {
    id: "mentors",
    title: "Mentors and reviewers",
    line: "Researchers who hold office hours, or review first-round submissions.",
    give: "An hour or more of office hours between 6 and 21 February, or first-round reviews from 22 February to 1 March.",
    enables: "Expert feedback for every team, not only the finalists.",
    suits: "Research labs, universities, individual researchers",
    photo: "chalk",
    focus: "50% 50%",
    inks: "violet",
  },
  {
    id: "models",
    title: "Models and APIs",
    line: "Access to the systems people actually use, so teams can test them.",
    give: "API credits or research access for the two-week research period.",
    enables: "Fair comparisons across open and commercial models, under the same tasks.",
    suits: "Model developers, inference platforms",
    photo: "hack39",
    focus: "50% 45%",
    inks: "violet",
  },
  {
    id: "awards",
    title: "Awards",
    line: "Fund an award, including the one for the most rigorous negative result.",
    give: "Prize money, hardware, or a research residency. Amounts are published once confirmed.",
    enables: "Recognition for careful method, rather than polish.",
    suits: "Any organisation that values rigorous work",
    photo: "hall",
    focus: "50% 55%",
    inks: "mono",
  },
  {
    id: "data",
    title: "Datasets and benchmarks",
    line: "Data, tasks or hosting for the evaluations teams build in Track C.",
    give: "Licensed datasets, evaluation infrastructure, or a home for the benchmarks teams release.",
    enables: "Benchmarks that outlive the event and stay public.",
    suits: "Dataset hosts, evaluation platforms, research groups",
    photo: "shelves",
    focus: "50% 50%",
    inks: "blue",
  },
  {
    id: "reach",
    title: "Reach",
    line: "Help the call reach researchers and students who would not otherwise hear of it.",
    give: "Co-hosting, community channels, university and developer networks.",
    enables: "A wider, more varied set of teams, and so a wider set of questions.",
    suits: "Communities, universities, student chapters, developer programmes",
    photo: "murm0",
    focus: "50% 40%",
    inks: "violet",
  },
];

export const RECEIVE = [
  { k: "Named once confirmed", v: "On the Catalyst page, in announcements to everyone on the updates list, and in the Catalyst 2027 compendium." },
  { k: "A session at kickoff", v: "A short technical session at the live kickoff on 6 February, for partners providing compute, model access or awards." },
  { k: "An award in your name", v: "For award partners. It is judged by the independent panel against the published rubric." },
  { k: "A results briefing", v: "After 8 March, a short written account of what submissions in your area found, failures included." },
  { k: "Introductions, with consent", v: "To participants who choose to hear about roles or research programmes. Never a contact list." },
];

export const NOT_FOR_SALE = [
  { k: "Scores", v: "Partners do not judge, and cannot influence the judging of, any team they fund, mentor or employ." },
  { k: "Participants' data", v: "Contact details are shared only with participants who opt in, for a purpose stated to them first." },
  { k: "Ownership", v: "Teams keep their work, under the open-source licence they choose." },
  { k: "Silence", v: "Results are published whatever they show, including results that reflect poorly on a partner's product." },
  { k: "Early announcement", v: "No one is named before they confirm in writing, and amounts are published as confirmed." },
];

export const STEPS = [
  { k: "Write to us", v: "Tell us what you could provide. A person reads every enquiry and replies personally." },
  { k: "Agree the scope", v: "One short written agreement: what is provided, when, and how it is allocated to teams." },
  { k: "Announced", v: "Named on the Catalyst page and to everyone on the updates list. Partners confirmed before 4 February are announced before registration closes." },
  { k: "The event", v: "Kickoff on 6 February, two weeks of research, results on 8 March, the compendium on 31 March." },
  { k: "Report back", v: "What was used, by how many teams, and what it produced." },
];

export const FACTS = [
  { k: "Research period", v: "6 to 21 February 2027" },
  { k: "Format", v: "Online, open worldwide" },
  { k: "For participants", v: "Free, teams of 1 to 4" },
  { k: "Results", v: "8 March, compendium 31 March" },
];

export const INTERESTS = [...WAYS.map((w) => w.title), "Something else"];
