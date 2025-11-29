// app/page.tsx
import { Hero } from "../components/home/Hero";
import { ShvInOneLook } from "../components/home/ShvInOneLook";
import { FeaturedProducts } from "../components/home/FeaturedProducts";
import { ResearchSection } from "../components/home/ResearchSection";
import { DivisionsSection } from "../components/home/DivisionsSection";
import { UtopianHighlight } from "../components/home/UtopianHighlight";
import { EventsStrip } from "../components/home/EventsStrip";
import { BlogStrip } from "../components/home/BlogStrip";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ShvInOneLook />
      <FeaturedProducts />
      <ResearchSection />
      <DivisionsSection />
      <UtopianHighlight />
      <EventsStrip />
      <BlogStrip />
    </>
  );
}
