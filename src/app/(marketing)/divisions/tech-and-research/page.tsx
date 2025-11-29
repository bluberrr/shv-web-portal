// app/(marketing)/divisions/tech-and-research/page.tsx
import Link from "next/link";

export default function TechAndResearchDivisionPage() {
  return (
    <section className="section">
      <div className="container space-y-10">
        <header className="space-y-4 max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
            Division
          </p>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            SHV Tech &amp; Research
          </h1>
          <p className="text-sm text-neutral-700">
            The core lab of SHV. Tech &amp; Research is where AGI, emotional
            intelligence, and foundational architectures are designed, tested,
            and broken on purpose—until they are ready for the rest of the
            company.
          </p>
        </header>

        <div className="grid gap-8 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1.1fr)] md:items-start">
          <div className="space-y-6">
            <div className="card-base p-5 space-y-3">
              <h2 className="text-sm font-semibold tracking-tight text-neutral-950">
                Mission
              </h2>
              <p className="text-sm text-neutral-700">
                Build the core intelligence stack of SHV—AGI engines, emotional
                frameworks, world models, and safety layers that everything else
                stands on.
              </p>
            </div>

            <div className="card-base p-5 space-y-3">
              <h2 className="text-sm font-semibold tracking-tight text-neutral-950">
                Focus areas
              </h2>
              <ul className="space-y-2 text-sm text-neutral-700">
                <li>• Eunoia AGI and generational learning architectures.</li>
                <li>• Emotional intelligence stacks for agents like Velin.</li>
                <li>• World modeling via Eunoia Sigma and related work.</li>
                <li>• Safety, ethics, and controllability of advanced systems.</li>
              </ul>
            </div>

            <div className="card-base p-5 space-y-3">
              <h2 className="text-sm font-semibold tracking-tight text-neutral-950">
                Flagship projects
              </h2>
              <ul className="space-y-2 text-sm text-neutral-700">
                <li>• Eunoia – SHV&apos;s generational AGI engine.</li>
                <li>• Velin – emotional AI presence system.</li>
                <li>• MG-SGLoRA – core adaptation infrastructure.</li>
                <li>• Eunoia Sigma – world model inspired by neuroplasticity.</li>
              </ul>
              <Link
                href="/products"
                className="inline-flex text-xs font-medium text-neutral-900 underline-offset-4 hover:underline"
              >
                Explore SHV products →
              </Link>
            </div>
          </div>

          <div className="space-y-6">
            <div className="card-base p-5 space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
                Research ties
              </h3>
              <p className="text-sm text-neutral-700">
                Tech &amp; Research is tightly connected to the SHV research
                program in AGI, computational neuroscience, and emotional
                systems. Most public research from SHV originates here.
              </p>
              <Link
                href="/research"
                className="inline-flex text-xs font-medium text-neutral-900 underline-offset-4 hover:underline"
              >
                Visit research hub →
              </Link>
            </div>

            <div className="card-base p-5 space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
                Collaborations
              </h3>
              <p className="text-sm text-neutral-700">
                SHV collaborates with selected labs, universities, and partners
                on long-term fundamental questions around intelligence and
                safety.
              </p>
              <Link
                href="/company/contact"
                className="inline-flex text-xs font-medium text-neutral-900 underline-offset-4 hover:underline"
              >
                Propose a collaboration →
              </Link>
            </div>

            <div className="card-base p-5 space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
                Join the division
              </h3>
              <p className="text-sm text-neutral-700">
                Tech &amp; Research hires people who can think in systems,
                tolerate ambiguity, and ship ideas that feel impossible at
                first.
              </p>
              <Link
                href="/company/careers"
                className="inline-flex text-xs font-medium text-neutral-900 underline-offset-4 hover:underline"
              >
                See roles at SHV →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
