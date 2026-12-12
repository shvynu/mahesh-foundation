import Link from "next/link";
import { AboutPreview } from "@/components/sections/about-preview";
import { CtaBand } from "@/components/sections/cta-band";
import { FounderSpotlight } from "@/components/sections/founder-spotlight";
import { FutureRoadmap } from "@/components/sections/future-roadmap";
import { GalleryStrip } from "@/components/sections/gallery-strip";
import { Hero } from "@/components/sections/hero";
import { InitiativesGrid } from "@/components/sections/initiatives-grid";
import { PressStrip } from "@/components/sections/press-strip";
import { QuoteCountdown } from "@/components/sections/quote-countdown";
import { CampaignCard } from "@/components/shared/campaign-card";
import { JsonLd } from "@/components/shared/json-ld";
import { SectionHeading } from "@/components/shared/section-heading";
import { getCampaigns, getInitiatives } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import { faqSchema } from "@/lib/schema";

export const metadata = buildMetadata({ page: "home", path: "/" });

export default function HomePage() {
  const initiatives = getInitiatives();
  const featured = getCampaigns()[0];
  return (
    <>
      <Hero />
      <AboutPreview />
      <FounderSpotlight />
      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="Initiatives" title="Compassion, in action." lead="Eight ways we serve - from weddings and warm blankets to the institutions of care we are yet to build." />
          <InitiativesGrid items={initiatives} />
        </div>
      </section>
      {featured && (
        <section className="section bg-muted/60">
          <div className="container">
            <SectionHeading eyebrow="Featured campaign" title="A week that changed eleven families’ lives." />
            <CampaignCard c={featured} />
            <p className="mt-6 text-sm"><Link href="/campaigns" className="text-gold underline-offset-4 hover:underline">See all campaigns →</Link></p>
          </div>
        </section>
      )}
      <GalleryStrip />
      <PressStrip />
      <QuoteCountdown />
      <section className="section bg-muted/60">
        <div className="container">
          <SectionHeading eyebrow="Future vision" title="What we are building next." lead="Homes for children and elders, shelter for cows, and a stronger community." />
          <FutureRoadmap limit={3} />
          <p className="mt-8 text-sm"><Link href="/future-vision" className="text-gold underline-offset-4 hover:underline">See the full roadmap →</Link></p>
        </div>
      </section>
      <CtaBand />
      <JsonLd data={faqSchema} />
    </>
  );
}
