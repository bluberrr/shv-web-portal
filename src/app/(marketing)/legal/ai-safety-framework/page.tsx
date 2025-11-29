// app/(marketing)/legal/ai-safety-framework/page.tsx

export default function AiSafetyFrameworkPage() {
  return (
    <section className="section">
      <div className="container space-y-8">
        <header className="max-w-3xl space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
            Legal · AI Safety Framework
          </p>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            SHV AI Safety Framework.
          </h1>
          <p className="text-sm text-neutral-700">
            This document outlines how SHV thinks about power, access, and risk
            as its intelligence systems grow. It is not marketing; it is a
            baseline commitment.
          </p>
        </header>

        <article className="card-base p-5 space-y-4 text-sm text-neutral-800">
          <section className="space-y-2">
            <h2 className="text-sm font-semibold tracking-tight text-neutral-950">
              1. Tiered access to intelligence
            </h2>
            <p>
              Not all capabilities are exposed equally. Internal SHV systems,
              strategic partners, and public APIs operate at different levels of
              power and control.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-sm font-semibold tracking-tight text-neutral-950">
              2. High-stakes domains
            </h2>
            <p>
              Work in defense, autonomy, or emotionally sensitive contexts is
              subject to stricter review, slower rollout, and more limited
              access. In some cases, capabilities will remain strictly internal.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-sm font-semibold tracking-tight text-neutral-950">
              3. Behavior, monitoring &amp; red-teaming
            </h2>
            <p>
              Systems are stress-tested against misuse scenarios. Logs and
              monitoring (with respect for privacy) help detect abuse and guide
              safeguards and policy updates.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-sm font-semibold tracking-tight text-neutral-950">
              4. Human control &amp; override
            </h2>
            <p>
              When systems touch real-world consequences, SHV prioritizes human
              oversight, manual overrides, and fail-safes over fully automated
              control loops.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-sm font-semibold tracking-tight text-neutral-950">
              5. Constant revision
            </h2>
            <p>
              As capabilities evolve, so does this framework. SHV treats safety
              not as a finished policy but as an ongoing engineering and ethical
              practice.
            </p>
          </section>
        </article>
      </div>
    </section>
  );
}
