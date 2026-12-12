import { CtaBand } from "@/components/sections/cta-band";
import { InitiativesGrid } from "@/components/sections/initiatives-grid";
import { PageHero } from "@/components/shared/page-hero";
import { getInitiatives } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({ page: "initiatives", path: "/initiatives" });

export default function InitiativesPage() {
  return (
    <>
      <PageHero eyebrow="Initiatives" title="Eight ways we serve." lead="Each initiative has its own story, gallery and impact. Some are running today; others are being prepared." crumbs={[{ name: "Initiatives", href: "/initiatives" }]} />
      <section className="section"><div className="container"><InitiativesGrid items={getInitiatives()} /></div></section>
      <CtaBand />
    </>
  );
}
