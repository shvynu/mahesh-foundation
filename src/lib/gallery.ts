import "server-only";
import fs from "node:fs";
import path from "node:path";
import { imageSize } from "image-size";
import meta from "@/content/gallery.json";
import type { GalleryAlbum, GalleryItem } from "@/types";
import { titleFromFilename } from "@/lib/utils";

/**
 * Gallery auto-loader.
 *   public/images/gallery/<album>/*.{jpg,jpeg,png,webp,avif}   -> photos
 *   public/videos/gallery/<album>/*.{mp4,webm}                 -> videos (optional <name>.jpg = poster)
 * Titles, captions and dates are optional and come from content/gallery.json.
 */
const IMG = /\.(jpe?g|png|webp|avif)$/i;
const VID = /\.(mp4|webm)$/i;
const root = path.join(process.cwd(), "public");

type ItemMeta = { title?: string; caption?: string; date?: string };
type AlbumMeta = { title?: string; category?: string; date?: string; description?: string };
const albumsMeta = meta.albums as Record<string, AlbumMeta>;
const itemsMeta = meta.items as Record<string, ItemMeta>;

const dirs = (p: string) => (fs.existsSync(p) ? fs.readdirSync(p, { withFileTypes: true }).filter((d) => d.isDirectory() && !d.name.startsWith("_")).map((d) => d.name) : []);

let cache: { items: GalleryItem[]; albums: GalleryAlbum[] } | null = null;

export function getGallery() {
  if (cache && process.env.NODE_ENV === "production") return cache;
  const items: GalleryItem[] = [];
  const albumSlugs = new Set([...dirs(path.join(root, "images", "gallery")), ...dirs(path.join(root, "videos", "gallery"))]);

  for (const album of albumSlugs) {
    const am = albumsMeta[album] ?? {};
    const common = { album, albumTitle: am.title ?? titleFromFilename(album), category: am.category ?? "General" };

    const imgDir = path.join(root, "images", "gallery", album);
    if (fs.existsSync(imgDir)) {
      for (const f of fs.readdirSync(imgDir).filter((f) => IMG.test(f)).sort()) {
        const { width, height } = imageSize(fs.readFileSync(path.join(imgDir, f)));
        const m = itemsMeta[`${album}/${f}`] ?? {};
        items.push({ id: `${album}/${f}`, kind: "image", src: `/images/gallery/${album}/${f}`, width: width ?? 1200, height: height ?? 800, title: m.title ?? titleFromFilename(f), caption: m.caption ?? "", date: m.date ?? am.date ?? "", ...common });
      }
    }
    const vidDir = path.join(root, "videos", "gallery", album);
    if (fs.existsSync(vidDir)) {
      for (const f of fs.readdirSync(vidDir).filter((f) => VID.test(f)).sort()) {
        const posterName = f.replace(VID, ".jpg");
        const hasPoster = fs.existsSync(path.join(vidDir, posterName));
        let width = 720, height = 1280;
        if (hasPoster) ({ width = 720, height = 1280 } = imageSize(fs.readFileSync(path.join(vidDir, posterName))));
        const m = itemsMeta[`${album}/${f}`] ?? {};
        items.push({ id: `${album}/${f}`, kind: "video", src: `/videos/gallery/${album}/${f}`, poster: hasPoster ? `/videos/gallery/${album}/${posterName}` : undefined, width, height, title: m.title ?? titleFromFilename(f), caption: m.caption ?? "", date: m.date ?? am.date ?? "", ...common });
      }
    }
  }

  items.sort((a, b) => b.date.localeCompare(a.date) || a.id.localeCompare(b.id));

  const albums: GalleryAlbum[] = [...albumSlugs].map((slug) => {
    const list = items.filter((i) => i.album === slug);
    const cover = list.find((i) => i.kind === "image") ?? list[0];
    return { slug, title: albumsMeta[slug]?.title ?? titleFromFilename(slug), description: albumsMeta[slug]?.description ?? "", category: albumsMeta[slug]?.category ?? "General", count: list.length, cover: cover?.poster ?? cover?.src ?? "" };
  }).filter((a) => a.count > 0);

  cache = { items, albums };
  return cache;
}

export const getAlbumItems = (album: string) => getGallery().items.filter((i) => i.album === album);
