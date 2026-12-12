"use client";
import { Eye } from "lucide-react";
import { useEffect, useState } from "react";

/**
 * Visitor counter. Counts one visit per browser session via /api/visitors, which
 * needs Upstash Redis REST credentials (see README). Renders nothing when the
 * backend is not configured, so the site never shows a fake number.
 */
export function VisitorCounter() {
  const [count, setCount] = useState<number | null>(null);
  useEffect(() => {
    const counted = sessionStorage.getItem("mf-visit") === "1";
    fetch("/api/visitors", { method: counted ? "GET" : "POST" })
      .then((r) => (r.ok ? r.json() : null))
      .then((j: { count?: number } | null) => { if (j?.count != null) { setCount(j.count); sessionStorage.setItem("mf-visit", "1"); } })
      .catch(() => undefined);
  }, []);
  if (count == null) return null;
  return <p className="flex items-center gap-2 text-xs text-white/60"><Eye className="h-3.5 w-3.5" aria-hidden /> {count.toLocaleString("en-IN")} visitors</p>;
}
