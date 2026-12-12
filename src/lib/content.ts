import "server-only";
import fs from "node:fs";
import path from "node:path";
import type { Campaign, Initiative } from "@/types";

/**
 * Content loaders. Initiatives and campaigns are *auto-discovered*: drop a new
 * JSON file in src/content/initiatives or src/content/campaigns and it appears
 * in listings, search, sitemap and gets its own page - no code changes needed.
 */
function loadDir<T>(dir: string): T[] {
  const abs = path.join(process.cwd(), "src", "content", dir);
  if (!fs.existsSync(abs)) return [];
  return fs
    .readdirSync(abs)
    .filter((f) => f.endsWith(".json"))
    .map((f) => JSON.parse(fs.readFileSync(path.join(abs, f), "utf8")) as T);
}

export function getInitiatives(): Initiative[] {
  return loadDir<Initiative>("initiatives").sort((a, b) => a.order - b.order);
}
export const getInitiative = (slug: string) => getInitiatives().find((i) => i.slug === slug);

export function getCampaigns(): Campaign[] {
  return loadDir<Campaign>("campaigns").sort((a, b) => (b.startDate ?? "").localeCompare(a.startDate ?? ""));
}
export const getCampaign = (slug: string) => getCampaigns().find((c) => c.slug === slug);
