"use client";
import { motion } from "framer-motion";
import { Check, Clock } from "lucide-react";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Icon } from "@/components/shared/icon";
import vision from "@/content/future-vision.json";
import { ease } from "@/animations/variants";

/** Animated roadmap. `limit` shows only the first N projects (home page teaser). */
export function FutureRoadmap({ limit }: { limit?: number }) {
  const list = limit ? vision.projects.slice(0, limit) : vision.projects;
  return (
    <ol className="relative space-y-8 before:absolute before:left-6 before:top-0 before:h-full before:w-px before:bg-gradient-to-b before:from-gold before:via-gold/30 before:to-transparent">
      {list.map((p, i) => {
        const done = p.status === "Completed";
        return (
          <motion.li key={p.id} initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.7, ease, delay: i * 0.05 }} className="relative pl-20">
            <span className={`absolute left-0 top-1 flex h-12 w-12 items-center justify-center rounded-full border-2 ${done ? "border-gold bg-gold text-navy-950" : "border-gold/50 bg-background text-gold"}`}>
              {done ? <Check className="h-5 w-5" aria-hidden /> : <Icon name={p.icon} className="h-5 w-5" />}
            </span>
            <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-soft md:flex">
              {"image" in p && p.image && <div className="relative aspect-[16/9] md:aspect-auto md:w-2/5"><Image src={p.image} alt="" fill sizes="(min-width:768px) 30vw, 90vw" className="object-cover" /></div>}
              <div className="p-6 md:p-8">
                <div className="mb-3 flex flex-wrap items-center gap-2">
                  <Badge>{p.phase}</Badge>
                  <span className={`inline-flex items-center gap-1 text-xs ${done ? "text-gold" : "text-muted-foreground"}`}>{!done && <Clock className="h-3.5 w-3.5" aria-hidden />}{p.status}</span>
                </div>
                <h3 className="text-xl font-semibold md:text-2xl">{p.title}</h3>
                <p className="mt-2 text-muted-foreground">{p.text}</p>
              </div>
            </div>
          </motion.li>
        );
      })}
    </ol>
  );
}
