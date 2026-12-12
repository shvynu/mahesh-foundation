import Image from "next/image";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/button";
import { SectionHeading } from "@/components/shared/section-heading";
import { getGallery } from "@/lib/gallery";

/** Auto-scrolling strip of the latest photos, pulled from the gallery folders. */
export function GalleryStrip() {
  const photos = getGallery().items.filter((i) => i.kind === "image").slice(0, 10);
  const loop = [...photos, ...photos];
  return (
    <section className="section overflow-hidden">
      <div className="container"><SectionHeading eyebrow="Gallery" title="Moments that matter." lead="Faces, rituals and celebrations from our programmes." /></div>
      <div className="relative" aria-label="Photo strip">
        <ul className="flex w-max animate-marquee gap-4 hover:[animation-play-state:paused] motion-reduce:animate-none">
          {loop.map((p, i) => (
            <li key={`${p.id}-${i}`} aria-hidden={i >= photos.length} className="relative h-64 w-80 shrink-0 overflow-hidden rounded-2xl md:h-80 md:w-[26rem]">
              <Link href={`/gallery?album=${p.album}`} tabIndex={i >= photos.length ? -1 : 0}>
                <Image src={p.src} alt={i >= photos.length ? "" : p.caption || p.title} fill sizes="26rem" loading="lazy" className="object-cover" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div className="container mt-10"><ButtonLink href="/gallery" variant="outline">Open the full gallery</ButtonLink></div>
    </section>
  );
}
