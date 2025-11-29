// app/(marketing)/products/eunoia/page.tsx
import Link from "next/link";

export default function EunoiaPage() {
  return (
    <section className="section">
      <div className="container space-y-10">
        <header className="space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
            Product · AGI
          </p>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Eunoia — SHV&apos;s generational AGI engine.
          </h1>
          <p className="max-w-2xl text-sm text-neutral-700">
            Eunoia is a self-evolving intelligence system designed to learn
            across generations instead of static training cycles. It combines
            neural cognition, behavioral simulation, emotional memory, and
            self-adaptive intelligence into a single core.
          </p>
        </header>

        <div className="grid gap-8 md:grid-cols-3">
          <div className="card-base p-5 md:col-span-2">
            <h2 className="text-sm font-semibold tracking-tight text-neutral-950">
              What Eunoia is built for
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-neutral-700">
              <li>• Long-horizon reasoning and planning.</li>
              <li>• Persistent memory across sessions and versions.</li>
              <li>• Multi-modal understanding of complex environments.</li>
              <li>• Adaptive behavior guided by ethics and safety layers.</li>
            </ul>
          </div>

          <div className="card-base p-5 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
              Access
            </h3>
            <p className="text-sm text-neutral-700">
              Eunoia is being developed as an internal SHV brain with tiered
              external access planned for enterprises, governments, and select
              partners.
            </p>
            <Link
              href="/company/contact"
              className="inline-flex text-xs font-medium text-neutral-900 underline-offset-4 hover:underline"
            >
              Talk to SHV about Eunoia →
            </Link>
          </div>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          <div className="card-base p-5 space-y-3 md:col-span-2">
            <h2 className="text-sm font-semibold tracking-tight text-neutral-950">
              Core architecture themes
            </h2>
            <p className="text-sm text-neutral-700">
              Eunoia stacks world modeling, emotional context, and behavioral
              policies. It is designed to grow its own internal representations
              while keeping strict guardrails through SHV&apos;s ethics
              framework.
            </p>
            <p className="text-sm text-neutral-700">
              Legacy and identity systems allow Eunoia to build a consistent
              sense of self across updates—supporting higher-level coherence and
              recall.
            </p>
          </div>
          <div className="card-base p-5 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
              For developers
            </h3>
            <p className="text-sm text-neutral-700">
              A beta layer of Eunoia will eventually ship through SHV APIs,
              giving developers access to a safe subset of the core engine.
            </p>
            <Link
              href="/developers"
              className="inline-flex text-xs font-medium text-neutral-900 underline-offset-4 hover:underline"
            >
              Learn about SHV for developers →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
