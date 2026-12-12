import type { MetadataRoute } from "next";
import { getCampaigns, getInitiatives } from "@/lib/content";
import { absoluteUrl, navigation } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    ...navigation.main.map((n) => ({ url: absoluteUrl(n.href), lastModified: now, changeFrequency: "monthly" as const, priority: n.href === "/" ? 1 : 0.8 })),
    ...getInitiatives().map((i) => ({ url: absoluteUrl(`/initiatives/${i.slug}`), lastModified: now, changeFrequency: "monthly" as const, priority: 0.7 })),
    ...getCampaigns().map((c) => ({ url: absoluteUrl(`/campaigns/${c.slug}`), lastModified: now, changeFrequency: "monthly" as const, priority: 0.7 })),
    ...navigation.legal.map((l) => ({ url: absoluteUrl(l.href), lastModified: now, changeFrequency: "yearly" as const, priority: 0.2 })),
  ];
}
