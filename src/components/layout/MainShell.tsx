// components/layout/MainShell.tsx
import type { ReactNode } from "react";

type MainShellProps = {
  children: ReactNode;
  className?: string;
};

export function MainShell({ children, className }: MainShellProps) {
  return (
    <main
      className={[
        "flex-1",
        "bg-white",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </main>
  );
}
