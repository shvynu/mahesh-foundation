import type { Variants } from "framer-motion";

/** Shared Framer Motion variants - keep motion subtle and consistent. */
export const ease = [0.22, 1, 0.36, 1] as const;

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
};
export const fadeIn: Variants = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.8, ease } } };
export const stagger: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } };
