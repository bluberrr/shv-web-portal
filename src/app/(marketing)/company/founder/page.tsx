import type { Metadata } from "next";

/* ----------------------------------------
   SEO Metadata
----------------------------------------- */
export const metadata: Metadata = {
  title: "Shaurya Verma | Founder, Research Lead, and Steward of SHV Groups",
  description:
    "Shaurya Verma is the founder, research lead, and steward of SHV Groups, working on AGI, emotional intelligence, and foundational AI systems with long-term responsibility. Where intelligence meets presence.",
  keywords: [
    "Shaurya Verma",
    "Founder of SHV Groups",
    "Founder of SHV Groups Pvt Ltd",
    "Founder of SHV Groups India",
    "Founder of SHV Groups India Pvt Ltd",
    "Founder of SHV Groups India Private Limited",
    "Founder of SHV Groups Pvt. Ltd.",
    "Founder of SHV Groups pvt. ltd.",
    "AGI Researcher India",
    "Artificial General Intelligence Research",
    "Responsible AI Leadership",
    "AI Safety and Governance",
    "Foundational AI Research",
    "Emotional AI Research",
    "IndiaAI Vision",
    "Long-term AI Systems"
  ],
  openGraph: {
    title: "Shaurya Verma | Founder of SHV Groups",
    description:
      "Founder, research lead, and steward of SHV Groups. Focused on AGI, emotional intelligence, and responsible AI systems built for long-term stability.",
    url: "https://shvgroups.com/company/founder",
    siteName: "SHV Groups",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Shaurya Verma — Founder and Research Lead of SHV Groups"
      }
    ],
    type: "profile"
  },
  twitter: {
    card: "summary_large_image",
    title: "Shaurya Verma | Founder of SHV Groups",
    description:
      "Founder, research lead, and steward building AGI and foundational intelligence systems with long-term responsibility.",
    images: ["/og-image.png"]
  },
  robots: {
    index: true,
    follow: true
  }
};

/* ----------------------------------------
   Page Component
----------------------------------------- */
export default function FounderPage() {
  return (
    <main className="w-full bg-white text-black">
      <section className="px-6 py-20">
        <div className="max-w-4xl mx-auto flex flex-col gap-16">

          {/* Header */}
          <header className="space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
              Company · Founder
            </p>
            <h1 className="text-4xl md:text-5xl font-semibold tracking-tight">
              Shaurya Verma
            </h1>
            <p className="text-lg text-neutral-700 max-w-3xl">
              Founder, Research Lead, and Steward of SHV Groups.
              <br />
              Where intelligence meets presence.
            </p>
          </header>

          {/* Who */}
          <section className="space-y-6 text-base md:text-lg leading-relaxed text-neutral-800">
            <h2 className="text-2xl font-semibold">
              Who is Shaurya Verma
            </h2>

            <p>
              Shaurya Verma is the founder and research lead of SHV Groups, an
              intelligence research organization focused on the long-term
              development of advanced artificial intelligence systems.
            </p>

            <p>
              His work centers on understanding intelligence not as a static
              artifact, but as a system that evolves over time. This includes
              studying how learning, memory, emotion, and control interact as
              intelligence scales across complexity, context, and autonomy.
            </p>

            <p>
              SHV Groups was founded to create a structure where this kind of
              work could be pursued seriously, without being constrained by
              short-term product cycles or surface-level optimization.
            </p>
          </section>

          {/* Research Philosophy */}
          <section className="space-y-6">
            <h2 className="text-2xl font-semibold">
              Research philosophy
            </h2>

            <p className="text-base md:text-lg text-neutral-800">
              Shaurya’s research approach is grounded in first principles. Rather
              than optimizing solely for performance metrics, the focus is on
              coherence, stability, and long-term behavior.
            </p>

            <p className="text-base md:text-lg text-neutral-800">
              His work spans artificial intelligence, neuroscience-inspired
              architectures, psychology, and systems thinking. These domains are
              treated as interconnected components of the same problem rather
              than isolated disciplines.
            </p>

            <p className="text-base md:text-lg text-neutral-800">
              Intelligence, in this view, must remain governable as it grows.
              Capability without structure is treated as a liability, not an
              achievement.
            </p>
          </section>

          {/* Role */}
          <section className="space-y-6">
            <h2 className="text-2xl font-semibold">
              Role within SHV Groups
            </h2>

            <p className="text-base md:text-lg text-neutral-800">
              As founder and research lead, Shaurya Verma remains directly
              involved in defining research direction, architectural principles,
              and safety constraints across SHV Groups.
            </p>

            <p className="text-base md:text-lg text-neutral-800">
              Accountability for foundational decisions remains explicit and
              centralized. The role is not to maximize visibility, but to
              maintain intellectual continuity and responsibility across all
              systems developed within the organization.
            </p>

            <p className="text-base md:text-lg text-neutral-800">
              Research is treated as a continuous process rather than a phase
              that ends when products begin.
            </p>
          </section>

          {/* Responsibility */}
          <section className="space-y-6">
            <h2 className="text-2xl font-semibold">
              Responsibility and stewardship
            </h2>

            <p className="text-base md:text-lg text-neutral-800">
              Building advanced intelligence carries responsibility that extends
              beyond technical success. Decisions made at the research and
              architectural level influence how systems behave years later.
            </p>

            <p className="text-base md:text-lg text-neutral-800">
              As steward of SHV Groups, Shaurya Verma treats safety, governance,
              and long-term alignment as design constraints, not afterthoughts.
              Progress is deliberately paced. Disclosure is intentional.
              Deployment follows readiness.
            </p>

            <p className="text-base md:text-lg text-neutral-800">
              This approach aligns closely with India’s national AI vision,
              emphasizing ethical, secure, and socially responsible development
              of advanced intelligence.
            </p>
          </section>

          {/* Closing */}
          <section className="space-y-4">
            <h2 className="text-2xl font-semibold">
              Looking ahead
            </h2>

            <p className="text-base md:text-lg text-neutral-800">
              The work undertaken at SHV Groups is expected to unfold over long
              horizons. The objective is not rapid exposure, but durable
              contribution.
            </p>

            <p className="text-base md:text-lg font-medium text-neutral-900">
              The goal is not to be early. The goal is to be correct.
            </p>
          </section>

        </div>
      </section>
    </main>
  );
}
