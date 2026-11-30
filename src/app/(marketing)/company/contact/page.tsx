// src/app/(marketing)/company/contact/page.tsx
//
// Route people first, then give them one form. Each card links back here
// with ?topic=..., which preselects the topic in the form below.
import { PageHero, Band, SectionTitle, Prose } from "../../../../components/page/PageKit";
import { RouteCards, Details } from "../../../../components/company/CompanyKit";
import { ShvForm, type Topic } from "../../../../components/forms/ShvForm";
import { JsonLd } from "../../../../components/seo/JsonLd";
import { pageMeta, breadcrumbs } from "../../../../lib/seo";

export const metadata = pageMeta({
  title: "Contact",
  description:
    "Reach SHV Groups about research collaborations, partnerships and investment, press, careers or a safety concern. For help with a product, use the support page.",
  path: "/company/contact",
});

const TOPICS: Topic[] = [
  { value: "research", label: "Research collaboration", hint: "Tell us what you work on and where it meets ours. Links to papers or code help." },
  { value: "partnership", label: "Partnerships and investors", hint: "Tell us who you are, what you have in mind and the timeline you are working to." },
  { value: "press", label: "Press and speaking", hint: "Include your publication or event, your deadline and the questions you want answered." },
  { value: "careers", label: "Careers", hint: "We are not hiring right now. Send a link to your work and we will keep it for when a role opens." },
  { value: "safety", label: "Safety concern", hint: "Describe what happened, which system it involved and when. For security vulnerabilities, email contact@shvgroups.com with Security in the subject instead." },
  { value: "other", label: "Something else" },
];

export default function ContactPage() {
  return (
    <>
      <JsonLd data={breadcrumbs({ name: "Company", path: "/company" }, { name: "Contact", path: "/company/contact" })} />
      <PageHero
        kicker="Contact"
        title="Talk to SHV."
        lede="Every message is read by a person. Pick what it is about and it goes straight to whoever can answer it."
      />

      <Band>
        <SectionTitle>Where should this go?</SectionTitle>
        <RouteCards
          items={[
            { title: "Research collaboration", body: "Joint work, data, evaluation, or a question about one of our papers.", href: "/company/contact?topic=research#message", cta: "Write about research" },
            { title: "Partnerships and investors", body: "Working with SHV, deploying our systems, or backing the lab.", href: "/company/contact?topic=partnership#message", cta: "Start a conversation" },
            { title: "Press and speaking", body: "Interviews, comment, events and talks.", href: "/company/contact?topic=press#message", cta: "Contact the press desk" },
            { title: "Safety concern", body: "Something one of our systems did that it should not have, or a risk you think we have missed.", href: "/company/contact?topic=safety#message", cta: "Report a concern" },
            { title: "Help with a product", body: "Accounts, Arena, Eunoia-4b-mini or developer access. The support page is faster for these.", href: "/resources/support", cta: "Go to support" },
            { title: "Careers", body: "We are not hiring right now, but we keep every note for when we are.", href: "/company/careers", cta: "See careers" },
          ]}
        />
      </Band>

      <Band tone="mist" id="message">
        <div className="grid gap-14 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-20">
          <div className="rounded-[28px] bg-white p-[clamp(24px,4vw,48px)]">
            <h2 className="text-[clamp(24px,2.4vw,32px)] font-medium tracking-[-0.03em]">Send a message</h2>
            <p className="mt-3 max-w-[52ch] text-[16px] leading-[1.6] text-neutral-600">
              Be specific: who you are, what you are asking and anything that would help us answer in one reply.
            </p>
            <div className="mt-10">
              <ShvForm
                endpoint="https://formspree.io/f/mojknrao"
                topics={TOPICS}
                fields={[
                  { name: "name", label: "Name", required: true, half: true, placeholder: "Your full name" },
                  { name: "email", label: "Email", type: "email", required: true, half: true, placeholder: "you@example.com" },
                  { name: "organisation", label: "Organisation", half: true, placeholder: "University, company or publication" },
                  { name: "link", label: "Link", type: "url", half: true, placeholder: "Paper, project or profile" },
                ]}
                messagePlaceholder="What would you like to talk about?"
                submitLabel="Send message"
              />
            </div>
          </div>

          <div>
            <SectionTitle>Other ways to reach us.</SectionTitle>
            <Prose>
              <p>We aim to reply within a few working days.</p>
            </Prose>
            <div className="mt-10">
              <Details
                items={[
                  { label: "Email", value: <a href="mailto:contact@shvgroups.com" className="underline-offset-4 hover:underline">contact@shvgroups.com</a> },
                  { label: "Company", value: "SHV Groups Pvt. Ltd., New Delhi, India" },
                  {
                    label: "Legal notices",
                    value: "Through our counsel, Law Point, Chamber No. 234, 2nd Floor, D Block, Additional Building Complex, Supreme Court of India, New Delhi.",
                  },
                  { label: "Press materials", value: <a href="/resources/press" className="underline-offset-4 hover:underline">Press releases</a> },
                ]}
              />
            </div>
          </div>
        </div>
      </Band>
    </>
  );
}
