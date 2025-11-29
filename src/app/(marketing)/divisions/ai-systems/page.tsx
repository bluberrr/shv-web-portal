// app/(marketing)/divisions/ai-systems/page.tsx
import Link from "next/link";

export default function AiSystemsDivisionPage() {
  return (
    <section className="section">
      <div className="container space-y-10">
        <header className="space-y-4 max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
            Division
          </p>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            SHV AI Systems
          </h1>
          <p className="text-sm text-neutral-700">
            AI Systems turns SHV&apos;s core intelligence into products, APIs,
            and platforms. It is where Eunoia, Velin, and other models meet
            real users, enterprises, and infrastructure.
          </p>
        </header>

        <div className="grid gap-8 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1.1fr)] md:items-start">
          <div className="space-y-6">
            <div className="card-base p-5 space-y-3">
              <h2 className="text-sm font-semibold tracking-tight text-neutral-950">
                Mission
              </h2>
              <p className="text-sm text-neutral-700">
                Turn SHV&apos;s core research and intelligence into stable,
                scalable, and accessible systems for developers, enterprises,
                and future platforms.
              </p>
            </div>

            <div className="card-base p-5 space-y-3">
              <h2 className="text-sm font-semibold tracking-tight text-neutral-950">
                What this division builds
              </h2>
              <ul className="space-y-2 text-sm text-neutral-700">
                <li>• Public and private APIs for SHV models.</li>
                <li>• Developer tools, SDKs, and consoles.</li>
                <li>• Internal orchestration systems for SHV products.</li>
                <li>• Enterprise integrations and custom deployments.</li>
              </ul>
            </div>

            <div className="card-base p-5 space-y-3">
              <h2 className="text-sm font-semibold tracking-tight text-neutral-950">
                Products owned
              </h2>
              <ul className="space-y-2 text-sm text-neutral-700">
                <li>• Eunoia and Velin API layers.</li>
                <li>• MG-SGLoRA deployment stack.</li>
                <li>• Eunoia-based tools for SHV internal use.</li>
              </ul>
              <Link
                href="/developers"
                className="inline-flex text-xs font-medium text-neutral-900 underline-offset-4 hover:underline"
              >
                Visit SHV for developers →
              </Link>
            </div>
          </div>

          <div className="space-y-6">
            <div className="card-base p-5 space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
                Reliability & safety
              </h3>
              <p className="text-sm text-neutral-700">
                AI Systems works closely with Tech &amp; Research and SHV&apos;s
                ethics team to ensure deployments respect safety, privacy, and
                alignment requirements.
              </p>
            </div>

            <div className="card-base p-5 space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
                For enterprises
              </h3>
              <p className="text-sm text-neutral-700">
                SHV offers customized integrations for defense, research
                institutions, and enterprises that require on-premise or
                tightly controlled deployments.
              </p>
              <Link
                href="/company/contact"
                className="inline-flex text-xs font-medium text-neutral-900 underline-offset-4 hover:underline"
              >
                Talk to SHV about deployment →
              </Link>
            </div>

            <div className="card-base p-5 space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
                Join AI Systems
              </h3>
              <p className="text-sm text-neutral-700">
                The division hires engineers who can work across infra, product,
                and research to make intelligence useable at scale.
              </p>
              <Link
                href="/company/careers"
                className="inline-flex text-xs font-medium text-neutral-900 underline-offset-4 hover:underline"
              >
                See open roles →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
