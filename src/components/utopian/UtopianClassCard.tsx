// components/utopian/UtopianClassCard.tsx
import Link from "next/link";
import { Badge } from "../../components/ui/Badge";

type UtopianClassCardProps = {
  title: string;
  level: string;
  href: string;
  tagline: string;
};

export function UtopianClassCard({
  title,
  level,
  href,
  tagline,
}: UtopianClassCardProps) {
  return (
    <Link
      href={href}
      className="card-base p-4 space-y-2 hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(15,23,42,0.06)] transition-transform"
    >
      <div className="flex items-center justify-between gap-2">
        <p className="text-sm font-semibold text-neutral-950">{title}</p>
        <Badge variant="outline">{level}</Badge>
      </div>
      <p className="text-xs text-neutral-600">{tagline}</p>
      <span className="text-[0.7rem] font-medium text-neutral-900">
        View details →
      </span>
    </Link>
  );
}
