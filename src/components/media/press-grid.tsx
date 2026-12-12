"use client";
import Image from "next/image";
import { Download, Maximize2 } from "lucide-react";
import { useState } from "react";
import { Lightbox } from "@/components/gallery/lightbox";
import { formatDate } from "@/lib/utils";
import type { PressItem } from "@/types";

/** Newspaper clippings: click to zoom in the lightbox, or download the original. */
export function PressGrid({ items }: { items: PressItem[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const lb = items.map((p) => ({ id: p.id, kind: "image" as const, src: p.image, width: p.width, height: p.height, title: `${p.outlet} - ${formatDate(p.date)}`, caption: p.headline }));
  return (
    <>
      <ul className="grid gap-8 md:grid-cols-2">
        {items.map((p, i) => (
          <li key={p.id} className="overflow-hidden rounded-3xl border border-border bg-card shadow-soft">
            <button type="button" onClick={() => setOpen(i)} aria-label={`Zoom ${p.outlet} clipping`} className="group relative block aspect-[4/3] w-full overflow-hidden bg-muted">
              <Image src={p.image} alt={`${p.outlet} newspaper clipping: ${p.headline}`} fill sizes="(min-width:768px) 45vw, 100vw" className="object-cover object-top transition-transform duration-700 group-hover:scale-105" />
              <span className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-navy-950/70 text-white"><Maximize2 className="h-4 w-4" aria-hidden /></span>
            </button>
            <div className="p-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-gold">{p.outlet} · {p.city} · {formatDate(p.date)}</p>
              <h3 className="mt-2 text-xl font-semibold leading-snug">{p.headline}</h3>
              <p lang="hi" className="font-hindi mt-1 text-sm text-muted-foreground">{p.originalHeadline}</p>
              <p className="mt-3 text-muted-foreground">{p.summary}</p>
              <a href={p.image} download className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-gold"><Download className="h-4 w-4" aria-hidden />Download clipping</a>
            </div>
          </li>
        ))}
      </ul>
      {open !== null && <Lightbox items={lb} index={open} onIndex={setOpen} onClose={() => setOpen(null)} />}
    </>
  );
}
