// components/research/ResearchCard.tsx
import Link from "next/link";
import { Badge } from "../../components/ui/Badge";

type ResearchCardProps = {
  title: string;
  href: string;
  tag?: string;
};

export function ResearchCard({ title, href, tag }: ResearchCardProps) {
  return (
    <Link
      href={href}
      className="card-base flex flex-col justify-between p-4 hover:-translate-y-1 hover:shadow-[0_16px_36px_rgba(15,23,42,0.06)] transition-transform"
    >
      <div className="space-y-2">
        {tag && <Badge variant="outline">{tag}</Badge>}
        <p className="text-sm font-semibold text-neutral-950">{title}</p>
      </div>
      <span className="mt-4 text-xs font-medium text-neutral-900">
        Read →
      </span>
    </Link>
  );
}
