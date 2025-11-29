// app/(marketing)/company/ethics-safety/page.tsx
import Link from "next/link";

export default function EthicsSafetyPage() {
  return (
    <section className="section">
      <div className="container space-y-8">
        <header className="max-w-3xl space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
            Company · Ethics &amp; Safety
          </p>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            How SHV thinks about responsibility.
          </h1>
          <p className="text-sm text-neutral-700">
            SHV treats safety as design, not just policy. Ethics and safety are
            baked into how systems are conceived, tested, and deployed—especially
            those touching defense, emotions, and long-horizon autonomy.
          </p>
        </header>

        <div className="grid gap-8 md:grid-cols-2">
          <div className="card-base p-5 space-y-3">
            <h2 className="text-sm font-semibold tracking-tight text-neutral-950">
              Core principles
            </h2>
            <ul className="space-y-2 text-sm text-neutral-700">
              <li>• Human agency stays above automated systems.</li>
              <li>• High-stakes uses require stricter review and access.</li>
              <li>
                • Emotional AI is treated with extra care around vulnerability.
              </li>
              <li>• Transparency where possible, confidentiality where needed.</li>
            </ul>
          </div>

          <div className="card-base p-5 space-y-3">
            <h2 className="text-sm font-semibold tracking-tight text-neutral-950">
              Safety processes
            </h2>
            <p className="text-sm text-neutral-700">
              SHV uses internal safety reviews, red-teaming, and scenario
              testing before deploying capabilities outward—especially in defense
              or emotionally sensitive contexts.
            </p>
            <p className="text-sm text-neutral-700">
              Some systems remain strictly internal by design to avoid misuse or
              loss of control.
            </p>
          </div>
        </div>

        <div className="card-base p-5 space-y-3">
          <h2 className="text-sm font-semibold tracking-tight text-neutral-950">
            AI Safety Framework
          </h2>
          <p className="text-sm text-neutral-700">
            The SHV AI Safety Framework describes how power, access levels, and
            risk are handled across products and divisions. It is a living
            document that evolves as the systems do.
          </p>
          <Link
            href="/legal/ai-safety-framework"
            className="inline-flex text-xs font-medium text-neutral-900 underline-offset-4 hover:underline"
          >
            Read the AI Safety Framework →
          </Link>
        </div>
      </div>
    </section>
  );
}
