// components/auth/AuthLayout.tsx
import type { ReactNode } from "react";

type AuthLayoutProps = {
  title: string;
  eyebrow?: string;
  description?: string;
  children: ReactNode;
};

export function AuthLayout({
  title,
  eyebrow = "Account",
  description,
  children,
}: AuthLayoutProps) {
  return (
    <section className="section">
      <div className="container flex min-h-[70vh] items-center justify-center">
        <div className="w-full max-w-md">
          <div className="mb-6 space-y-2 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
              {eyebrow}
            </p>
            <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              {title}
            </h1>
            {description && (
              <p className="text-sm text-neutral-600">{description}</p>
            )}
          </div>

          <div className="card-base p-6">{children}</div>
        </div>
      </div>
    </section>
  );
}
