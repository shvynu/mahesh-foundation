import { CtaBand } from "@/components/sections/cta-band";
import { CampaignCard } from "@/components/shared/campaign-card";
import { PageHero } from "@/components/shared/page-hero";
import { Reveal } from "@/components/shared/reveal";
import { getCampaigns } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({ page: "campaigns", path: "/campaigns" });

export default function CampaignsPage() {
  return (
    <>
      <PageHero eyebrow="Campaigns" title="What we did, where, and what it achieved." lead="Every campaign is documented with photos, dates and results." crumbs={[{ name: "Campaigns", href: "/campaigns" }]} />
      <section className="section"><div className="container"><ul className="space-y-8">{getCampaigns().map((c) => <Reveal as="li" key={c.slug}><CampaignCard c={c} /></Reveal>)}</ul></div></section>
      <CtaBand />
    </>
  );
}
