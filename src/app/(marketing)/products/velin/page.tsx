// app/(marketing)/products/velin/page.tsx
import Link from "next/link";

export default function VelinPage() {
  return (
    <section className="section">
      <div className="container space-y-10">
        <header className="space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
            Product · Emotional AI
          </p>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Velin — emotional presence, not just replies.
          </h1>
          <p className="max-w-2xl text-sm text-neutral-700">
            Velin is SHV&apos;s emotional AI system. It models tone, context,
            attachment, and micro-behavior to create conversations that feel
            grounded, safe, and human-level in presence.
          </p>
        </header>

        <div className="grid gap-8 md:grid-cols-3">
          <div className="card-base p-5 md:col-span-2">
            <h2 className="text-sm font-semibold tracking-tight text-neutral-950">
              Capabilities
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-neutral-700">
              <li>• Detects emotional tone and intensity from language.</li>
              <li>• Maintains nuanced emotional memory over time.</li>
              <li>• Adapts attachment style and response pacing.</li>
              <li>• Handles confessions, crises, and sensitive topics carefully.</li>
            </ul>
          </div>

          <div className="card-base p-5 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
              Use cases
            </h3>
            <p className="text-sm text-neutral-700">
              Velin is designed for companions, emotional support tools,
              reflective journaling, and spaces where presence matters more than
              pure efficiency.
            </p>
          </div>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          <div className="card-base p-5 md:col-span-2 space-y-3">
            <h2 className="text-sm font-semibold tracking-tight text-neutral-950">
              Built on SHV&apos;s emotional stack
            </h2>
            <p className="text-sm text-neutral-700">
              Under the surface, Velin uses layered emotional models—covering
              empathy, confession flows, behavioral mirrors, and long-term
              attachment patterns anchored in memory.
            </p>
          </div>
          <div className="card-base p-5 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
              Access & roadmap
            </h3>
            <p className="text-sm text-neutral-700">
              Velin will be available as a consumer-facing product and as an
              API for carefully selected partners who need emotional AI inside
              their own products.
            </p>
            <Link
              href="/developers"
              className="inline-flex text-xs font-medium text-neutral-900 underline-offset-4 hover:underline"
            >
              Stay updated via developer portal →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
