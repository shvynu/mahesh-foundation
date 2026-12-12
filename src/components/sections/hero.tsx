"use client";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import Image from "next/image";
import { useRef } from "react";
import { ButtonLink } from "@/components/ui/button";
import { Counter } from "@/components/shared/counter";
import { Icon } from "@/components/shared/icon";
import { site } from "@/lib/site";
import stats from "@/config/stats.json";

/** Cinematic full-screen hero. Background is an image or video (config/site.json → hero) with parallax. */
export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "22%"]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden bg-navy-950 text-white" aria-labelledby="hero-title">
      <motion.div style={{ y }} className="absolute inset-0 -top-10 -bottom-10">
        {site.hero.type === "video" ? (
          <video className="h-full w-full object-cover" src={site.hero.src} poster={site.hero.poster} autoPlay muted loop playsInline preload="metadata" aria-hidden />
        ) : (
          <Image src={site.hero.src} alt="" fill priority sizes="100vw" className="object-cover" />
        )}
      </motion.div>
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/70 to-navy-950/55" />
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(70%_60%_at_80%_10%,hsl(28_88%_55%/.16),transparent),radial-gradient(60%_50%_at_10%_90%,hsl(42_70%_62%/.12),transparent)]" />

      <motion.div style={{ opacity: fade }} className="container relative pb-10 pt-36 md:pb-14">
        <div className="max-w-4xl">
          <p style={{ animationDelay: "100ms" }} className="animate-fade-up eyebrow font-hindi !tracking-[.12em] !normal-case text-base">{site.taglineHi}</p>
          <h1 id="hero-title" style={{ animationDelay: "200ms" }} className="animate-fade-up text-balance text-5xl font-semibold leading-[1.02] sm:text-6xl md:text-8xl">
            Mahesh Foundation <span className="bg-gradient-to-r from-gold-soft to-gold bg-clip-text text-transparent">Chhattisgarh</span>
          </h1>
          <p style={{ animationDelay: "350ms" }} className="animate-fade-up mt-6 max-w-2xl text-lg leading-relaxed text-white/80 md:text-2xl">{site.heroSubheadline}</p>
          <div style={{ animationDelay: "500ms" }} className="animate-fade-up mt-10 flex flex-wrap gap-3">
            <ButtonLink href="/initiatives" variant="gold" size="lg">Explore Our Work <ArrowRight className="h-4 w-4" aria-hidden /></ButtonLink>
            <ButtonLink href="/contact#volunteer" variant="glass" size="lg">Become a Volunteer</ButtonLink>
            <ButtonLink href="/donate" variant="glass" size="lg">Donate</ButtonLink>
          </div>
        </div>

        <motion.dl initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9, duration: 0.8 }} className="glass mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-3xl md:mt-20 md:grid-cols-4">
          {stats.items.map((s) => (
            <div key={s.short} className="bg-navy-950/40 p-5 md:p-7">
              <dt className="order-2 mt-1 flex items-center gap-2 text-xs uppercase tracking-wider text-white/65"><Icon name={s.icon} className="h-4 w-4 text-gold-soft" />{s.short}</dt>
              <dd className="font-display text-4xl text-white md:text-5xl"><Counter value={s.value} suffix={s.suffix} /></dd>
            </div>
          ))}
        </motion.dl>
      </motion.div>
      <a href="#about-preview" aria-label="Scroll to content" className="absolute bottom-3 left-1/2 hidden -translate-x-1/2 text-white/50 hover:text-gold-soft md:block"><ChevronDown className="h-6 w-6 animate-bounce" /></a>
    </section>
  );
}
