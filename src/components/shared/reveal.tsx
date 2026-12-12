"use client";
import { motion } from "framer-motion";
import { fadeUp } from "@/animations/variants";

/** Scroll-reveal wrapper. Fades & lifts children once as they enter the viewport. */
export function Reveal({ children, className, delay = 0, as = "div" }: { children: React.ReactNode; className?: string; delay?: number; as?: "div" | "li" | "section" | "article" }) {
  const M = motion[as];
  return (
    <M className={className} variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }} transition={{ delay }}>
      {children}
    </M>
  );
}
