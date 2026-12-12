import Image from "next/image";
import Link from "next/link";
import { CalendarDays, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { formatDateRange } from "@/lib/utils";
import type { Campaign } from "@/types";

export function CampaignCard({ c }: { c: Campaign }) {
  const pct = c.progress ? Math.min(100, Math.round((c.progress.current / c.progress.target) * 100)) : null;
  return (
    <Link href={`/campaigns/${c.slug}`} className="group grid overflow-hidden rounded-3xl border border-border bg-card shadow-soft transition duration-500 hover:shadow-glow md:grid-cols-5">
      <div className="relative aspect-[16/10] md:col-span-2 md:aspect-auto">
        <Image src={c.cover} alt="" fill sizes="(min-width:768px) 40vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
      </div>
      <div className="p-6 md:col-span-3 md:p-8">
        <Badge>{c.status}</Badge>
        <h3 className="mt-3 text-2xl font-semibold">{c.title}</h3>
        <p className="mt-2 text-muted-foreground">{c.summary}</p>
        <p className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted-foreground">
          {c.startDate && <span className="inline-flex items-center gap-1.5"><CalendarDays className="h-4 w-4 text-gold" aria-hidden />{formatDateRange(c.startDate, c.endDate)}</span>}
          <span className="inline-flex items-center gap-1.5"><MapPin className="h-4 w-4 text-gold" aria-hidden />{c.location}</span>
        </p>
        {pct !== null && c.progress && (
          <div className="mt-5">
            <div className="mb-1.5 flex justify-between text-xs"><span>{c.progress.label}</span><span>{c.progress.current} / {c.progress.target}</span></div>
            <div role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label={c.progress.label} className="h-2 overflow-hidden rounded-full bg-muted"><div className="h-full rounded-full bg-gradient-to-r from-saffron to-gold" style={{ width: `${pct}%` }} /></div>
          </div>
        )}
      </div>
    </Link>
  );
}
