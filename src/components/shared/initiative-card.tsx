import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { Initiative } from "@/types";
import { Icon } from "./icon";

export function InitiativeCard({ i, priority = false }: { i: Initiative; priority?: boolean }) {
  return (
    <Link href={`/initiatives/${i.slug}`} className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-soft transition duration-500 hover:-translate-y-1.5 hover:shadow-glow">
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image src={i.cover} alt="" fill priority={priority} sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-navy-950/60 to-transparent" />
        <Badge className="absolute left-4 top-4 border-white/30 bg-navy-950/60 text-white backdrop-blur">{i.status}</Badge>
        <span className="absolute bottom-4 right-4 flex h-12 w-12 items-center justify-center rounded-full bg-gold text-navy-950 shadow-lg"><Icon name={i.icon} className="h-5 w-5" /></span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-semibold">{i.title}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{i.tagline}</p>
        <span className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-gold">Learn more <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden /></span>
      </div>
    </Link>
  );
}
