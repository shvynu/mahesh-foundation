"use client";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ButtonLink } from "@/components/ui/button";
import { useLockBodyScroll } from "@/hooks/use-lock-body-scroll";
import { navigation, site } from "@/lib/site";
import { cn } from "@/utils/cn";
import { SearchButton, type SearchEntry } from "./search-dialog";
import { ThemeToggle } from "./theme-toggle";

/** Sticky header. Transparent over the dark page heroes, solid + blurred once scrolled. */
export function Header({ searchIndex }: { searchIndex: SearchEntry[] }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  useLockBodyScroll(open);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); toggle.current?.focus(); } };
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [open]);

  const solid = scrolled || open;
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className={cn("fixed inset-x-0 top-0 z-50 transition-all duration-500", solid ? "border-b border-border bg-background/85 text-foreground backdrop-blur-xl" : "text-white")}>
      <div className="container flex h-16 items-center justify-between gap-4 md:h-20">
        <Link href="/" className="flex items-center gap-3" aria-label={`${site.name} - home`}>
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/60 bg-navy-900 font-display text-lg text-gold-soft">M</span>
          <span className="hidden leading-tight sm:block">
            <span className="block font-display text-[17px] font-semibold">{site.shortName}</span>
            <span className="block text-[10px] uppercase tracking-[.25em] opacity-70">Chhattisgarh</span>
          </span>
        </Link>

        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex items-center gap-1">
            {navigation.main.map((n) => (
              <li key={n.href}>
                <Link href={n.href} aria-current={isActive(n.href) ? "page" : undefined} className={cn("relative rounded-full px-3.5 py-2 text-sm font-medium opacity-85 transition hover:opacity-100", isActive(n.href) && "opacity-100 after:absolute after:inset-x-3.5 after:-bottom-0.5 after:h-px after:bg-gold")}>
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1">
          <SearchButton index={searchIndex} />
          <ThemeToggle />
          <ButtonLink href="/donate" variant="gold" size="sm" className="ml-2 hidden sm:inline-flex">Donate</ButtonLink>
          <button ref={toggle} type="button" className="ml-1 flex h-10 w-10 items-center justify-center rounded-full hover:bg-current/10 xl:hidden" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="mobile-nav" aria-label={open ? "Close menu" : "Open menu"}>
            {open ? <X className="h-5 w-5" aria-hidden /> : <Menu className="h-5 w-5" aria-hidden />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav id="mobile-nav" aria-label="Mobile" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "calc(100dvh - 4rem)" }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.35 }} className="overflow-y-auto border-t border-border bg-background text-foreground xl:hidden">
            <ul className="container flex flex-col py-6">
              {navigation.main.map((n, i) => (
                <motion.li key={n.href} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 * i }}>
                  <Link href={n.href} aria-current={isActive(n.href) ? "page" : undefined} className={cn("block border-b border-border py-4 font-display text-2xl", isActive(n.href) && "text-gold")}>{n.label}</Link>
                </motion.li>
              ))}
              <li className="pt-6"><ButtonLink href="/donate" variant="gold" className="w-full">Donate</ButtonLink></li>
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
