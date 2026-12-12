import { PageHero } from "@/components/shared/page-hero";
import { buildMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = buildMetadata({ page: "terms", path: "/terms" });

export default function TermsPage() {
  return (
    <>
      <PageHero title="Terms of Use" lead="Please read before using this website." crumbs={[{ name: "Terms of Use", href: "/terms" }]} />
      <section className="section"><div className="container prose prose-lg max-w-3xl dark:prose-invert prose-headings:font-display">
        <p>By using this website you agree to these terms. The website is operated by {site.name}.</p>
        <h2>Content</h2>
        <p>Text, photographs and videos on this site belong to the Foundation or are used with credit to their owners (for example newspaper clippings credited to their publishers). Please do not reuse them commercially without permission.</p>
        <h2>Accuracy</h2>
        <p>We work to keep information correct and up to date, but programmes, dates and plans may change.</p>
        <h2>Donations</h2>
        <p>Online donations are not yet enabled on this website. Any donation request will be communicated only through the Foundation’s official channels listed on the Contact page.</p>
        <h2>Contact</h2>
        <p>Questions about these terms can be sent through the Contact page.</p>
      </div></section>
    </>
  );
}
