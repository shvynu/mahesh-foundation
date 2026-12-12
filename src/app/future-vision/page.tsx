import { CtaBand } from "@/components/sections/cta-band";
import { FutureRoadmap } from "@/components/sections/future-roadmap";
import { PageHero } from "@/components/shared/page-hero";
import vision from "@/content/future-vision.json";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({ page: "futureVision", path: "/future-vision" });

export default function FutureVisionPage() {
  return (
    <>
      <PageHero eyebrow="Future vision" title="The roadmap ahead." lead={vision.intro} crumbs={[{ name: "Future Vision", href: "/future-vision" }]} />
      <section className="section"><div className="container max-w-5xl"><FutureRoadmap /></div></section>
      <CtaBand />
    </>
  );
}
