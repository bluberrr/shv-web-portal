// app/(marketing)/company/about/page.tsx

export default function CompanyAboutPage() {
  return (
    <section className="section">
      <div className="container space-y-8">
        <header className="max-w-3xl space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
            Company · About
          </p>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            The story behind SHV Groups.
          </h1>
          <p className="text-sm text-neutral-700">
            SHV Groups exists to treat intelligence as a long-term craft—not a
            one-off product. It brings together AGI, emotional AI, neuroscience,
            space, and creative systems under one roof with a single alignment:
            build things that last and protect what matters.
          </p>
        </header>

        <div className="grid gap-8 md:grid-cols-2">
          <div className="card-base p-5 space-y-3">
            <h2 className="text-sm font-semibold tracking-tight text-neutral-950">
              A company built around a brain.
            </h2>
            <p className="text-sm text-neutral-700">
              Instead of a single app or service, SHV is structured like a
              brain—divisions for research, deployment, biology, space, and
              creativity, all coordinated by a shared intelligence stack.
            </p>
            <p className="text-sm text-neutral-700">
              The goal is not to build a feature or a moment. The goal is to
              build a durable intelligence architecture that can support decades
              of projects across many industries.
            </p>
          </div>

          <div className="card-base p-5 space-y-3">
            <h2 className="text-sm font-semibold tracking-tight text-neutral-950">
              What SHV focuses on
            </h2>
            <ul className="space-y-2 text-sm text-neutral-700">
              <li>• AGI systems like Eunoia and its world-model Sigma.</li>
              <li>• Emotional AI like Velin for presence and attachment.</li>
              <li>• Neuroscience-inspired architectures and research.</li>
              <li>• Robotics, defense, and future space deployments.</li>
              <li>• Creative platforms, narratives, and experiences.</li>
            </ul>
          </div>
        </div>

        <div className="card-base p-5 space-y-3">
          <h2 className="text-sm font-semibold tracking-tight text-neutral-950">
            Structure of SHV Groups
          </h2>
          <ul className="space-y-2 text-sm text-neutral-700">
            <li>• SHV Tech &amp; Research — core AGI and emotional systems.</li>
            <li>• SHV AI Systems — deployment, APIs, and infrastructure.</li>
            <li>
              • SHV BioEngineering &amp; Neural Biology — bridging brains and
              models.
            </li>
            <li>
              • SHV Space, Defense &amp; Robotics — systems for hard
              environments.
            </li>
            <li>
              • SHV Creative &amp; Arts — stories, media, and creative tools.
            </li>
            <li>
              • Hospitality &amp; Experiences — future physical spaces and
              events.
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
