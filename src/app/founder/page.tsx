import Image from "next/image";
import Link from "next/link";
import { Award, Download, Landmark } from "lucide-react";
import { MiniGallery } from "@/components/gallery/mini-gallery";
import { CtaBand } from "@/components/sections/cta-band";
import { JsonLd } from "@/components/shared/json-ld";
import { PageHero } from "@/components/shared/page-hero";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { Timeline } from "@/components/shared/timeline";
import { ButtonLink } from "@/components/ui/button";
import founder from "@/content/founder.json";
import { getAlbumItems, getGallery } from "@/lib/gallery";
import { founderSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { formatDate } from "@/lib/utils";

export const metadata = buildMetadata({ page: "founder", path: "/founder", image: founder.portrait });

export default function FounderPage() {
  const gallery = getGallery().items.filter((i) => founder.gallery.includes(i.id));
  return (
    <>
      <PageHero eyebrow="Founder" title={founder.name} lead={founder.role} crumbs={[{ name: "Founder", href: "/founder" }]}>
        <ButtonLink href="/founder/profile" variant="gold" className="mt-8"><Download className="h-4 w-4" aria-hidden />Download profile</ButtonLink>
      </PageHero>

      <section className="section">
        <div className="container grid gap-12 md:grid-cols-12">
          <Reveal className="md:col-span-5">
            <div className="sticky top-28">
              <div className="relative aspect-[4/4.4] overflow-hidden rounded-[2rem] shadow-glow">
                <Image src={founder.portrait} alt={`Portrait of ${founder.name}`} fill priority sizes="(min-width:768px) 40vw, 100vw" className="object-cover" />
              </div>
            </div>
          </Reveal>
          <div className="md:col-span-7">
            <SectionHeading eyebrow="Biography" title="Service, inherited and lived." />
            {founder.biography.map((p) => <Reveal key={p}><p className="lead mb-6">{p}</p></Reveal>)}
          </div>
        </div>
      </section>

      <section className="section bg-muted/60">
        <div className="container">
          <SectionHeading eyebrow="Journey" title="From inspiration to institution." align="center" />
          <Timeline items={founder.journey} />
        </div>
      </section>

      <section className="section">
        <div className="container grid gap-12 md:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Public service" title="Work on the ground." className="!mb-8" />
            <ul className="space-y-4">
              {founder.publicService.map((s) => <Reveal as="li" key={s} className="flex gap-3 text-lg text-muted-foreground"><span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />{s}</Reveal>)}
            </ul>
          </div>
          <div>
            <SectionHeading eyebrow="Social vision" title="What he works towards." className="!mb-8" />
            <ul className="space-y-4">
              {founder.vision.map((v) => <Reveal as="li" key={v.title} className="rounded-2xl border border-border bg-card p-5"><p className="font-semibold">{v.title}</p><p className="text-muted-foreground">{v.text}</p></Reveal>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="section relative overflow-hidden bg-navy-950 text-white">
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(50%_80%_at_50%_0%,hsl(42_70%_62%/.2),transparent)]" />
        <div className="container relative max-w-4xl">
          <p className="eyebrow">{founder.speech.title}</p>
          <div className="space-y-6">
            {founder.speech.paragraphs.map((p) => <Reveal key={p}><p className="font-display text-2xl leading-snug md:text-4xl">“{p}”</p></Reveal>)}
          </div>
          <p className="mt-8 text-sm text-white/55">{founder.speech.source}</p>
        </div>
      </section>

      <section className="section bg-muted/60" id="faith">
        <div className="container">
          <SectionHeading eyebrow="Temples & faith" title={founder.faith.title} />
          <div className="grid gap-10 lg:grid-cols-2">
            <div className="space-y-5">
              {founder.faith.text.map((p) => <Reveal key={p}><p className="lead">{p}</p></Reveal>)}
              <Link href={founder.faith.link} className="inline-flex items-center gap-2 pt-2 font-medium text-gold"><Landmark className="h-4 w-4" aria-hidden />Read about the Sondur temple →</Link>
            </div>
            <MiniGallery items={getAlbumItems(founder.faith.album).slice(0, 4)} />
          </div>
        </div>
      </section>

      <section className="section" id="public-life">
        <div className="container">
          <SectionHeading eyebrow="Public life" title={founder.publicLife.title} />
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-5">
              {founder.publicLife.text.map((p) => <Reveal key={p}><p className="lead">{p}</p></Reveal>)}
              <Reveal className="rounded-3xl bg-navy-950 p-7 text-white">
                <p className="eyebrow">Current role</p>
                <p className="font-display text-2xl">{founder.publicLife.role.title}</p>
                <p className="mt-1 text-white/70">{founder.publicLife.role.org}</p>
                <p className="mt-3 text-sm text-gold-soft">Appointed {formatDate(founder.publicLife.role.date)}</p>
              </Reveal>
            </div>
            <div className="lg:col-span-7">
              <MiniGallery items={founder.publicLife.albums.flatMap((a) => getAlbumItems(a)).slice(0, 9)} />
              <p className="mt-6"><Link href="/gallery?album=public-life" className="text-gold underline-offset-4 hover:underline">More public-life photographs →</Link></p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="Quotes" title="In brief." />
          <ul className="grid gap-6 md:grid-cols-3">
            {founder.quotes.map((q) => (
              <Reveal as="li" key={q.text} className="rounded-3xl border border-border bg-card p-8 shadow-soft">
                <p className="font-display text-xl leading-snug">“{q.text}”</p>
                <p className="mt-4 text-xs uppercase tracking-widest text-gold">{q.source}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="section bg-muted/60">
        <div className="container">
          <SectionHeading eyebrow="Achievements" title="Milestones of service." />
          <ul className="grid gap-6 sm:grid-cols-2">
            {founder.achievements.map((a) => (
              <Reveal as="li" key={a.title} className="flex gap-4 rounded-2xl border border-border bg-card p-6">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gold/12 text-gold"><Award className="h-5 w-5" aria-hidden /></span>
                <span><span className="block font-semibold">{a.title}</span><span className="text-muted-foreground">{a.text}</span></span>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="Gallery" title="Seen at the work." />
          <MiniGallery items={gallery} />
          <p className="mt-8"><Link href="/gallery" className="text-gold underline-offset-4 hover:underline">Open the full gallery →</Link></p>
        </div>
      </section>
      <CtaBand />
      <JsonLd data={founderSchema} />
    </>
  );
}
