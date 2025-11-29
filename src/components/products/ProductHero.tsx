// components/products/ProductHero.tsx
import type { ReactNode } from "react";
import { Badge } from "../../components/ui/Badge";

type ProductHeroProps = {
  name: string;
  label: string; // e.g. "AGI Engine"
  description: string;
  meta?: ReactNode;
};

export function ProductHero({ name, label, description, meta }: ProductHeroProps) {
  return (
    <section className="section">
      <div className="container space-y-6">
        <div className="space-y-3 max-w-2xl">
          <Badge variant="outline">{label}</Badge>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            {name}
          </h1>
          <p className="text-sm text-neutral-700">{description}</p>
        </div>
        {meta && <div className="grid gap-4 md:grid-cols-3">{meta}</div>}
      </div>
    </section>
  );
}
