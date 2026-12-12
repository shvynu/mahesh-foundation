import { absoluteUrl, contact, site } from "@/lib/site";
import founder from "@/content/founder.json";
import faq from "@/content/faq.json";

const sameAs = Object.values(contact.social).filter(Boolean);

/** schema.org NGO/Organization for the whole site. */
export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "NGO",
  "@id": absoluteUrl("/#organization"),
  name: site.name,
  alternateName: site.shortName,
  url: absoluteUrl("/"),
  logo: absoluteUrl("/icons/icon-512.png"),
  image: absoluteUrl("/og.jpg"),
  description: site.description,
  slogan: site.tagline,
  founder: { "@id": absoluteUrl("/founder#person") },
  address: { "@type": "PostalAddress", streetAddress: contact.address, addressLocality: "Dhamtari", addressRegion: "Chhattisgarh", addressCountry: "IN" },
  ...(contact.email ? { email: contact.email } : {}),
  ...(contact.phones.length ? { telephone: contact.phones, contactPoint: contact.phones.map((t) => ({ "@type": "ContactPoint", telephone: t, contactType: "customer service", areaServed: "IN", availableLanguage: ["en", "hi"] })) } : {}),
  ...(sameAs.length ? { sameAs } : {}),
};

export const founderSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": absoluteUrl("/founder#person"),
  name: founder.name,
  jobTitle: "Founder",
  image: absoluteUrl(founder.portrait),
  description: founder.summary,
  url: absoluteUrl("/founder"),
  worksFor: { "@id": absoluteUrl("/#organization") },
};

export const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.items.map((i) => ({ "@type": "Question", name: i.q, acceptedAnswer: { "@type": "Answer", text: i.a } })),
};

export function breadcrumbSchema(items: { name: string; href: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: absoluteUrl(it.href) })),
  };
}
