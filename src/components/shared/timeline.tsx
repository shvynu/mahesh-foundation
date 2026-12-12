"use client";
import { motion } from "framer-motion";
import type { TimelineEntry } from "@/types";
import { ease } from "@/animations/variants";

/** Vertical animated timeline; alternates sides on desktop. */
export function Timeline({ items }: { items: TimelineEntry[] }) {
  return (
    <ol className="relative mx-auto max-w-4xl before:absolute before:left-4 before:top-2 before:h-[calc(100%-1rem)] before:w-px before:bg-gradient-to-b before:from-gold before:via-border before:to-transparent md:before:left-1/2">
      {items.map((it, i) => (
        <motion.li key={it.title} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.6, ease }} className="relative pb-12 pl-12 last:pb-0 md:w-1/2 md:pl-0 md:odd:pr-12 md:even:ml-auto md:even:pl-12">
          <span aria-hidden className={`absolute left-[9px] top-2 h-3.5 w-3.5 rounded-full border-2 border-gold bg-background md:left-auto ${i % 2 === 0 ? "md:-right-[7px]" : "md:-left-[7px]"}`} />
          <p className="text-xs font-semibold uppercase tracking-widest text-gold">{it.year}</p>
          <h3 className="mt-1 text-xl font-semibold">{it.title}</h3>
          <p className="mt-2 text-muted-foreground">{it.text}</p>
        </motion.li>
      ))}
    </ol>
  );
}
