import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import media from "@/content/media.json";
import { formatDate } from "@/lib/utils";

export function PressStrip() {
  return (
    <section className="section bg-muted/60">
      <div className="container">
        <SectionHeading eyebrow="In the news" title="Reported by the region’s leading newspapers." />
        <div className="grid gap-6 md:grid-cols-2">
          {media.press.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.1}>
              <Link href="/media" className="group flex h-full gap-5 rounded-3xl border border-border bg-card p-5 shadow-soft transition hover:shadow-glow">
                <div className="relative h-40 w-28 shrink-0 overflow-hidden rounded-xl bg-muted sm:h-48 sm:w-36"><Image src={p.image} alt={`${p.outlet} newspaper clipping`} fill sizes="9rem" className="object-cover object-top" /></div>
                <div className="flex flex-col">
                  <p className="text-xs font-semibold uppercase tracking-widest text-gold">{p.outlet} · {formatDate(p.date)}</p>
                  <h3 className="mt-2 text-lg font-semibold leading-snug">{p.headline}</h3>
                  <span className="mt-auto inline-flex items-center gap-1 pt-3 text-sm text-gold">Read coverage <ArrowUpRight className="h-4 w-4" aria-hidden /></span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
