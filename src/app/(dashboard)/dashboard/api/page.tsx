// app/(dashboard)/dashboard/api/page.tsx
import { PageTitle, Row, Section, Soon, TextLink } from "../../../../components/account/AccountKit";

export default function ApiPage() {
  return (
    <>
      <PageTitle
        title="API"
        sub="API access to SHV models is not open yet. When it opens, your keys, usage and limits will be on this page."
      />

      <Section title="Your API access">
        <Row label="API keys" value={<span className="text-neutral-400">None</span>} action={<Soon />} />
        <Row label="Usage" value={<span className="text-neutral-400">No requests</span>} action={<Soon />} />
        <Row label="Rate limits" value={<span className="text-neutral-400">Not set</span>} action={<Soon />} />
      </Section>

      <Section title="Available now" description="These need no key and no account.">
        <Row
          label="Eunoia-4b-mini"
          value="Open weights on Hugging Face"
          note="Apache 2.0. Fine-tuned from Qwen3-4B-Instruct-2507."
          action={<TextLink href="https://huggingface.co/shvgroups/Eunoia-4B-mini">Hugging Face</TextLink>}
        />
        <Row label="Source" value="SHV Groups on GitHub" action={<TextLink href="https://github.com/SHVGroups">GitHub</TextLink>} />
        <Row label="Guide" value="What you can build with today" action={<TextLink href="https://developers.shvgroups.com">Developer portal</TextLink>} />
      </Section>
    </>
  );
}
