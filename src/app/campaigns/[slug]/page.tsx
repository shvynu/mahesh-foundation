import { CalendarDays, MapPin, Target } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MiniGallery } from "@/components/gallery/mini-gallery";
import { CtaBand } from "@/components/sections/cta-band";
import { PageHero } from "@/components/shared/page-hero";
import { SectionHeading } from "@/components/shared/section-heading";
import media from "@/content/media.json";
import { getCampaign, getCampaigns } from "@/lib/content";
import { getAlbumItems } from "@/lib/gallery";
import { buildMetadata } from "@/lib/seo";
import { formatDate, formatDateRange } from "@/lib/utils";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => getCampaigns().map((c) => ({ slug: c.slug }));

export async function generateMetadata({ params }: Props) {
  const c = getCampaign((await params).slug);
  return c ? buildMetadata({ title: c.title, description: c.summary, path: `/campaigns/${c.slug}`, image: c.cover, type: "article" }) : {};
}

export default async function CampaignPage({ params }: Props) {
  const c = getCampaign((await params).slug);
  if (!c) notFound();
  const photos = c.gallery ? getAlbumItems(c.gallery).filter((g) => g.src !== c.cover) : [];
  const press = media.press.filter((p) => c.press?.includes(p.id));
  const pct = c.progress ? Math.min(100, Math.round((c.progress.current / c.progress.target) * 100)) : null;

  return (
    <>
      <PageHero eyebrow={c.status} title={c.title} lead={c.summary} crumbs={[{ name: "Campaigns", href: "/campaigns" }, { name: c.title, href: `/campaigns/${c.slug}` }]} />
      <section className="section">
        <div className="container grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="relative mb-10 aspect-[16/9] overflow-hidden rounded-3xl"><Image src={c.cover} alt={c.title} fill priority sizes="(min-width:1024px) 65vw, 100vw" className="object-cover" /></div>
            <h2 className="text-3xl font-semibold">About this campaign</h2>
            <div className="mt-5 space-y-5">{c.description.map((p) => <p key={p} className="lead">{p}</p>)}</div>
            <div className="mt-10 rounded-3xl border border-gold/30 bg-gold/5 p-8"><p className="eyebrow">Future plans</p><p className="text-lg">{c.future}</p></div>
          </div>
          <aside className="space-y-6 lg:col-span-4">
            <div className="sticky top-28 space-y-6">
              <div className="rounded-3xl border border-border bg-card p-7 shadow-soft">
                <ul className="space-y-4 text-sm">
                  {c.startDate && <li className="flex gap-3"><CalendarDays className="h-5 w-5 shrink-0 text-gold" aria-hidden /><span><span className="block text-xs uppercase tracking-widest text-muted-foreground">Date</span>{formatDateRange(c.startDate, c.endDate)}</span></li>}
                  <li className="flex gap-3"><MapPin className="h-5 w-5 shrink-0 text-gold" aria-hidden /><span><span className="block text-xs uppercase tracking-widest text-muted-foreground">Location</span>{c.location}</span></li>
                  <li className="flex gap-3"><Target className="h-5 w-5 shrink-0 text-gold" aria-hidden /><span><span className="block text-xs uppercase tracking-widest text-muted-foreground">Status</span>{c.status}</span></li>
                </ul>
                {pct !== null && c.progress && (
                  <div className="mt-6">
                    <div className="mb-1.5 flex justify-between text-sm"><span>{c.progress.label}</span><span>{c.progress.current} / {c.progress.target}</span></div>
                    <div role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label={c.progress.label} className="h-2.5 overflow-hidden rounded-full bg-muted"><div className="h-full rounded-full bg-gradient-to-r from-saffron to-gold" style={{ width: `${pct}%` }} /></div>
                  </div>
                )}
              </div>
              <div className="rounded-3xl bg-navy-950 p-7 text-white">
                <p className="eyebrow">Impact</p>
                <dl className="grid grid-cols-2 gap-5">{c.impact.map((m) => <div key={m.label}><dd className="font-display text-3xl text-gold-soft">{m.value}</dd><dt className="text-xs text-white/65">{m.label}</dt></div>)}</dl>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {c.video && <section className="section bg-muted/60"><div className="container max-w-4xl"><SectionHeading eyebrow="Video" title="Watch." /><video src={c.video} controls preload="metadata" playsInline className="mx-auto max-h-[75vh] rounded-3xl bg-navy-950" /></div></section>}

      {photos.length > 0 && <section className="section"><div className="container"><SectionHeading eyebrow="Gallery" title="From the campaign." /><MiniGallery items={photos} /></div></section>}

      {press.length > 0 && (
        <section className="section bg-muted/60">
          <div className="container">
            <SectionHeading eyebrow="Press coverage" title="In the newspapers." />
            <ul className="grid gap-4 md:grid-cols-2">{press.map((p) => <li key={p.id}><Link href="/media" className="block rounded-2xl border border-border bg-card p-6 hover:border-gold"><span className="text-xs uppercase tracking-widest text-gold">{p.outlet} · {formatDate(p.date)}</span><span className="mt-2 block font-semibold">{p.headline}</span></Link></li>)}</ul>
          </div>
        </section>
      )}
      <CtaBand />
    </>
  );
}
