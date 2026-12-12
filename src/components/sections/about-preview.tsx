import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/shared/icon";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import about from "@/content/about.json";

export function AboutPreview() {
  return (
    <section id="about-preview" className="section">
      <div className="container">
        <SectionHeading eyebrow="About the Foundation" title="Service as a way of life, in memory of a father’s dream." lead={about.intro} />
        <div className="grid gap-6 md:grid-cols-2">
          {[["Our Mission", about.mission], ["Our Vision", about.vision]].map(([t, body], i) => (
            <Reveal key={t} delay={i * 0.1} className="rounded-3xl border border-border bg-card p-8 shadow-soft md:p-10">
              <h3 className="text-2xl font-semibold text-gold">{t}</h3>
              <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{body}</p>
            </Reveal>
          ))}
        </div>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {about.values.map((v, i) => (
            <Reveal as="li" key={v.title} delay={i * 0.05} className="flex gap-4 rounded-2xl p-5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gold/12 text-gold"><Icon name={v.icon} className="h-5 w-5" /></span>
              <span><span className="block font-semibold">{v.title}</span><span className="text-sm text-muted-foreground">{v.text}</span></span>
            </Reveal>
          ))}
        </ul>
        <Reveal className="mt-10"><ButtonLink href="/about" variant="outline">Read our story</ButtonLink></Reveal>
      </div>
    </section>
  );
}
