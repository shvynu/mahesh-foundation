import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MiniGallery } from "@/components/gallery/mini-gallery";
import { CtaBand } from "@/components/sections/cta-band";
import { InitiativeCard } from "@/components/shared/initiative-card";
import { PageHero } from "@/components/shared/page-hero";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { Badge } from "@/components/ui/badge";
import { getCampaign, getInitiative, getInitiatives } from "@/lib/content";
import { getAlbumItems } from "@/lib/gallery";
import { buildMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => getInitiatives().map((i) => ({ slug: i.slug }));

export async function generateMetadata({ params }: Props) {
  const i = getInitiative((await params).slug);
  if (!i) return {};
  return buildMetadata({ title: i.title, description: i.summary, path: `/initiatives/${i.slug}`, image: i.cover });
}

export default async function InitiativePage({ params }: Props) {
  const i = getInitiative((await params).slug);
  if (!i) notFound();
  const photos = i.gallery ? getAlbumItems(i.gallery).filter((g) => g.src !== i.video && g.src !== i.cover) : [];
  const campaign = i.campaign ? getCampaign(i.campaign) : undefined;
  const others = getInitiatives().filter((o) => o.slug !== i.slug).slice(0, 3);

  return (
    <>
      <PageHero eyebrow={i.status} title={i.title} lead={i.tagline} crumbs={[{ name: "Initiatives", href: "/initiatives" }, { name: i.title, href: `/initiatives/${i.slug}` }]} />
      <section className="section">
        <div className="container grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="relative mb-10 aspect-[16/10] overflow-hidden rounded-3xl shadow-soft"><Image src={i.cover} alt={i.title} fill priority sizes="(min-width:1024px) 55vw, 100vw" className="object-cover" /></div>
            <h2 className="text-3xl font-semibold">The story</h2>
            <div className="mt-5 space-y-5">{i.story.map((p) => <p key={p} className="lead">{p}</p>)}</div>
          </div>
          <aside className="lg:col-span-5">
            <div className="sticky top-28 space-y-6">
              <div className="rounded-3xl border border-border bg-card p-8 shadow-soft">
                <Badge>{i.status}</Badge>
                <h2 className="mt-4 text-2xl font-semibold">Impact</h2>
                <dl className="mt-5 grid grid-cols-2 gap-5">
                  {i.impact.map((m) => <div key={m.label}><dd className="font-display text-4xl text-gold">{m.value}</dd><dt className="mt-1 text-sm text-muted-foreground">{m.label}</dt></div>)}
                </dl>
              </div>
              {campaign && <Link href={`/campaigns/${campaign.slug}`} className="block rounded-3xl bg-navy-950 p-8 text-white transition hover:shadow-glow"><p className="eyebrow">Related campaign</p><p className="font-display text-xl">{campaign.title}</p><p className="mt-3 text-sm text-gold-soft">View campaign →</p></Link>}
            </div>
          </aside>
        </div>
      </section>

      {i.video && (
        <section className="section bg-muted/60">
          <div className="container max-w-4xl">
            <SectionHeading eyebrow="Video" title="See it for yourself." />
            <video src={i.video} controls preload="metadata" playsInline className="mx-auto max-h-[75vh] rounded-3xl bg-navy-950" aria-label={`${i.title} video`} />
          </div>
        </section>
      )}

      {photos.length > 0 && (
        <section className="section">
          <div className="container">
            <SectionHeading eyebrow="Gallery" title="Photographs." />
            <MiniGallery items={photos} />
            {i.gallery && <p className="mt-8"><Link href={`/gallery?album=${i.gallery}`} className="text-gold underline-offset-4 hover:underline">View album in gallery →</Link></p>}
          </div>
        </section>
      )}

      <section className="section bg-muted/60">
        <div className="container">
          <SectionHeading eyebrow="More" title="Other initiatives." />
          <ul className="grid gap-8 md:grid-cols-3">{others.map((o) => <Reveal as="li" key={o.slug}><InitiativeCard i={o} /></Reveal>)}</ul>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
