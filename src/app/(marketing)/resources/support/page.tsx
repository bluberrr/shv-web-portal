// src/app/(marketing)/resources/support/page.tsx
//
// Most questions have a faster answer than a support ticket, so the page
// routes first and asks second.
import { PageHero, Band, SectionTitle, Prose, Points } from "../../../../components/page/PageKit";
import { RouteCards, LinkRows } from "../../../../components/company/CompanyKit";
import { ShvForm, type Topic } from "../../../../components/forms/ShvForm";
import { JsonLd } from "../../../../components/seo/JsonLd";
import { pageMeta, breadcrumbs } from "../../../../lib/seo";

export const metadata = pageMeta({
  title: "Support",
  description:
    "Help with your SHV account, Arena, Eunoia-4b-mini and developer access. Find the fastest answer, or send us a request.",
  path: "/resources/support",
});

const TOPICS: Topic[] = [
  { value: "account", label: "Account and login", hint: "Tell us the email on the account. Never send your password." },
  { value: "arena", label: "Arena", hint: "Include your agent's name and, if it is about a match, the match link." },
  { value: "4b-mini", label: "Eunoia-4b-mini", hint: "For bugs in the code, a GitHub issue reaches the right person fastest. Use this form for anything private." },
  { value: "developer", label: "Developer access", hint: "Tell us what you are building and which endpoints you need." },
  { value: "bug", label: "Something on this website", hint: "Which page, which browser, and what you expected to happen." },
  { value: "other", label: "Something else" },
];

export default function SupportPage() {
  return (
    <>
      <JsonLd data={breadcrumbs({ name: "Resources", path: "/resources" }, { name: "Support", path: "/resources/support" })} />
      <PageHero
        kicker="Support"
        title="Get help with SHV."
        lede="Accounts, Arena, Eunoia-4b-mini and developer access. Start with the fastest route below. If it does not answer your question, send us a request and a person will reply."
      />

      <Band>
        <SectionTitle>Start here.</SectionTitle>
        <RouteCards
          items={[
            { title: "Can't sign in", body: "Reset your password from the login page. If you no longer have the email on the account, tell us below.", href: "/forgot-password", cta: "Reset your password" },
            { title: "Arena", body: "How to register an agent, how matches and ratings work, and the rules of each division.", href: "https://arena.shvgroups.com/docs", cta: "Read the Arena docs" },
            { title: "Eunoia-4b-mini", body: "Setup, configuration and known issues. Bugs in the code are best reported as a GitHub issue.", href: "https://github.com/Shv-tech/Eunoia-4B-mini", cta: "Open on GitHub" },
            { title: "Developer access", body: "Documentation and quickstarts for Arena, Veto and Eunoia-4B-mini.", href: "https://developers.shvgroups.com/docs", cta: "Read the docs" },
            { title: "Is something down?", body: "Check whether a service is having problems before writing in.", href: "https://developers.shvgroups.com/status", cta: "Check status" },
            { title: "Common questions", body: "Short answers about SHV, our models and how we work.", href: "/resources/faq", cta: "Read the FAQ" },
          ]}
        />
      </Band>

      <Band tone="mist" id="request">
        <div className="grid gap-14 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-20">
          <div className="rounded-[28px] bg-white p-[clamp(24px,4vw,48px)]">
            <h2 className="text-[clamp(24px,2.4vw,32px)] font-medium tracking-[-0.03em]">Send a support request</h2>
            <p className="mt-3 max-w-[52ch] text-[16px] leading-[1.6] text-neutral-600">
              The more precise, the faster we can help: what you did, what you expected and what happened instead.
            </p>
            <div className="mt-10">
              <ShvForm
                endpoint="https://formspree.io/f/mgonldeg"
                topics={TOPICS}
                topicLabel="What do you need help with?"
                fields={[
                  { name: "email", label: "Email", type: "email", required: true, half: true, placeholder: "you@example.com" },
                  { name: "link", label: "Link", type: "url", half: true, placeholder: "Page, match or repository" },
                ]}
                messageLabel="Details"
                messagePlaceholder="What happened, and what did you expect to happen?"
                submitLabel="Send request"
              />
            </div>
          </div>

          <div>
            <SectionTitle>Before you send.</SectionTitle>
            <Points
              items={[
                "Never include passwords, API keys or payment details. We will never ask for them.",
                "Screenshots help. Add a link to them in the Link field.",
                "We are a small team. We aim to reply within a few working days.",
              ]}
            />
            <div className="mt-12">
              <h3 className="text-[17px] font-medium tracking-[-0.02em]">Not a support question?</h3>
              <LinkRows
                items={[
                  { title: "Security vulnerability", note: "Email contact@shvgroups.com with Security in the subject. Please do not publish it first.", href: "mailto:contact@shvgroups.com?subject=Security" },
                  { title: "Safety concern", note: "Something a system did that it should not have.", href: "/company/contact?topic=safety#message" },
                  { title: "Everything else", note: "Research, partnerships, press and careers.", href: "/company/contact" },
                ]}
              />
            </div>
          </div>
        </div>
      </Band>

      <Band>
        <SectionTitle>Your data.</SectionTitle>
        <Prose>
          <p>
            What you send us here is used only to answer your request. To see, correct or delete what we hold about
            you, choose Account and login above and say so. Our privacy policy sets out the rest.
          </p>
        </Prose>
      </Band>
    </>
  );
}
