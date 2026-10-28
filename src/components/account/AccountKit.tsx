// src/components/account/AccountKit.tsx
//
// The building blocks of every account page, following DESIGN.md: a page
// title, sections with a plain heading, and rows of label, value and
// action divided by hairlines. No cards, no icons, no coloured badges.
import Link from "next/link";
import type { ReactNode } from "react";

export function PageTitle({ title, sub }: { title: ReactNode; sub?: ReactNode }) {
  return (
    <header>
      <h1 className="text-[clamp(32px,4vw,48px)] font-medium leading-[1.05] tracking-[-0.04em] text-neutral-950">{title}</h1>
      {sub && <p className="mt-4 max-w-[60ch] text-[16.5px] leading-[1.55] text-neutral-600">{sub}</p>}
    </header>
  );
}

export function Section({ title, description, children }: { title: string; description?: ReactNode; children: ReactNode }) {
  return (
    <section className="mt-[clamp(56px,6vw,80px)]">
      <h2 className="text-[clamp(20px,1.8vw,24px)] font-medium tracking-[-0.025em] text-neutral-950">{title}</h2>
      {description && <p className="mt-2.5 max-w-[62ch] text-[15.5px] leading-[1.6] text-neutral-500">{description}</p>}
      <div className="mt-7 border-t border-black/[0.09]">{children}</div>
    </section>
  );
}

/** One line of a settings list: what it is, what it is set to, what you can do. */
export function Row({
  label,
  value,
  note,
  action,
}: {
  label: ReactNode;
  value?: ReactNode;
  note?: ReactNode;
  action?: ReactNode;
}) {
  return (
    <div className="grid gap-1.5 border-b border-black/[0.09] py-5 sm:grid-cols-[minmax(0,210px)_minmax(0,1fr)_auto] sm:items-baseline sm:gap-8">
      <div className="text-[14.5px] text-neutral-500">{label}</div>
      <div className="min-w-0">
        {value !== undefined && <div className="break-words text-[16px] text-neutral-950">{value}</div>}
        {note && <div className="mt-1 text-[14px] leading-[1.5] text-neutral-500">{note}</div>}
      </div>
      {action && <div className="mt-2 sm:mt-0 sm:text-right">{action}</div>}
    </div>
  );
}

const textAction =
  "inline-block pb-0.5 text-[14.5px] text-neutral-700 shadow-[inset_0_-1px_0_rgba(11,11,18,.18)] transition-shadow duration-500 hover:shadow-[inset_0_-1px_0_rgba(11,11,18,1)] disabled:opacity-50";

/** The site's underlined text link, for actions inside rows. */
export function TextLink({ href, children }: { href: string; children: ReactNode }) {
  const external = /^(https?:|mailto:)/.test(href);
  return external ? (
    <a href={href} className={textAction} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      {children}
      {href.startsWith("http") && " ↗"}
    </a>
  ) : (
    <Link href={href} className={textAction}>
      {children}
    </Link>
  );
}

export function TextButton({
  onClick,
  children,
  disabled,
  type = "button",
}: {
  onClick?: () => void;
  children: ReactNode;
  disabled?: boolean;
  type?: "button" | "submit";
}) {
  return (
    <button type={type} onClick={onClick} disabled={disabled} className={textAction}>
      {children}
    </button>
  );
}

/** For anything that does not exist yet. */
export function Soon() {
  return <span className="text-[14.5px] text-neutral-400">Coming soon</span>;
}

export function Mono({ children }: { children: ReactNode }) {
  return <span className="font-mono text-[14.5px] tracking-[0.02em]">{children}</span>;
}

/** The facts row at the top of the overview (the site's SpecStrip pattern). */
export function Facts({ items }: { items: { label: string; value: ReactNode }[] }) {
  return (
    <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-7 border-y border-black/[0.09] py-8 md:grid-cols-4">
      {items.map((f) => (
        <div key={f.label} className="min-w-0">
          <dt className="text-[13px] text-neutral-400">{f.label}</dt>
          <dd className="mt-1.5 truncate text-[16px] font-medium tracking-[-0.01em] text-neutral-950">{f.value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** A quiet line of feedback after an action. */
export function Feedback({ children, tone = "neutral" }: { children: ReactNode; tone?: "neutral" | "error" }) {
  return (
    <p role="status" className={`mt-2 text-[14px] ${tone === "error" ? "text-[#d64545]" : "text-neutral-500"}`}>
      {children}
    </p>
  );
}
