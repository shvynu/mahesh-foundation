import { PageHero } from "@/components/shared/page-hero";
import { buildMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = buildMetadata({ page: "privacy", path: "/privacy" });

export default function PrivacyPage() {
  return (
    <>
      <PageHero title="Privacy Policy" lead="How we handle the little information we collect." crumbs={[{ name: "Privacy Policy", href: "/privacy" }]} />
      <section className="section"><div className="container prose prose-lg max-w-3xl dark:prose-invert prose-headings:font-display">
        <p>{site.name} (“the Foundation”) respects your privacy. This policy explains what we collect through this website and why.</p>
        <h2>Information you give us</h2>
        <p>If you use the contact, volunteer or newsletter forms, we receive the details you enter (such as your name, phone number, email and message). We use them only to respond to you, coordinate volunteers and send updates you asked for.</p>
        <h2>Information collected automatically</h2>
        <p>The site may count visits in aggregate to show a visitor counter. We do not sell personal data and do not run advertising trackers.</p>
        <h2>Third-party services</h2>
        <p>The contact page embeds Google Maps and the media page may embed YouTube videos (loaded only after you click play). These services have their own privacy policies.</p>
        <h2>Your choices</h2>
        <p>You can ask us to correct or delete the information you submitted, or unsubscribe from updates, by contacting us through the Contact page.</p>
        <h2>Changes</h2>
        <p>We may update this policy; the latest version is always on this page.</p>
      </div></section>
    </>
  );
}
