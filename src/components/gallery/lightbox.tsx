"use client";
import { ChevronLeft, ChevronRight, Maximize2, Minimize2, X } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { useLockBodyScroll } from "@/hooks/use-lock-body-scroll";

export interface LightboxItem { id: string; kind: "image" | "video"; src: string; poster?: string; width: number; height: number; title: string; caption?: string }

/**
 * Accessible lightbox + video popup.
 * Keys: ← → navigate, Esc close, F fullscreen. Focus moves into the dialog and is restored on close.
 */
export function Lightbox({ items, index, onIndex, onClose }: { items: LightboxItem[]; index: number; onIndex: (i: number) => void; onClose: () => void }) {
  const root = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const [fs, setFs] = useState(false);
  const item = items[index];
  useLockBodyScroll(true);

  const prev = useCallback(() => onIndex((index - 1 + items.length) % items.length), [index, items.length, onIndex]);
  const next = useCallback(() => onIndex((index + 1) % items.length), [index, items.length, onIndex]);
  const toggleFs = useCallback(() => {
    if (document.fullscreenElement) document.exitFullscreen();
    else root.current?.requestFullscreen?.().catch(() => undefined);
  }, []);

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    closeBtn.current?.focus();
    const onFs = () => setFs(!!document.fullscreenElement);
    document.addEventListener("fullscreenchange", onFs);
    return () => { document.removeEventListener("fullscreenchange", onFs); if (document.fullscreenElement) document.exitFullscreen(); opener?.focus?.(); };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !document.fullscreenElement) onClose();
      else if (e.key === "ArrowLeft") prev();
      else if (e.key === "ArrowRight") next();
      else if (e.key.toLowerCase() === "f") toggleFs();
      else if (e.key === "Tab") { // simple focus trap
        const f = root.current?.querySelectorAll<HTMLElement>("button, video, a[href]");
        if (!f?.length) return;
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, prev, next, toggleFs]);

  if (!item) return null;
  const btn = "flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/25";

  return (
    <div ref={root} role="dialog" aria-modal="true" aria-label={`${item.title} - ${index + 1} of ${items.length}`} className="fixed inset-0 z-[95] flex flex-col bg-navy-950/95 backdrop-blur" onClick={onClose}>
      <div className="flex items-center justify-between p-4 text-white" onClick={(e) => e.stopPropagation()}>
        <p className="text-sm tabular-nums opacity-70" aria-hidden>{index + 1} / {items.length}</p>
        <div className="flex gap-2">
          <button type="button" onClick={toggleFs} aria-label={fs ? "Exit fullscreen" : "Enter fullscreen"} className={btn}>{fs ? <Minimize2 className="h-5 w-5" /> : <Maximize2 className="h-5 w-5" />}</button>
          <button ref={closeBtn} type="button" onClick={onClose} aria-label="Close" className={btn}><X className="h-5 w-5" /></button>
        </div>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 md:px-20">
        {items.length > 1 && <button type="button" aria-label="Previous" onClick={(e) => { e.stopPropagation(); prev(); }} className={`${btn} absolute left-3 z-10 md:left-6`}><ChevronLeft className="h-6 w-6" /></button>}
        <div className="relative flex h-full w-full items-center justify-center" onClick={(e) => e.stopPropagation()}>
          {item.kind === "video" ? (
            // key forces a fresh element so the previous video stops when navigating
            <video key={item.id} src={item.src} poster={item.poster} controls autoPlay playsInline className="max-h-full max-w-full rounded-lg" aria-label={item.title} />
          ) : (
            <Image key={item.id} src={item.src} alt={item.caption || item.title} fill sizes="100vw" priority className="object-contain" />
          )}
        </div>
        {items.length > 1 && <button type="button" aria-label="Next" onClick={(e) => { e.stopPropagation(); next(); }} className={`${btn} absolute right-3 z-10 md:right-6`}><ChevronRight className="h-6 w-6" /></button>}
      </div>

      <div className="p-5 text-center text-white" onClick={(e) => e.stopPropagation()}>
        <p className="font-display text-lg">{item.title}</p>
        {item.caption && <p className="mx-auto mt-1 max-w-2xl text-sm text-white/70">{item.caption}</p>}
      </div>
    </div>
  );
}
