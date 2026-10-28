// app/(dashboard)/dashboard/page.tsx
//
// Account overview: who you are, what this account can use today, the
// latest from the lab, and where to get help.
import { StatusChip } from "../../../components/page/PageKit";
import { Row, Section, TextLink } from "../../../components/account/AccountKit";
import { OverviewHeader } from "../../../components/account/AccountClient";
import { ACCESS, CONTACT } from "../../../content/account";
import { homeFeed } from "../../../content/feed";

function latest(n: number) {
  const { featured, rest } = homeFeed();
  return [featured, ...rest]
    .filter((x): x is NonNullable<typeof x> => !!x && !!x.date && !x.isEvent)
    .sort((a, b) => Date.parse(b.date!) - Date.parse(a.date!))
    .slice(0, n);
}

const day = (iso: string) =>
  new Date(iso + "T00:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

export default function AccountOverview() {
  return (
    <>
      <OverviewHeader />

      <Section
        title="What you can use"
        description="Everything SHV Groups makes, and whether this account can use it yet. Open things are free."
      >
        {ACCESS.map((a) => (
          <Row
            key={a.name}
            label={a.status === "Coming soon" ? <span className="text-neutral-400">Coming soon</span> : <StatusChip status={a.status} />}
            value={a.name}
            note={a.note}
            action={a.action ? <TextLink href={a.action.href}>{a.action.label}</TextLink> : undefined}
          />
        ))}
      </Section>

      <Section title="From the lab">
        {latest(4).map((x) => (
          <Row key={x.key} label={day(x.date!)} value={x.title} note={x.tag} action={<TextLink href={x.href}>Read</TextLink>} />
        ))}
      </Section>

      <Section title="Help">
        <Row label="Questions" value={CONTACT.general} action={<TextLink href={`mailto:${CONTACT.general}`}>Email us</TextLink>} />
        <Row
          label="Security"
          value="Found a vulnerability or think your account was misused?"
          action={<TextLink href={`mailto:${CONTACT.security}?subject=Security%20report`}>Report it</TextLink>}
        />
        <Row label="Policies" value="Terms of Use and Privacy Policy" action={<TextLink href="/legal/terms">Read</TextLink>} />
      </Section>
    </>
  );
}
