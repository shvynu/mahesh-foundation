import type { Metadata } from "next";
import { absoluteUrl, seo, site } from "@/lib/site";

type PageKey = keyof typeof seo.pages;

interface MetaInput {
  /** Key into config/seo.json, or explicit title/description */
  page?: PageKey;
  title?: string;
  description?: string;
  path: string;
  image?: string;
  noindex?: boolean;
  type?: "website" | "article";
}

/** One place that builds title, canonical, OpenGraph and Twitter metadata. */
export function buildMetadata({ page, title, description, path, image, noindex, type = "website" }: MetaInput): Metadata {
  const preset = page ? seo.pages[page] : undefined;
  const t = title ?? preset?.title ?? site.name;
  const d = description ?? preset?.description ?? site.description;
  const img = absoluteUrl(image ?? seo.defaultOgImage);
  const fullTitle = t.includes(site.name) ? t : seo.titleTemplate.replace("%s", t);
  return {
    title: { absolute: fullTitle },
    description: d,
    alternates: { canonical: absoluteUrl(path) },
    robots: noindex ? { index: false, follow: false } : undefined,
    openGraph: { title: fullTitle, description: d, url: absoluteUrl(path), siteName: site.name, locale: site.locale, type, images: [{ url: img, width: 1200, height: 630, alt: t }] },
    twitter: { card: "summary_large_image", title: fullTitle, description: d, images: [img] },
  };
}
