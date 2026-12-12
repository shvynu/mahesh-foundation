import site from "@/config/site.json";
import seo from "@/config/seo.json";
import contact from "@/config/contact.json";
import navigation from "@/config/navigation.json";

export { site, seo, contact, navigation };

/** Canonical origin used for metadata, sitemap and schema.org. Set NEXT_PUBLIC_SITE_URL on Vercel. */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "") ||
  "http://localhost:3000"
).replace(/\/$/, "");

export const absoluteUrl = (path = "/") => `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`;
