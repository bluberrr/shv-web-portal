// app/(marketing)/resources/faq/page.tsx

const faqs = [
  {
    question: "What is SHV Groups?",
    answer:
      "SHV Groups is a multi-division intelligence company building AGI, emotional AI, neuroscience-inspired systems, and platforms like Utopian Space.",
  },
  {
    question: "How can I get access to SHV’s models?",
    answer:
      "Developer and enterprise access will roll out in phases through the SHV developer platform. You can follow the developers page for updates.",
  },
  {
    question: "Is SHV working with governments or defense?",
    answer:
      "Yes, under strict safety, ethics, and access controls. Work in these areas follows SHV's AI Safety Framework and relevant regulations.",
  },
  {
    question: "How do I collaborate or partner with SHV?",
    answer:
      "Use the contact page and share specific context about your work, why it fits SHV, and what a realistic collaboration looks like.",
  },
];

export default function FAQPage() {
  return (
    <section className="section">
      <div className="container space-y-8">
        <header className="max-w-2xl space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
            Resources · FAQ
          </p>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Frequently asked questions.
          </h1>
          <p className="text-sm text-neutral-700">
            A quick starting point before you contact SHV or dive deeper into
            products and research.
          </p>
        </header>

        <div className="space-y-3">
          {faqs.map((faq) => (
            <details
              key={faq.question}
              className="card-base group p-4 open:border-neutral-900"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
                <span className="text-sm font-medium text-neutral-950">
                  {faq.question}
                </span>
                <span className="text-xs text-neutral-500 group-open:hidden">
                  +
                </span>
                <span className="hidden text-xs text-neutral-500 group-open:inline">
                  –
                </span>
              </summary>
              <p className="mt-3 text-sm text-neutral-700">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
