// app/(marketing)/thank-you/page.tsx
import Link from "next/link";

export default function ThankYouPage() {
  return (
    <section className="section min-h-[70vh] flex items-center justify-center">
      <div className="container max-w-lg text-center space-y-8">
        
        {/* Animated Success Icon */}
        <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-black-50 border border-grey-100">
          <svg 
            className="h-10 w-10 text-grey-600 animate-[pulse_2s_ease-in-out_infinite]" 
            fill="none" 
            viewBox="0 0 24 24" 
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>

        <div className="space-y-4">
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl text-neutral-950">
            Message received.
          </h1>
          <p className="text-base text-neutral-600">
            Your transmission has been securely logged and routed to the correct division. the team will be in touch shortly.
          </p>
        </div>

        <div className="pt-4">
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-full bg-neutral-950 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-neutral-800 shadow-md"
          >
            Return to operations
          </Link>
        </div>

      </div>
    </section>
  );
}