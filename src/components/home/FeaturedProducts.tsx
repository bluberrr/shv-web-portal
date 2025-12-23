// components/home/FeaturedProducts.tsx
import Link from "next/link";
import { ProductCard } from "../../components/products/ProductCard";

const featuredProducts = [
  {
    name: "Eunoia AGI",
    href: "/products/eunoia",
    tagline: "Generational AGI engine built for long-horizon thinking.",
    badge: "AGI",
  },
  {
    name: "Velin",
    href: "/products/velin",
    tagline: "Emotional AI presence system for real human attachment.",
    badge: "Emotional AI",
  },
  {
    name: "MG-SGLoRA",
    href: "/products/mg-sglora",
    tagline: "Meta-genetic sparse adaptation for serious model control.",
    badge: "Infra",
  },
  {
    name: "Eunoia Sigma",
    href: "/products/eunoia-sigma",
    tagline: "World model inspired by neuroplasticity and real brains.",
    badge: "World model",
  },
  {
    name: "Eunoia-4b-mini",
    href: "/products/Eunoia-4b-mini",
    tagline: "Open-source 4-billion parameter model for research and development.",
    badge: "infra",
  },

];

export function FeaturedProducts() {
  return (
    <section className="section">
      <div className="container space-y-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
              Products
            </p>
            <h2 className="text-lg font-semibold tracking-tight sm:text-xl">
              The SHV intelligence stack.
            </h2>
          </div>
          <Link
            href="/products"
            className="text-xs font-medium text-neutral-900 underline-offset-4 hover:underline"
          >
            View all products →
          </Link>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {featuredProducts.map((p) => (
            <ProductCard key={p.href} {...p} />
          ))}
        </div>
      </div>
    </section>
  );
}
