export { cn } from "@/utils/cn";

/** Format an ISO date as "28 February 2026"; returns "" for empty input. */
export function formatDate(iso?: string | null, opts: Intl.DateTimeFormatOptions = { day: "numeric", month: "long", year: "numeric" }) {
  if (!iso) return "";
  return new Intl.DateTimeFormat("en-IN", opts).format(new Date(iso));
}

export function formatDateRange(start?: string | null, end?: string | null) {
  if (!start) return "";
  if (!end || end === start) return formatDate(start);
  const s = new Date(start), e = new Date(end);
  if (s.getMonth() === e.getMonth() && s.getFullYear() === e.getFullYear()) {
    return `${s.getDate()} - ${formatDate(end)}`;
  }
  return `${formatDate(start)} - ${formatDate(end)}`;
}

export function titleFromFilename(name: string) {
  return name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}
