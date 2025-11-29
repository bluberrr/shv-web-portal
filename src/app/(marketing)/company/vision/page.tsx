// app/(marketing)/company/vision/page.tsx

export default function CompanyVisionPage() {
  return (
    <section className="section">
      <div className="container space-y-8">
        <header className="max-w-3xl space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
            Company · Vision
          </p>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Where SHV is going.
          </h1>
          <p className="text-sm text-neutral-700">
            SHV&apos;s vision is to build an intelligence stack that can outlast
            hype cycles, handle real-world responsibility, and stay rooted in
            human values—even as it scales in power.
          </p>
        </header>

        <div className="grid gap-8 md:grid-cols-2">
          <div className="card-base p-5 space-y-3">
            <h2 className="text-sm font-semibold tracking-tight text-neutral-950">
              Long-term horizon
            </h2>
            <p className="text-sm text-neutral-700">
              SHV thinks in decades, not quarters. It sees AGI, emotional AI,
              and world models as infrastructure for entire industries: defense,
              research, storytelling, hospitality, and more.
            </p>
            <p className="text-sm text-neutral-700">
              The aim is not to chase every possible use case. It is to build a
              few deep, aligned systems that other people and organizations can
              safely build on top of.
            </p>
          </div>

          <div className="card-base p-5 space-y-3">
            <h2 className="text-sm font-semibold tracking-tight text-neutral-950">
              Human-first intelligence
            </h2>
            <p className="text-sm text-neutral-700">
              SHV treats emotional presence, trust, and psychological safety as
              central parts of intelligence—not side features. Systems like
              Velin are designed around human nervous systems, not just prompts.
            </p>
            <p className="text-sm text-neutral-700">
              The vision is a world where advanced AI is powerful, but feels
              understandable, grounded, and on your side.
            </p>
          </div>
        </div>

        <div className="card-base p-5 space-y-3">
          <h2 className="text-sm font-semibold tracking-tight text-neutral-950">
            How SHV plans to scale
          </h2>
          <ul className="space-y-2 text-sm text-neutral-700">
            <li>• Keep the core AGI brain internal and secure.</li>
            <li>• Offer layered access for governments, enterprises, and devs.</li>
            <li>
              • Build a portfolio of products powered by the same core
              intelligence.
            </li>
            <li>
              • Grow cautiously into new areas—space, defense, hospitality,
              creative ecosystems.
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
