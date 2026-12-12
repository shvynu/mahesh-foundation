import { CalendarDays, Download, FileText, MapPin } from "lucide-react";
import Link from "next/link";
import { PdfViewer } from "@/components/media/pdf-viewer";
import { PressGrid } from "@/components/media/press-grid";
import { YouTubeEmbed } from "@/components/media/youtube-embed";
import { PageHero } from "@/components/shared/page-hero";
import { SectionHeading } from "@/components/shared/section-heading";
import media from "@/content/media.json";
import { buildMetadata } from "@/lib/seo";
import { formatDate, formatDateRange } from "@/lib/utils";
import type { PressItem } from "@/types";

export const metadata = buildMetadata({ page: "media", path: "/media" });

type NewsItem = { title: string; outlet: string; date: string; url: string };
type Interview = { title: string; outlet: string; date: string; url: string };
type YT = { id: string; title: string };
type Social = { platform: string; url: string; text: string };
type Dl = { title: string; type: string; file: string };

export default function MediaPage() {
  const news = media.news as NewsItem[], interviews = media.interviews as Interview[], youtube = media.youtube as YT[], social = media.social as Social[], downloads = media.downloads as Dl[];
  return (
    <>
      <PageHero eyebrow="Press & Media" title="The Foundation in the news." lead="Newspaper coverage, events, videos and downloads." crumbs={[{ name: "Media", href: "/media" }]} />

      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="Press coverage" title="In the newspapers." />
          <PressGrid items={media.press as PressItem[]} />
        </div>
      </section>

      {youtube.length > 0 && (
        <section className="section bg-muted/60"><div className="container"><SectionHeading eyebrow="Videos" title="Watch." /><div className="grid gap-6 md:grid-cols-2">{youtube.map((v) => <figure key={v.id}><YouTubeEmbed id={v.id} title={v.title} /><figcaption className="mt-3 font-medium">{v.title}</figcaption></figure>)}</div></div></section>
      )}

      {(news.length > 0 || interviews.length > 0) && (
        <section className="section"><div className="container grid gap-12 md:grid-cols-2">
          {([["News", news], ["Interviews", interviews]] as const).map(([label, list]) => list.length > 0 && (
            <div key={label}><h2 className="mb-6 text-3xl font-semibold">{label}</h2><ul className="space-y-3">{list.map((n) => <li key={n.url}><a href={n.url} target="_blank" rel="noopener noreferrer" className="block rounded-2xl border border-border bg-card p-5 hover:border-gold"><span className="text-xs uppercase tracking-widest text-gold">{n.outlet} · {formatDate(n.date)}</span><span className="mt-1 block font-medium">{n.title}</span></a></li>)}</ul></div>
          ))}
        </div></section>
      )}

      <section className="section bg-muted/60">
        <div className="container">
          <SectionHeading eyebrow="Events" title="Programmes & gatherings." />
          <ul className="grid gap-6 md:grid-cols-2">
            {media.events.map((e) => (
              <li key={e.title} className="rounded-3xl border border-border bg-card p-7 shadow-soft">
                <h3 className="text-xl font-semibold">{e.title}</h3>
                <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted-foreground"><span className="inline-flex items-center gap-1.5"><CalendarDays className="h-4 w-4 text-gold" aria-hidden />{formatDateRange(e.date, e.endDate)}</span><span className="inline-flex items-center gap-1.5"><MapPin className="h-4 w-4 text-gold" aria-hidden />{e.location}</span></p>
                <p className="mt-3 text-muted-foreground">{e.text}</p>
                {e.href && <Link href={e.href} className="mt-4 inline-block text-sm font-medium text-gold">Read more →</Link>}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {social.length > 0 && <section className="section"><div className="container"><SectionHeading eyebrow="Social" title="From our channels." /><ul className="grid gap-4 md:grid-cols-3">{social.map((s) => <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer" className="block rounded-2xl border border-border bg-card p-6 hover:border-gold"><span className="text-xs uppercase tracking-widest text-gold">{s.platform}</span><span className="mt-2 block">{s.text}</span></a></li>)}</ul></div></section>}

      <section className="section" id="downloads">
        <div className="container max-w-3xl">
          <SectionHeading eyebrow="Downloads" title="Press kit & documents." />
          <ul className="divide-y divide-border rounded-2xl border border-border bg-card">
            {downloads.map((d) => (
              <li key={d.file} className="p-5">
                <div className="flex items-center justify-between gap-4">
                  <span className="flex items-center gap-3 font-medium"><FileText className="h-5 w-5 text-gold" aria-hidden />{d.title}</span>
                  {d.type === "page" ? <Link href={d.file} className="inline-flex items-center gap-2 text-sm text-gold"><Download className="h-4 w-4" aria-hidden />Open</Link> : <a href={d.file} download className="inline-flex items-center gap-2 text-sm text-gold"><Download className="h-4 w-4" aria-hidden />Download</a>}
                </div>
                {d.type === "pdf" && <div className="mt-3"><PdfViewer file={d.file} title={d.title} /></div>}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
