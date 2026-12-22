import { homeContent } from "../../content";
import { PageHead } from "../components/PageHead";
import { HeroSection } from "../components/home/HeroSection";
import { FeaturedServicePanelsAndHighlights } from "../components/home/FeaturedPanelsAndHighlights";
import { ServicesShowcaseSection } from "../components/home/ServicesShowcaseSection";
import {
  ReputationBandSection,
  SectorsShowcaseSection,
} from "../components/home/ReputationAndSectorsSection";
import { AboutSummarySection } from "../components/home/AboutSummarySection";
import {
  ClientMarqueeSection,
  HomeFaqSection,
  HomeProjectsSection,
  PhotoGallerySection,
  TeamSection,
} from "../components/home/OwnerDataSections";
import { ValuesAndWhySection } from "../components/home/ValuesAndWhySection";

export function HomePage() {
  return (
    <>
      <PageHead title={homeContent.seo.title} description={homeContent.seo.description} />
      {/* 1. Panoramic Hero with Discipline Hotspots & Slide Switcher */}
      <HeroSection />
      {/* 2. 4-Column Highlights & Action Strip */}
      <FeaturedServicePanelsAndHighlights />
      {/* 3. Contracting Catalog Slider with Specification Rows */}
      <ServicesShowcaseSection />
      {/* 4. Dark Reputation & Engineering Standards Split */}
      <ReputationBandSection />
      {/* 5. Who We Are & Interactive 5-Stage Delivery Workflow */}
      <AboutSummarySection />
      {/* 6. Built Across Every Sector (4 Sector Panels) */}
      <SectorsShowcaseSection />
      {/* 7. Owner-Controlled Sections (shown when populated) */}
      <HomeProjectsSection />
      <TeamSection />
      <ClientMarqueeSection />
      <PhotoGallerySection />
      {/* 8. Frequently Asked Questions */}
      <HomeFaqSection />
      {/* 9. Direct Inquiry Desk & Contact Form */}
      <ValuesAndWhySection />
    </>
  );
}
