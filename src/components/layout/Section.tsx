// components/layout/Section.tsx
import type { ReactNode } from "react";

type SectionProps = {
  children: ReactNode;
  className?: string;
  id?: string;
};

export function Section({ children, className, id }: SectionProps) {
  return (
    <section
      id={id}
      className={[
        "section", // defined in globals.css
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div className="container">{children}</div>
    </section>
  );
}
