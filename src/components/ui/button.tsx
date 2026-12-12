import Link from "next/link";
import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "@/utils/cn";

/** shadcn/ui-style button. Renders <Link> when `href` is given, otherwise <button>. */
export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-300 disabled:pointer-events-none disabled:opacity-50 active:scale-[.98]",
  {
    variants: {
      variant: {
        primary: "bg-primary text-primary-foreground shadow-soft hover:brightness-110",
        gold: "bg-gradient-to-b from-gold-soft to-gold text-navy-950 shadow-glow hover:brightness-105",
        outline: "border border-border bg-card/60 text-foreground hover:border-gold hover:text-gold",
        ghost: "text-foreground hover:bg-muted",
        glass: "glass text-white hover:bg-white/20",
      },
      size: { sm: "h-9 px-4 text-sm", md: "h-11 px-6 text-sm", lg: "h-13 px-8 text-base py-3.5" },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

type Props = VariantProps<typeof buttonVariants> & { className?: string };

export function Button({ variant, size, className, ...props }: Props & ComponentProps<"button">) {
  return <button className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}

export function ButtonLink({ variant, size, className, ...props }: Props & ComponentProps<typeof Link>) {
  return <Link className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}
