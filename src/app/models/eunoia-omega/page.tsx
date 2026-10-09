// src/app/models/eunoia-omega/page.tsx
//
// Omega has its own page, separate from the shared model template. A static
// folder beats the [slug] route, so this is what /models/eunoia-omega shows.
import type { Metadata } from "next";
import { OmegaPage } from "../../../components/omega/OmegaPage";

export const metadata: Metadata = {
  title: "Eunoia Omega · SHV Groups",
  description:
    "Eunoia Omega is a compact reasoning model from Eunoia Labs, built to solve problems it has never encountered before. Fewer than 500 million parameters, evaluated on ARC-AGI.",
  openGraph: {
    title: "Eunoia Omega",
    description: "A compact reasoning model for problems it has never seen before.",
  },
};

export default function Page() {
  return <OmegaPage />;
}