// components/ui/Badge.tsx
import type { ReactNode } from "react";

type BadgeVariant = "outline" | "solid";

type BadgeProps = {
  children: ReactNode;
  variant?: BadgeVariant;
  className?: string;
};

export function Badge({
  children,
  variant = "outline",
  className,
}: BadgeProps) {
  const base =
    "inline-flex items-center rounded-full px-2.5 py-1 text-[0.65rem] font-medium uppercase tracking-[0.16em]";
  const styles =
    variant === "outline"
      ? "border border-neutral-200 text-neutral-600"
      : "bg-neutral-900 text-white";

  return (
    <span className={[base, styles, className].filter(Boolean).join(" ")}>
      {children}
    </span>
  );
}
