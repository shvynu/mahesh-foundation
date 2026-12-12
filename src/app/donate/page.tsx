import { Heart } from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { ButtonLink } from "@/components/ui/button";
import { buildMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = buildMetadata({ title: "Donate", description: "Support the work of Mahesh Foundation Chhattisgarh.", path: "/donate", noindex: true });

/** Placeholder. Set donation.enabled and donation.url in config/site.json to send visitors to a real payment page. */
export default function DonatePage() {
  const live = site.donation.enabled && site.donation.url;
  return (
    <>
      <PageHero eyebrow="Donate" title="Your generosity becomes a wedding, a blanket, a home." crumbs={[{ name: "Donate", href: "/donate" }]} />
      <section className="section"><div className="container max-w-2xl text-center">
        <Heart className="mx-auto h-10 w-10 text-gold" aria-hidden />
        {live ? (
          <><p className="lead mt-6">Thank you for supporting our work.</p><ButtonLink href={site.donation.url} variant="gold" size="lg" className="mt-8">Continue to donate</ButtonLink></>
        ) : (
          <><p className="lead mt-6">Online donations will open soon. To contribute or sponsor a programme in the meantime, please contact the Foundation directly.</p><ButtonLink href="/contact" variant="gold" size="lg" className="mt-8">Contact the Foundation</ButtonLink></>
        )}
      </div></section>
    </>
  );
}
