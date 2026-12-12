import { GalleryExplorer } from "@/components/gallery/gallery-explorer";
import { CtaBand } from "@/components/sections/cta-band";
import { PageHero } from "@/components/shared/page-hero";
import { getGallery } from "@/lib/gallery";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({ page: "gallery", path: "/gallery" });

export default async function GalleryPage({ searchParams }: { searchParams: Promise<{ album?: string }> }) {
  const { album } = await searchParams;
  const { items, albums } = getGallery();
  const initial = album && albums.some((a) => a.slug === album) ? album : "all";
  return (
    <>
      <PageHero eyebrow="Gallery" title="Faces, rituals, celebrations." lead="Search, filter and browse every photo and video from our programmes. Add files to the gallery folders and they appear here automatically." crumbs={[{ name: "Gallery", href: "/gallery" }]} />
      <section className="pb-20 pt-10 md:pb-28">
        <div className="container"><GalleryExplorer items={items} albums={albums} initialAlbum={initial} /></div>
      </section>
      <CtaBand />
    </>
  );
}
