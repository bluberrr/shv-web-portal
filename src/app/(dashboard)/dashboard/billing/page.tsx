// app/(dashboard)/dashboard/billing/page.tsx
import { PageTitle, Row, Section, Soon, TextLink } from "../../../../components/account/AccountKit";
import { CONTACT } from "../../../../content/account";

export default function BillingPage() {
  return (
    <>
      <PageTitle title="Billing" sub="Everything available today is free. Nothing is charged and no payment details are stored." />

      <Section title="Plan">
        <Row label="Current plan" value="Free" />
        <Row label="Paid plans" value={<span className="text-neutral-400">None offered yet</span>} action={<Soon />} />
      </Section>

      <Section title="Payments">
        <Row label="Payment method" value={<span className="text-neutral-400">None on file</span>} action={<Soon />} />
        <Row label="Invoices" value={<span className="text-neutral-400">None</span>} action={<Soon />} />
        <Row
          label="Billing questions"
          value={CONTACT.general}
          action={<TextLink href={`mailto:${CONTACT.general}?subject=Billing`}>Email us</TextLink>}
        />
      </Section>
    </>
  );
}
