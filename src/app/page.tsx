// src/app/page.tsx
import { Hero } from "../components/home/Hero";
import { ModelsRail } from "../components/home/ModelsRail";
import { FrontiersCinema } from "../components/home/FrontiersCinema";
import { ResearchSection } from "../components/home/ResearchSection";
import { PlatformsSection } from "../components/home/PlatformsSection";
import { NotebookSection } from "../components/home/NotebookSection";
import { ResponsibleAgi } from "../components/home/ResponsibleAgi";
import { ClosingBand } from "../components/home/ClosingBand";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ModelsRail />
      <FrontiersCinema />
      <ResearchSection />
      <PlatformsSection />
      <NotebookSection />
      {/* ClosingBand renders at the foot of the curtain's scroll spacer,
          so the black panel lifts away to reveal it. */}
      <ResponsibleAgi>
        <ClosingBand />
      </ResponsibleAgi>
    </>
  );
}