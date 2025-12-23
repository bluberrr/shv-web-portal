// app/(marketing)/products/page.tsx
import Link from "next/link";

const products = [
  {
    name: "Eunoia AGI",
    slug: "eunoia",
    category: "AGI",
    description:
      "A generational learning intelligence engine designed for world-scale reasoning.",
  },
  {
    name: "Velin",
    slug: "velin",
    category: "Emotional AI",
    description:
      "An emotional AI presence that understands tone, memory, and attachment.",
  },
  {
    name: "MG-SGLoRA",
    slug: "mg-sglora",
    category: "Model Infrastructure",
    description:
      "Meta-genetic sparse generalized LoRA—core infrastructure powering SHV models.",
  },
  {
    name: "Eunoia Sigma",
    slug: "eunoia-sigma",
    category: "World Model",
    description:
      "A neuroplasticity-inspired world-model AI for dynamic understanding.",
  },
  {
    name: "Eunoia-4b-mini",
    slug: "Eunoia-4b-mini",
    category: "LLM",
    description:
      "An open-source 4-billion parameter model for research and development.",
  },

];

export default function ProductsPage() {
  return (
    <section className="section">
      <div className="container space-y-8">
        <div className="max-w-2xl space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
            Products
          </p>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Intelligence systems by SHV.
          </h1>
          <p className="text-sm text-neutral-700">
            Each product is built on top of research in AGI, emotional
            intelligence, and neuroscience—designed for real deployment, not
            demos.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <Link
              key={product.slug}
              href={`/products/${product.slug}`}
              className="card-base flex flex-col justify-between p-5 transition-transform hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(15,23,42,0.08)]"
            >
              <div className="space-y-3">
                <span className="rounded-full border border-neutral-200 px-2.5 py-1 text-[0.65rem] font-medium uppercase tracking-[0.16em] text-neutral-600">
                  {product.category}
                </span>
                <h2 className="text-sm font-semibold tracking-tight text-neutral-950">
                  {product.name}
                </h2>
                <p className="text-sm text-neutral-700">
                  {product.description}
                </p>
              </div>
              <span className="mt-4 text-xs font-medium text-neutral-900">
                Open product →
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
