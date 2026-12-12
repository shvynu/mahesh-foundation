"use client";
import { Search, X } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { useLockBodyScroll } from "@/hooks/use-lock-body-scroll";

export interface SearchEntry { title: string; description: string; href: string; type: string }

/** Site-wide search (Ctrl/Cmd+K). The index is built on the server from pages, initiatives and campaigns. */
export function SearchButton({ index, className = "" }: { index: SearchEntry[]; className?: string }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setOpen((o) => !o); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  return (
    <>
      <button type="button" onClick={() => setOpen(true)} aria-label="Search the website" aria-haspopup="dialog" className={`flex h-10 w-10 items-center justify-center rounded-full transition hover:bg-current/10 ${className}`}>
        <Search className="h-[18px] w-[18px]" aria-hidden />
      </button>
      {open && <SearchPanel index={index} onClose={() => setOpen(false)} />}
    </>
  );
}

function SearchPanel({ index, onClose }: { index: SearchEntry[]; onClose: () => void }) {
  const [q, setQ] = useState("");
  const [active, setActive] = useState(0);
  const router = useRouter();
  const input = useRef<HTMLInputElement>(null);
  useLockBodyScroll(true);
  useEffect(() => {
    input.current?.focus();
    const prev = document.activeElement as HTMLElement | null;
    return () => prev?.focus?.();
  }, []);

  const results = useMemo(() => {
    const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
    if (!terms.length) return index.slice(0, 8);
    return index.filter((e) => terms.every((t) => `${e.title} ${e.description} ${e.type}`.toLowerCase().includes(t))).slice(0, 10);
  }, [q, index]);

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") onClose();
    else if (e.key === "ArrowDown") { e.preventDefault(); setActive((a) => Math.min(a + 1, results.length - 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)); }
    else if (e.key === "Enter" && results[active]) { router.push(results[active].href); onClose(); }
  };

  return (
    <div role="dialog" aria-modal="true" aria-label="Search" onKeyDown={onKey} className="fixed inset-0 z-[90] flex items-start justify-center bg-navy-950/70 p-4 pt-[12vh] backdrop-blur-sm text-foreground" onClick={onClose}>
      <div className="w-full max-w-xl overflow-hidden rounded-2xl border border-border bg-card shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center gap-3 border-b border-border px-4">
          <Search className="h-5 w-5 text-muted-foreground" aria-hidden />
          <input ref={input} value={q} onChange={(e) => { setQ(e.target.value); setActive(0); }} placeholder="Search initiatives, campaigns, pages…" aria-label="Search query" className="h-14 w-full bg-transparent text-base outline-none placeholder:text-muted-foreground" />
          <button type="button" onClick={onClose} aria-label="Close search" className="rounded-full p-1.5 hover:bg-muted"><X className="h-4 w-4" /></button>
        </div>
        <ul className="max-h-[50vh] overflow-y-auto p-2" aria-live="polite">
          {results.length === 0 && <li className="px-4 py-8 text-center text-sm text-muted-foreground">No results for “{q}”.</li>}
          {results.map((r, i) => (
            <li key={r.href}>
              <Link href={r.href} onClick={onClose} onMouseEnter={() => setActive(i)} className={`flex items-start justify-between gap-4 rounded-xl px-4 py-3 ${i === active ? "bg-muted" : ""}`}>
                <span><span className="block font-medium">{r.title}</span><span className="line-clamp-1 text-sm text-muted-foreground">{r.description}</span></span>
                <span className="mt-1 shrink-0 rounded-full border border-border px-2 py-0.5 text-[11px] uppercase tracking-wider text-muted-foreground">{r.type}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
