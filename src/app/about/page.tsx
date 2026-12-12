import Image from "next/image";
import { JsonLd } from "@/components/shared/json-ld";
import { PageHero } from "@/components/shared/page-hero";
import { Icon } from "@/components/shared/icon";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { Timeline } from "@/components/shared/timeline";
import { CtaBand } from "@/components/sections/cta-band";
import about from "@/content/about.json";
import faq from "@/content/faq.json";
import { faqSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({ page: "about", path: "/about" });

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About" title="A foundation built on a father’s dream." lead={about.intro} crumbs={[{ name: "About", href: "/about" }]} />
      <section className="section">
        <div className="container grid gap-6 md:grid-cols-2">
          {[["Mission", about.mission], ["Vision", about.vision]].map(([t, b], i) => (
            <Reveal key={t} delay={i * 0.1} className="rounded-3xl border border-border bg-card p-8 shadow-soft md:p-12">
              <p className="eyebrow">{t}</p>
              <p className="font-display text-2xl leading-snug md:text-3xl">{b}</p>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="section bg-muted/60">
        <div className="container">
          <SectionHeading eyebrow="Values" title="What guides every decision." />
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {about.values.map((v, i) => (
              <Reveal as="li" key={v.title} delay={(i % 3) * 0.08} className="rounded-2xl border border-border bg-card p-7">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gold/12 text-gold"><Icon name={v.icon} className="h-6 w-6" /></span>
                <h3 className="mt-5 text-xl font-semibold">{v.title}</h3>
                <p className="mt-2 text-muted-foreground">{v.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
      <section className="section">
        <div className="container max-w-3xl">
          <SectionHeading eyebrow="Founder’s inspiration" title={about.inspiration.title} />
          {about.inspiration.body.map((p) => <Reveal key={p}><p className="lead mb-6">{p}</p></Reveal>)}
        </div>
      </section>
      <section className="section">
        <div className="container grid items-center gap-10 md:grid-cols-2">
          <Reveal className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-3xl shadow-glow">
            <Image src={about.memorial.image} alt={`Memorial plaque of ${about.memorial.name}`} fill sizes="(min-width:768px) 24rem, 90vw" className="object-cover" />
          </Reveal>
          <Reveal>
            <p className="eyebrow">In loving memory</p>
            <h2 className="section-title">{about.memorial.name}</h2>
            <p className="mt-3 font-display text-xl text-gold">{about.memorial.years}</p>
            <p className="lead mt-5">{about.memorial.text}</p>
          </Reveal>
        </div>
      </section>
      <section className="section bg-muted/60">
        <div className="container">
          <SectionHeading eyebrow="Our journey" title="Milestones" align="center" />
          <Timeline items={about.timeline} />
        </div>
      </section>
      <section className="section">
        <div className="container max-w-3xl">
          <SectionHeading eyebrow="FAQ" title="Questions, answered." />
          <div className="divide-y divide-border rounded-2xl border border-border bg-card">
            {faq.items.map((f) => (
              <details key={f.q} className="group p-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium">{f.q}<span aria-hidden className="text-gold transition group-open:rotate-45">+</span></summary>
                <p className="mt-3 text-muted-foreground">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
      <JsonLd data={faqSchema} />
    </>
  );
}
