import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/shared/reveal";
import { site } from "@/lib/site";

export function CtaBand() {
  return (
    <section className="section">
      <div className="container">
        <Reveal className="relative overflow-hidden rounded-[2rem] bg-navy-950 px-6 py-16 text-center text-white md:px-16 md:py-24">
          <div aria-hidden className="absolute inset-0 bg-[radial-gradient(60%_90%_at_50%_0%,hsl(42_70%_62%/.25),transparent),radial-gradient(40%_60%_at_100%_100%,hsl(28_88%_55%/.15),transparent)]" />
          <div className="relative">
            <p className="font-hindi text-xl text-gold-soft">{site.taglineHi}</p>
            <h2 className="mx-auto mt-4 max-w-3xl text-3xl font-semibold md:text-5xl">Be part of the next act of kindness.</h2>
            <p className="mx-auto mt-5 max-w-xl text-white/70">Volunteers make every wedding, every blanket and every roof possible. Join us.</p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <ButtonLink href="/contact#volunteer" variant="gold" size="lg">Become a Volunteer</ButtonLink>
              <ButtonLink href="/contact" variant="glass" size="lg">Get in touch</ButtonLink>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
