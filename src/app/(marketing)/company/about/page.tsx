import type { Metadata } from "next";

/* ----------------------------------------
   SEO Metadata
----------------------------------------- */
export const metadata: Metadata = {
  title: "About SHV Groups | Where Intelligence Meets Presence",
  description:
    "SHV Groups is a founder-led intelligence company building AGI, emotional AI, and foundational research systems with long-term responsibility. Where intelligence meets presence.",
  keywords: [
    "SHV Groups",
    "Shaurya Verma",
    "AGI Research India",
    "Responsible AI",
    "IndiaAI Vision",
    "Emotional AI",
    "Foundational AI Research",
    "Long-term Intelligence Systems",
    "AI Safety and Alignment"
  ],
  openGraph: {
    title: "About SHV Groups",
    description:
      "SHV Groups is a founder-led intelligence company focused on AGI, emotional AI, and foundational research. Built for coherence, stability, and long-term impact.",
    url: "https://shvgroups.com/company/about",
    siteName: "SHV Groups",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "SHV Groups — Where Intelligence Meets Presence"
      }
    ],
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "About SHV Groups",
    description:
      "A founder-led intelligence company building AGI, emotional AI, and foundational research systems responsibly.",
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
export default function AboutPage() {
  return (
    <main className="w-full bg-white text-black">
      <section className="px-6 py-20">
        <div className="max-w-4xl mx-auto flex flex-col gap-16">

          {/* Header */}
          <header className="space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
              Company · About
            </p>
            <h1 className="text-4xl md:text-5xl font-semibold tracking-tight">
              The story behind SHV Groups
            </h1>
            <p className="text-lg text-neutral-700 max-w-3xl">
              Where intelligence meets presence.
            </p>
          </header>

          {/* Story */}
          <section className="space-y-6 text-base md:text-lg leading-relaxed text-neutral-800">
            <p>
              SHV Groups was founded to address a limitation that became
              increasingly difficult to ignore.
            </p>

            <p>
              As artificial intelligence systems grew more capable, they also
              became more fragmented. Models improved at specific tasks, but
              their behavior across time, context, and scale remained unstable.
              Intelligence advanced faster than understanding. Speed outpaced
              structure.
            </p>

            <p>
              SHV Groups was created to work on that gap.
            </p>

            <p>
              From the beginning, the goal was not to build a single product or
              chase a market opportunity. It was to approach intelligence as a
              long-term system, one that evolves, accumulates memory, and carries
              real consequences.
            </p>

            <p className="font-medium">
              SHV Groups exists to build intelligence that lasts.
            </p>
          </section>

          {/* Why */}
          <section className="space-y-6">
            <h2 className="text-2xl font-semibold">
              Why SHV Groups was created
            </h2>

            <p className="text-base md:text-lg text-neutral-800">
              Most technology companies are designed around outputs. They
              measure progress through launches, features, and short-term
              metrics. That approach works well for many kinds of software. It
              does not work well for intelligence.
            </p>

            <p className="text-base md:text-lg text-neutral-800">
              Intelligence is not static. It adapts. It remembers. It changes its
              own structure. When systems like this are developed without strong
              foundations, complexity compounds faster than control.
            </p>

            <p className="text-base md:text-lg text-neutral-800">
              The founder of SHV Groups began by working across artificial
              intelligence, neuroscience, psychology, and human behavior. Over
              time, it became clear that isolated solutions were insufficient.
              Intelligence needed to be designed as an ecosystem, not a feature.
            </p>
          </section>

          {/* Founder */}
          <section className="space-y-6">
            <h2 className="text-2xl font-semibold">
              Founder’s note
            </h2>

            <p className="text-sm font-medium text-neutral-600">
              From Shaurya Verma, Founder
            </p>

            <p className="text-base md:text-lg text-neutral-800">
              SHV Groups was not created to be a startup in the conventional
              sense.
            </p>

            <p className="text-base md:text-lg text-neutral-800">
              It was created because I could not find an existing structure that
              allowed me to work on intelligence seriously, without reducing it
              to a product, a demo, or a short-term objective.
            </p>

            <p className="text-base md:text-lg text-neutral-800">
              Intelligence is not something you ship once. It grows, adapts, and
              influences the systems around it. If built carelessly, it creates
              instability. If built thoughtfully, it can support decades of
              progress.
            </p>

            <p className="text-base md:text-lg text-neutral-800">
              I founded SHV Groups to create the conditions for that kind of
              work. A place where research is not rushed, where systems are
              allowed to mature, and where responsibility is treated as a design
              constraint, not an afterthought.
            </p>

            <p className="text-base md:text-lg text-neutral-800">
              The company is built with the assumption that its most important
              contributions will take time. That is intentional.
            </p>
          </section>

          {/* What we do */}
          <section className="space-y-6">
            <h2 className="text-2xl font-semibold">
              What SHV Groups does
            </h2>

            <ul className="list-disc pl-6 space-y-2 text-base md:text-lg text-neutral-800">
              <li>Artificial General Intelligence systems such as Eunoia</li>
              <li>Emotional intelligence systems focused on presence and attachment</li>
              <li>Foundational research into convergence, control, and stability</li>
              <li>Neuroscience-inspired intelligence architectures</li>
              <li>Applied platforms and real-world deployment systems</li>
              <li>Creative and narrative systems at the intersection of intelligence and meaning</li>
            </ul>
          </section>

          {/* Responsibility */}
          <section className="space-y-6">
            <h2 className="text-2xl font-semibold">
              Responsibility and long-term alignment
            </h2>

            <p className="text-base md:text-lg text-neutral-800">
              SHV Groups treats the development of advanced intelligence as a
              responsibility, not just a technical challenge.
            </p>

            <p className="text-base md:text-lg text-neutral-800">
              As intelligent systems become more capable, the risks associated
              with misuse, misalignment, and instability increase. Addressing
              these risks requires more than policy compliance. It requires
              responsible design at the architectural level.
            </p>

            <p className="text-base md:text-lg text-neutral-800">
              SHV Groups approaches responsible AI as a first-principles
              problem. Safety, control, transparency, and long-term stability
              are treated as design constraints, not external requirements added
              after deployment.
            </p>

            <p className="text-base md:text-lg text-neutral-800">
              Research decisions are evaluated not only by what systems can do,
              but by how they behave over time, under uncertainty, and at scale.
            </p>
          </section>

          {/* Commitment */}
          <section className="space-y-6">
            <h2 className="text-2xl font-semibold">
              Commitment to responsible AI development
            </h2>

            <ul className="list-disc pl-6 space-y-2 text-base md:text-lg text-neutral-800">
              <li>Designed with clear constraints and accountability</li>
              <li>Aligned with human values and social context</li>
              <li>Developed with long-term safety and stability in mind</li>
              <li>Resistant to misuse through architectural safeguards</li>
            </ul>

            <p className="text-base md:text-lg text-neutral-800">
              This commitment applies across research, deployment, and real-world
              applications. Responsible AI is not a single feature. It is a
              continuous process that spans the full lifecycle of an intelligent
              system.
            </p>
          </section>

          {/* IndiaAI */}
          <section className="space-y-6">
            <h2 className="text-2xl font-semibold">
              Alignment with India’s AI vision
            </h2>

            <p className="text-base md:text-lg text-neutral-800">
              SHV Groups’ approach aligns closely with India’s national vision
              for artificial intelligence. IndiaAI emphasizes the development
              of AI systems that are ethical, inclusive, secure, and beneficial
              at scale.
            </p>

            <p className="text-base md:text-lg text-neutral-800">
              As an Indian-founded company, SHV Groups recognizes the importance
              of developing advanced intelligence that serves national
              interests, respects societal values, and contributes to long-term
              technological sovereignty.
            </p>

            <p className="text-base md:text-lg text-neutral-800">
              The company supports the broader objective of positioning India as
              a global leader in responsible AI research and deployment through
              foundational work, not short-term imitation.
            </p>
          </section>

          {/* Pace */}
          <section className="space-y-6">
            <h2 className="text-2xl font-semibold">
              Building with responsibility, not haste
            </h2>

            <p className="text-base md:text-lg text-neutral-800">
              SHV Groups does not pursue capability without consideration.
            </p>

            <p className="text-base md:text-lg text-neutral-800">
              Progress is deliberately paced. Disclosure is intentional.
              Deployment follows readiness.
            </p>

            <p className="text-base md:text-lg text-neutral-800">
              This approach ensures that advanced intelligence is introduced
              into the world with care, foresight, and respect for its potential
              impact.
            </p>
          </section>

          {/* Closing */}
          <section className="space-y-4">
            <h2 className="text-2xl font-semibold">
              Looking forward
            </h2>

            <p className="text-base md:text-lg text-neutral-800">
              SHV Groups was founded with the expectation that its most important
              work would unfold over decades.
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
