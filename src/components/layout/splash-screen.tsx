import { site } from "@/lib/site";

/**
 * CSS-only loading screen: no JS, no hydration flash. Fades out ~1s after paint
 * (see `splash-out` in tailwind.config.ts) and ignores pointer events throughout.
 */
export function SplashScreen() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[100] flex animate-splash-out flex-col items-center justify-center gap-6 bg-navy-950 text-white motion-reduce:hidden">
      <p className="font-display text-3xl tracking-wide md:text-4xl">{site.shortName}</p>
      <p className="font-hindi text-gold">{site.taglineHi}</p>
      <div className="h-px w-40 origin-left animate-splash-bar bg-gold" />
    </div>
  );
}
