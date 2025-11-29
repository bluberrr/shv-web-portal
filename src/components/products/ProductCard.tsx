// components/products/ProductCard.tsx
import Link from "next/link";
import { Badge } from "../../components/ui/Badge";

type ProductCardProps = {
  name: string;
  href: string;
  tagline: string;
  badge?: string;
};

export function ProductCard({ name, href, tagline, badge }: ProductCardProps) {
  return (
    <Link
      href={href}
      className="card-base flex flex-col justify-between p-5 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(15,23,42,0.08)] transition-transform"
    >
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <p className="text-sm font-semibold text-neutral-950">{name}</p>
          {badge && <Badge variant="outline">{badge}</Badge>}
        </div>
        <p className="text-sm text-neutral-700">{tagline}</p>
      </div>
      <span className="mt-4 text-xs font-medium text-neutral-900">
        Open product →
      </span>
    </Link>
  );
}
