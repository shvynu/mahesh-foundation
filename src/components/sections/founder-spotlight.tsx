import Image from "next/image";
import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/shared/reveal";
import founder from "@/content/founder.json";

export function FounderSpotlight() {
  return (
    <section className="section relative overflow-hidden bg-navy-950 text-white">
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(50%_70%_at_0%_50%,hsl(28_88%_55%/.14),transparent)]" />
      <div className="container relative grid items-center gap-12 md:grid-cols-12">
        <Reveal className="md:col-span-5">
          <div className="relative mx-auto aspect-[4/4.4] max-w-md">
            <div aria-hidden className="absolute -inset-3 rounded-[2rem] border border-gold/40" />
            <Image src={founder.portrait} alt={`Portrait of ${founder.name}`} fill sizes="(min-width:768px) 40vw, 90vw" className="rounded-[1.75rem] object-cover" />
          </div>
        </Reveal>
        <Reveal className="md:col-span-7">
          <p className="eyebrow">Our Founder</p>
          <h2 className="section-title">{founder.name}</h2>
          <blockquote className="mt-6 border-l-2 border-gold pl-6 font-display text-2xl leading-snug text-white/90 md:text-3xl">“{founder.quotes[0].text}”</blockquote>
          <p className="mt-2 pl-6 text-sm text-white/50">{founder.quotes[0].source}</p>
          <p className="mt-8 max-w-xl text-lg text-white/75">{founder.summary}</p>
          <ButtonLink href="/founder" variant="gold" className="mt-8">Meet the founder</ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}
