"use client";
import Image from "next/image";
import { Play } from "lucide-react";
import { useState } from "react";
import type { GalleryItem } from "@/types";
import { Lightbox } from "./lightbox";

/** Compact photo/video grid with lightbox, used on initiative, campaign and founder pages. */
export function MiniGallery({ items }: { items: Pick<GalleryItem, "id" | "kind" | "src" | "poster" | "width" | "height" | "title" | "caption">[] }) {
  const [open, setOpen] = useState<number | null>(null);
  if (!items.length) return null;
  return (
    <>
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((it, i) => (
          <li key={it.id}>
            <button type="button" onClick={() => setOpen(i)} aria-label={`Open ${it.title}`} className="group relative block aspect-[4/3] w-full overflow-hidden rounded-2xl bg-muted">
              <Image src={it.poster ?? it.src} alt={it.caption || it.title} width={it.width} height={it.height} loading="lazy" sizes="(min-width:1024px) 33vw, 50vw" className="h-full w-full object-cover object-[center_25%] transition-transform duration-700 group-hover:scale-105" />
              {it.kind === "video" && <span className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-navy-900"><Play className="ml-0.5 h-5 w-5 fill-current" aria-hidden /></span>}
            </button>
          </li>
        ))}
      </ul>
      {open !== null && <Lightbox items={items} index={open} onIndex={setOpen} onClose={() => setOpen(null)} />}
    </>
  );
}
