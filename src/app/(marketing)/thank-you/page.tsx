// src/app/(marketing)/thank-you/page.tsx
// Where the contact and support forms land after a successful send.
import Link from "next/link";
import { CX } from "../../../lib/shv";
import { pageMeta } from "../../../lib/seo";

export const metadata = {
  ...pageMeta({ title: "Message sent", description: "Your message reached SHV Groups.", path: "/thank-you" }),
  robots: { index: false, follow: true },
};

export default function ThankYouPage() {
  return (
    <section className="flex min-h-[78vh] items-center">
      <div className="mx-auto w-full max-w-[1320px] px-5 py-24 md:px-8 lg:px-[72px]">
        <p className="text-[14px] text-neutral-500">Message sent</p>
        <h1 className="mt-5 max-w-[16ch] text-[clamp(40px,6vw,84px)] font-medium leading-[1.02] tracking-[-0.042em]">
          Thank you. It reached us.
        </h1>
        <p className="mt-7 max-w-[56ch] text-[clamp(17px,1.6vw,21px)] leading-[1.55] text-neutral-600">
          A person will read it and reply to the email you gave. We aim to reply within a few working days.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/" className={CX.pill}>
            Back to the home page
          </Link>
          <Link href="/resources/blog" className={CX.pillGhost}>
            Read the notebook
          </Link>
        </div>
      </div>
    </section>
  );
}
