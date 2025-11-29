// app/(marketing)/products/mg-sglora/page.tsx
import Link from "next/link";

export default function MgSgloraPage() {
  return (
    <section className="section">
      <div className="container space-y-10">
        <header className="space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
            Product · Model Infrastructure
          </p>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            MG-SGLoRA — meta-genetic sparse generalized LoRA.
          </h1>
          <p className="max-w-2xl text-sm text-neutral-700">
            MG-SGLoRA is SHV&apos;s core optimization layer. It enables sparse,
            efficient adaptation of large models while preserving stability and
            long-term evolvability.
          </p>
        </header>

        <div className="grid gap-8 md:grid-cols-3">
          <div className="card-base p-5 md:col-span-2 space-y-3">
            <h2 className="text-sm font-semibold tracking-tight text-neutral-950">
              Why MG-SGLoRA matters
            </h2>
            <p className="text-sm text-neutral-700">
              As models grow, updating them without losing previous capabilities
              becomes harder. MG-SGLoRA is designed to inject new skills and
              behaviors without collapsing the rest of the system.
            </p>
            <p className="text-sm text-neutral-700">
              It forms a base layer for Eunoia and other SHV systems, allowing
              generational updates and experiments with far less compute waste.
            </p>
          </div>

          <div className="card-base p-5 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
              Applications
            </h3>
            <ul className="space-y-2 text-sm text-neutral-700">
              <li>• Rapid adaptation of large language models.</li>
              <li>• Multi-task specialization without full retraining.</li>
              <li>• Research into meta-learning and self-modifying systems.</li>
            </ul>
          </div>
        </div>

        <div className="card-base p-5 space-y-3">
          <h2 className="text-sm font-semibold tracking-tight text-neutral-950">
            Access & licensing
          </h2>
          <p className="text-sm text-neutral-700">
            MG-SGLoRA is available for select partners and research
            collaborations. SHV is exploring licensing pathways for institutions
            that need deep access to the technique.
          </p>
          <Link
            href="/company/contact"
            className="inline-flex text-xs font-medium text-neutral-900 underline-offset-4 hover:underline"
          >
            Talk to SHV about MG-SGLoRA →
          </Link>
        </div>
      </div>
    </section>
  );
}
