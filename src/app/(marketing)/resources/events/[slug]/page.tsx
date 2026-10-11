// app/(marketing)/resources/events/[slug]/page.tsx
import { notFound } from "next/navigation";
import Link from "next/link";

type Event = {
  slug: string;
  title: string;
  date: string;
  location: string;
  summary: string;
  body: string[];
};

const events: Event[] = [
  
  {
    slug: "utopian-space-global-hackathon",
    title: "Utopian Space Global Hackathon-26",
    date: "January 2026",
    location: "Online / Hybrid",
    summary:
      "High-intensity global hackathon designed for people who want to build, not just learn.",
body: [
      `Utopian Space Global Hackathon-26
48 Hours. Global Teams. Humanity's Challenges. Your Solutions.

AI-for-Humanity: Innovating for Global Well-being

The Innovation Engine of Lokakṣema 2026
While the summit convenes leaders for dialogue and strategy, the hackathon generates practical, deployable AI solutions addressing humanity's most urgent challenges.

Our Promise: Top projects receive funding, incubator support, and pilot deployment partnerships.

Four Tracks, Infinite Impact
Health & Biomedicine
Diagnostics in resource-limited settings, predictive healthcare, mental health tools.

Climate & Agriculture
Climate prediction, precision agriculture, water optimization, renewables.

Public Safety & Humanitarian Response
Disaster prediction, cybersecurity, humanitarian logistics.

Open Innovation
Bold ideas pushing boundaries for social good.

Designed for Excellence
Open to 18+, teams of 2–5
48 hours in parallel with summit
Hybrid: on-site + global remote
What You'll Submit
Code repository (MIT/Apache 2.0)
Max 6-page technical paper
3–5 minute demo video
Judging & Prizes
Global jury of 15–20
Up to $100,000 + compute credits
Incubator fast-track & pilot partnerships.`,
    ],
  },
  {
    slug: "shv-conversations",
    title: "SHV Conversations",
    date: "Quarterly",
    location: "Curated online sessions",
    summary:
      "Invite-only conversations with people shaping the future of intelligence, policy, and culture.",
    body: [
      "Conversations are not recorded by default and prioritize candor and depth over broad reach.",
      "Invitations rotate each cycle; some sessions may later turn into public essays or summaries.",
    ],
  },
];

type EventPageProps = {
  params: {
    slug: string;
  };
};

export default function EventDetailPage({ params }: EventPageProps) {
  const event = events.find((e) => e.slug === params.slug);

  if (!event) {
    notFound();
  }

  return (
    <section className="section">
      <div className="container space-y-8">
        <header className="max-w-3xl space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
            Resources · Event
          </p>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            {event.title}
          </h1>
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-neutral-500">
            {event.date} · {event.location}
          </p>
          <p className="text-sm text-neutral-700">{event.summary}</p>
        </header>

        <article className="card-base p-5 space-y-4 text-sm text-neutral-800">
          {event.body.map((paragraph) => (
            <p key={paragraph.slice(0, 24)}>{paragraph}</p>
          ))}
        </article>

        <div className="flex flex-wrap gap-3 text-xs text-neutral-600">
          <Link
            href="/resources/events"
            className="underline-offset-4 hover:underline"
          >
            ← Back to events
          </Link>
        </div>
      </div>
    </section>
  );
}
