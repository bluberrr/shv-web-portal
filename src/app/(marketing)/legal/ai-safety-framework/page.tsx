import type { Metadata } from "next";

/* ----------------------------------------
   SEO Metadata
----------------------------------------- */
export const metadata: Metadata = {
  title: "SHV AI Safety Framework | Responsible AGI Development",
  description:
    "The SHV AI Safety Framework outlines how SHV Groups approaches safety, governance, and responsibility in the development of advanced intelligence and AGI systems.",
  keywords: [
    "SHV AI Safety Framework",
    "Responsible AI",
    "AGI Safety",
    "AI Governance",
    "IndiaAI",
    "AI Alignment",
    "AI Risk Management",
    "Advanced Intelligence Safety",
    "Long-term AI Responsibility"
  ],
  openGraph: {
    title: "SHV AI Safety Framework",
    description:
      "A foundational framework describing how SHV Groups governs risk, access, and responsibility as its intelligence systems scale.",
    url: "https://shvgroups.com/legal/ai-safety-framework",
    siteName: "SHV Groups",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "SHV Groups AI Safety Framework"
      }
    ],
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "SHV AI Safety Framework",
    description:
      "How SHV Groups approaches safety, governance, and responsibility in advanced intelligence systems.",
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
export default function AISafetyFrameworkPage() {
  return (
    <main className="w-full bg-white text-black">
      <section className="px-6 py-20">
        <div className="max-w-4xl mx-auto flex flex-col gap-16">

          {/* Header */}
          <header className="space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
              Legal · Safety
            </p>
            <h1 className="text-4xl md:text-5xl font-semibold tracking-tight">
              SHV AI Safety Framework
            </h1>
            <p className="text-lg text-neutral-700 max-w-3xl">
              This document outlines how SHV Groups approaches power, access, and
              risk as its intelligence systems grow. It is not marketing. It is
              a baseline commitment.
            </p>
          </header>

          {/* Foundational Commitment */}
          <section className="space-y-6 text-base md:text-lg leading-relaxed text-neutral-800">
            <p>
              As intelligence systems increase in capability, generality, and
              autonomy, the consequences of design decisions compound over time.
              Choices made early in architecture, access control, and incentives
              shape system behavior years later in ways that are difficult or
              impossible to reverse.
            </p>

            <p>
              SHV Groups treats safety as a foundational design problem. It is
              not a compliance layer, a policy add-on, or a post-deployment
              mitigation strategy. It is a property that must be embedded into
              how intelligence is built, governed, and introduced into the
              world.
            </p>

            <p>
              This framework exists to make explicit how SHV Groups thinks about
              responsibility in the development of advanced intelligence,
              including systems that may approach or exceed human-level
              generality.
            </p>
          </section>

          {/* Intelligence as a System */}
          <section className="space-y-6">
            <h2 className="text-2xl font-semibold">
              Intelligence is not neutral infrastructure
            </h2>

            <p className="text-base md:text-lg text-neutral-800">
              Advanced intelligence systems differ fundamentally from
              traditional software. They do not simply execute instructions.
              They interpret goals, adapt behavior, and operate across changing
              contexts.
            </p>

            <p className="text-base md:text-lg text-neutral-800">
              As systems gain the ability to generalize, plan, and influence
              real-world outcomes, they accumulate leverage. At sufficient
              scale, even small misalignments can produce disproportionate harm.
            </p>

            <p className="text-base md:text-lg text-neutral-800">
              Safety in this context is not about preventing isolated failures.
              It is about ensuring long-term stability in complex environments
              where uncertainty, misuse, and emergent behavior are unavoidable.
            </p>
          </section>

          {/* First Principles */}
          <section className="space-y-6">
            <h2 className="text-2xl font-semibold">
              First-principles approach to safety
            </h2>

            <p className="text-base md:text-lg text-neutral-800">
              SHV Groups approaches AI safety from first principles. Rather than
              focusing solely on surface-level compliance, the company evaluates
              how systems behave over time, under pressure, and at scale.
            </p>

            <p className="text-base md:text-lg text-neutral-800">
              Key questions include how objectives interact, how behavior shifts
              when incentives change, and how systems respond when supervision
              is incomplete or delayed.
            </p>

            <p className="text-base md:text-lg text-neutral-800">
              Safety is evaluated across time horizons measured in years, not
              release cycles.
            </p>
          </section>

          {/* Tiered Access */}
          <section className="space-y-6">
            <h2 className="text-2xl font-semibold">
              Tiered access to intelligence
            </h2>

            <p className="text-base md:text-lg text-neutral-800">
              Not all intelligence should be exposed equally. As capability
              increases, unrestricted access amplifies the risk of misuse,
              overreliance, and unintended consequences.
            </p>

            <p className="text-base md:text-lg text-neutral-800">
              SHV Groups enforces tiered access across internal research systems,
              strategic deployments, and public-facing products. More capable
              systems require stronger safeguards, stricter review, and narrower
              operational scope.
            </p>

            <p className="text-base md:text-lg text-neutral-800">
              Some capabilities are intentionally never exposed publicly. This
              is not secrecy for its own sake. It is proportional responsibility.
            </p>
          </section>

          {/* High Stakes */}
          <section className="space-y-6">
            <h2 className="text-2xl font-semibold">
              High-stakes domains and constrained deployment
            </h2>

            <p className="text-base md:text-lg text-neutral-800">
              Certain application domains magnify risk by their nature. Defense,
              autonomy, emotionally sensitive interaction, and real-world
              decision-making introduce consequences that cannot be easily
              reversed.
            </p>

            <p className="text-base md:text-lg text-neutral-800">
              In such contexts, SHV Groups applies slower rollout timelines,
              stricter review, increased human oversight, and conservative
              capability thresholds. In some cases, systems remain internal
              indefinitely.
            </p>
          </section>

          {/* Monitoring */}
          <section className="space-y-6">
            <h2 className="text-2xl font-semibold">
              Behavioral analysis, monitoring, and stress testing
            </h2>

            <p className="text-base md:text-lg text-neutral-800">
              Safety cannot be assumed. It must be tested continuously. SHV
              Groups evaluates system behavior through internal red-teaming,
              adversarial testing, and long-term monitoring.
            </p>

            <p className="text-base md:text-lg text-neutral-800">
              Monitoring focuses on system-level behavior rather than individual
              users, and is conducted with respect for privacy and
              proportionality.
            </p>
          </section>

          {/* Human Oversight */}
          <section className="space-y-6">
            <h2 className="text-2xl font-semibold">
              Human oversight and meaningful intervention
            </h2>

            <p className="text-base md:text-lg text-neutral-800">
              Fully autonomous control is not appropriate in all contexts. When
              systems interact with real-world consequences, SHV Groups
              prioritizes human oversight, manual intervention, and fail-safe
              mechanisms.
            </p>

            <p className="text-base md:text-lg text-neutral-800">
              Humans retain the authority to pause, modify, or disable systems
              when necessary. Autonomy is introduced incrementally, not all at
              once.
            </p>
          </section>

          {/* Governance */}
          <section className="space-y-6">
            <h2 className="text-2xl font-semibold">
              Governance and oversight
            </h2>

            <p className="text-base md:text-lg text-neutral-800">
              SHV Groups maintains internal governance structures that separate
              research ambition from deployment authority. No single individual
              or team has unilateral control over the release of high-impact
              systems.
            </p>

            <p className="text-base md:text-lg text-neutral-800">
              As systems mature, SHV Groups engages external advisors, domain
              experts, and independent reviewers to evaluate risk and challenge
              assumptions.
            </p>

            <p className="text-base md:text-lg text-neutral-800">
              A core governance principle is the separation between what a
              system can do and what it is allowed to do. Capability does not
              imply exposure.
            </p>
          </section>

          {/* IndiaAI */}
          <section className="space-y-6">
            <h2 className="text-2xl font-semibold">
              Alignment with India’s AI vision
            </h2>

            <p className="text-base md:text-lg text-neutral-800">
              SHV Groups’ approach aligns closely with India’s national vision
              for artificial intelligence, which emphasizes ethical, inclusive,
              secure, and scalable AI development.
            </p>

            <p className="text-base md:text-lg text-neutral-800">
              As an Indian-founded company, SHV Groups recognizes the importance
              of technological sovereignty, societal trust, and long-term
              national capability.
            </p>
          </section>

          {/* Pace */}
          <section className="space-y-6">
            <h2 className="text-2xl font-semibold">
              Building with responsibility, not haste
            </h2>

            <p className="text-base md:text-lg text-neutral-800">
              SHV Groups does not equate speed with progress. Disclosure is
              intentional. Deployment follows readiness.
            </p>

            <p className="text-base md:text-lg text-neutral-800">
              Introducing advanced intelligence into the world is not a
              reversible act. This framework exists to ensure it is done with
              care, foresight, and respect for its potential impact.
            </p>
          </section>

          {/* Closing */}
          <section className="space-y-4">
            <h2 className="text-2xl font-semibold">
              Closing perspective
            </h2>

            <p className="text-base md:text-lg text-neutral-800">
              Safety is not separate from intelligence. It is part of
              intelligence.
            </p>

            <p className="text-base md:text-lg font-medium text-neutral-900">
              The goal is not to be first. The goal is to be correct.
            </p>
          </section>

        </div>
      </section>
    </main>
  );
}
