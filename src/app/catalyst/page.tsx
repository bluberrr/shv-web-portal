// src/app/catalyst/page.tsx
import { CatalystPage } from "../../components/catalyst/CatalystPage";
import { pageMeta, breadcrumbs, SITE } from "../../lib/seo";
import { JsonLd } from "../../components/seo/JsonLd";

export const metadata = pageMeta({
  title: "Catalyst 2027",
  description:
    "SHV Catalyst 2027 is a two-week online research hackathon, 6 to 21 February 2027. Teams study how AI systems can extend what people are able to do, and submit code, a rerunnable evaluation and a short technical report.",
  path: "/catalyst",
  image: "catalyst",
});

const event = {
  "@context": "https://schema.org",
  "@type": "Event",
  name: "SHV Catalyst 2027",
  description:
    "A two-week online AI research hackathon in which teams study how AI systems can extend what people are able to do, and submit their findings as research.",
  startDate: "2027-02-06T00:00:00+05:30",
  endDate: "2027-02-21T23:59:00+05:30",
  eventAttendanceMode: "https://schema.org/OnlineEventAttendanceMode",
  eventStatus: "https://schema.org/EventScheduled",
  location: { "@type": "VirtualLocation", url: `${SITE.url}/catalyst` },
  isAccessibleForFree: true,
  image: [`${SITE.url}/og/catalyst`],
  organizer: { "@type": "Organization", name: "SHV Groups", url: SITE.url },
};

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbs({ name: "Catalyst 2027", path: "/catalyst" })} />
      <JsonLd data={event} />
      <CatalystPage />
    </>
  );
}
