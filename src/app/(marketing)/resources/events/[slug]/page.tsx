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
    slug: "lokaksema-2026-global-ai-wellbeing-summit",
    title: "Lokaksema 2026: Global AI Wellbeing Summit",
    date: "June 10-11 2026",
    location: "To be announced",
    summary:
      "An Initiative focused on global AI wellbeing and ethical development.",
body: [
  "Lokakṣema 2026: Global AI Well-being Summit – India Leading the Charge for Responsible Artificial Intelligence. Discover Lokakṣema 2026: The Global AI Well-being Summit — India’s visionary initiative by SHV Groups and Utopian Space to unite governments, innovators, and communities for responsible AI and human well-being.",
  "Introduction to Lokakṣema",
  "Lokakṣema — derived from Sanskrit meaning “welfare of the world” — embodies India’s vision for using Artificial Intelligence (AI) as a force for human progress, equity, and sustainability. The Lokakṣema 2026 Global AI Well-being Summit, hosted by SHV Groups and Utopian Space, aims to be the world’s most inclusive platform for ethical AI collaboration.",
  "Unlike typical tech conferences, Lokakṣema 2026 transcends commercial and academic silos to create actionable pathways for AI-for-humanity — connecting researchers, governments, investors, and citizens in one transformative ecosystem.",
  "The event is more than a summit; it is the birth of a global institution that will shape how AI advances the human condition.",
  "Vision: AI for Humanity, AI for the Future",
  "At its core, Lokakṣema’s vision is to ensure that AI technologies serve human well-being, rather than simply accelerate industrial growth. By 2030, the summit aspires to stand alongside landmark global frameworks like the Paris Agreement and the Universal Declaration of Human Rights, symbolizing worldwide commitment to ethical and equitable AI governance.",
  "This vision highlights India’s unique role as a neutral global convener — bridging developed and developing nations in shaping responsible technological futures.",
  "Mission: Building Bridges for Responsible AI",
  "The mission of Lokakṣema 2026 is to catalyze collaboration across four domains:",
  "Research & Innovation: Advancing AI frontiers through open science and reproducibility.",
  "Policy & Governance: Developing actionable frameworks that balance innovation with ethics.",
  "Industry & Investment: Enabling commercialization and responsible scaling of AI-for-good projects.",
  "Communities & Citizens: Empowering underserved populations through equitable AI solutions.",
  "Together, these pillars ensure that the summit converts dialogue into deployment, turning ideas into impact.",
  "Goals and Strategic Commitments",
  "Lokakṣema 2026 is driven by five measurable strategic goals:",
  "1. Position India as a Neutral Global Convener",
  "Host delegations from 30+ countries across the Global North and South.",
  "Publish the New Delhi Accord on Responsible AI — a global declaration for ethical AI adoption.",
  "2. Deliver Tangible Sponsorship and Innovation Value",
  "Generate over USD 1 million in sponsorships, ensuring value through measurable KPIs like media reach, ROI, and partnership pilots.",
  "3. Catalyze Deployable AI-for-Good Pilots",
  "Incubate at least 15 actionable AI projects addressing healthcare, climate, education, and public safety.",
  "Launch partnerships with Indian ministries and international organizations.",
  "4. Establish Permanent Institutional Structures",
  "Launch the Lokakṣema Foundation and Global Advisory Council to sustain research, grants, and governance.",
  "5. Build a Global Digital AI Community",
  "Create a 50,000+ member global platform by 2028 for AI collaboration and impact monitoring.",
  "Summit Overview",
  "The Lokakṣema 2026 Summit will be held at Bharat Mandapam, Pragati Maidan, New Delhi — a world-class venue symbolic of India’s global leadership. Designed as a hybrid event, it will blend on-ground engagement with digital access for inclusivity.",
  "Legacy and Long-Term Impact",
  "Lokakṣema 2026 is not a one-time conference — it’s a movement for institutional change. Its five-year legacy roadmap (2026–2030) includes:",
  "Establishing regional Lokakṣema hubs in Africa, Europe, and Latin America.",
  "Launching AI-for-Good Fellowships and research grants.",
  "Publishing an annual State of Responsible AI Report.",
  "Building partnerships with UNESCO, OECD, and WHO for policy alignment.",
  "By institutionalizing outcomes, Lokakṣema transforms from event to ecosystem.",
  "Sustainability and Ethical Governance",
  "Lokakṣema adopts UN SDG principles, emphasizing environmental responsibility and ethical AI governance. Key commitments include:",
  "50%+ renewable energy operations.",
  "Zero single-use plastics policy.",
  "Full accessibility for differently-abled participants.",
  "Strong data privacy compliance under India’s DPDP Act 2023 and GDPR.",
  "Frequently Asked Questions (FAQs)",
  "1. What is Lokakṣema 2026? A global summit uniting governments, industry, and communities to advance AI for human well-being, hosted by SHV Groups in New Delhi.",
  "2. Who can participate? Researchers, policymakers, investors, students, and innovators from around the world — both physically and virtually.",
  "3. What makes Lokakṣema unique? Its focus on ethical AI, measurable outcomes, and permanent legacy institutions beyond the event itself.",
  "4. What is the Utopian Space Global Hackathon-26? A 48-hour global innovation challenge producing open-source AI solutions for health, climate, and humanitarian sectors.",
  "5. When and where will the summit take place? Second Quarter 2026 at Bharat Mandapam, Pragati Maidan, New Delhi.",
  "6. How does Lokakṣema contribute to India’s global standing? It cements India’s leadership as a global AI ethics and innovation hub, fostering North–South collaboration.",
  "Conclusion",
  "The Lokakṣema 2026: Global AI Well-being Summit is more than an event — it’s a defining moment for how humanity shapes artificial intelligence. By aligning innovation with ethics and profit with purpose, it places India at the forefront of the global AI revolution.",
  "Through its vision of “AI for Humanity,” Lokakṣema 2026 will leave a lasting legacy — transforming technology into a true instrument of global welfare.",
  "Attendance details, formats, and invitations will be released closer to the date as the system reaches its public-ready milestones.",
  "For inquiries, please contact lokaksema: https://lokaksema.shvgrpoups.com.",
],
  },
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
