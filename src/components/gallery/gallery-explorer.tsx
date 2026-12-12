"use client";
import { CalendarDays, LayoutGrid, Columns3, Play, Search } from "lucide-react";
import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import type { GalleryAlbum, GalleryItem } from "@/types";
import { cn } from "@/utils/cn";
import { formatDate } from "@/lib/utils";
import { Lightbox } from "./lightbox";

type View = "masonry" | "grid" | "timeline";
const BATCH = 12;

/**
 * Full gallery: search, category / album / type filters, masonry / grid / timeline views,
 * infinite scrolling (IntersectionObserver), lazy images, lightbox with fullscreen and video popup.
 */
export function GalleryExplorer({ items, albums, initialAlbum = "all" }: { items: GalleryItem[]; albums: GalleryAlbum[]; initialAlbum?: string }) {
  const [q, setQ] = useState("");
  const [category, setCategory] = useState("all");
  const [album, setAlbum] = useState(initialAlbum);
  const [kind, setKind] = useState<"all" | "image" | "video">("all");
  const [view, setView] = useState<View>("masonry");
  const [limit, setLimit] = useState(BATCH);
  const [open, setOpen] = useState<number | null>(null);
  const sentinel = useRef<HTMLDivElement>(null);

  const categories = useMemo(() => [...new Set(items.map((i) => i.category))], [items]);

  const filtered = useMemo(() => {
    const t = q.toLowerCase().trim();
    return items.filter((i) =>
      (category === "all" || i.category === category) &&
      (album === "all" || i.album === album) &&
      (kind === "all" || i.kind === kind) &&
      (!t || `${i.title} ${i.caption} ${i.albumTitle} ${i.category}`.toLowerCase().includes(t)));
  }, [items, q, category, album, kind]);

  useEffect(() => setLimit(BATCH), [q, category, album, kind, view]);
  const shown = filtered.slice(0, limit);
  const hasMore = limit < filtered.length;

  useEffect(() => {
    const el = sentinel.current;
    if (!el || !hasMore) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) setLimit((l) => l + BATCH); }, { rootMargin: "600px" });
    io.observe(el);
    return () => io.disconnect();
  }, [hasMore, shown.length]);

  const groups = useMemo(() => {
    if (view !== "timeline") return [];
    const map = new Map<string, GalleryItem[]>();
    for (const it of shown) {
      const key = it.date ? new Date(it.date).toLocaleDateString("en-IN", { month: "long", year: "numeric" }) : "Undated";
      map.set(key, [...(map.get(key) ?? []), it]);
    }
    return [...map.entries()];
  }, [shown, view]);

  const chip = (active: boolean) => cn("rounded-full border px-4 py-1.5 text-sm transition", active ? "border-gold bg-gold/15 text-gold" : "border-border hover:border-gold/60");

  const tile = (it: GalleryItem, mode: "masonry" | "grid") => {
    const idx = filtered.indexOf(it);
    return (
      <button key={it.id} type="button" onClick={() => setOpen(idx)} aria-label={`${it.kind === "video" ? "Play video" : "View photo"}: ${it.title}`}
        className={cn("group relative block w-full overflow-hidden rounded-2xl bg-muted text-left", mode === "masonry" ? "mb-4 break-inside-avoid" : "aspect-[4/3]")}>
        {it.kind === "video" && !it.poster ? (
          <video src={it.src} preload="metadata" muted className={cn("w-full object-cover", mode === "grid" && "h-full")} />
        ) : (
          <Image src={it.poster ?? it.src} alt={it.caption || it.title} width={it.width} height={it.height} loading="lazy" sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
            className={cn("w-full transition-transform duration-700 group-hover:scale-105", mode === "grid" ? "h-full object-cover object-[center_25%]" : "h-auto")} />
        )}
        {it.kind === "video" && <span className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-navy-900 shadow-lg"><Play className="ml-0.5 h-6 w-6 fill-current" aria-hidden /></span>}
        <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-950/85 to-transparent p-4 pt-12 text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
          <span className="block font-medium">{it.title}</span>
          <span className="text-xs text-white/70">{it.albumTitle}</span>
        </span>
      </button>
    );
  };

  return (
    <div>
      <div className="sticky top-16 z-30 -mx-5 mb-10 border-b border-border bg-background/90 px-5 py-4 backdrop-blur-xl md:top-20 md:mx-0 md:rounded-2xl md:border md:px-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative lg:w-80">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
            <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search photos & videos" aria-label="Search gallery" className="h-11 w-full rounded-full border border-border bg-background pl-11 pr-4 text-sm" />
          </div>
          <div role="group" aria-label="View" className="flex gap-1 self-start rounded-full border border-border p-1">
            {([["masonry", Columns3, "Masonry"], ["grid", LayoutGrid, "Grid"], ["timeline", CalendarDays, "Timeline"]] as const).map(([v, Ico, label]) => (
              <button key={v} type="button" onClick={() => setView(v)} aria-pressed={view === v} className={cn("flex items-center gap-2 rounded-full px-4 py-2 text-sm transition", view === v ? "bg-primary text-primary-foreground" : "hover:bg-muted")}>
                <Ico className="h-4 w-4" aria-hidden /><span className="hidden sm:inline">{label}</span>
              </button>
            ))}
          </div>
        </div>
        <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Category">
          <button type="button" className={chip(category === "all")} aria-pressed={category === "all"} onClick={() => setCategory("all")}>All categories</button>
          {categories.map((c) => <button key={c} type="button" className={chip(category === c)} aria-pressed={category === c} onClick={() => setCategory(c)}>{c}</button>)}
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-3 text-sm">
          <label className="flex items-center gap-2">Album
            <select value={album} onChange={(e) => setAlbum(e.target.value)} className="rounded-full border border-border bg-background px-3 py-1.5">
              <option value="all">All albums</option>
              {albums.map((a) => <option key={a.slug} value={a.slug}>{a.title} ({a.count})</option>)}
            </select>
          </label>
          <label className="flex items-center gap-2">Type
            <select value={kind} onChange={(e) => setKind(e.target.value as typeof kind)} className="rounded-full border border-border bg-background px-3 py-1.5">
              <option value="all">Photos & videos</option><option value="image">Photos</option><option value="video">Videos</option>
            </select>
          </label>
          <p className="ml-auto text-muted-foreground" role="status" aria-live="polite">{filtered.length} item{filtered.length === 1 ? "" : "s"}</p>
        </div>
      </div>

      {filtered.length === 0 && <p className="py-24 text-center text-muted-foreground">Nothing matches your filters.</p>}

      {view === "masonry" && <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">{shown.map((it) => tile(it, "masonry"))}</div>}
      {view === "grid" && <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{shown.map((it) => tile(it, "grid"))}</div>}
      {view === "timeline" && (
        <div className="space-y-14">
          {groups.map(([label, list]) => (
            <section key={label} aria-labelledby={`g-${label}`} className="grid gap-6 md:grid-cols-[10rem_1fr]">
              <h3 id={`g-${label}`} className="font-display text-2xl text-gold md:sticky md:top-56 md:self-start">{label}</h3>
              <div className="grid gap-4 sm:grid-cols-2">
                {list.map((it) => (
                  <div key={it.id}>{tile(it, "grid")}<p className="mt-2 text-sm"><span className="font-medium">{it.title}</span>{it.date && <span className="text-muted-foreground"> · {formatDate(it.date)}</span>}</p></div>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}

      {hasMore && <div ref={sentinel} className="py-10 text-center text-sm text-muted-foreground" aria-hidden>Loading more…</div>}

      {open !== null && <Lightbox items={filtered} index={open} onIndex={setOpen} onClose={() => setOpen(null)} />}
    </div>
  );
}
