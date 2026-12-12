"use client";
import { Button } from "@/components/ui/button";

/** Route-level error boundary (shown for runtime/500 errors inside the layout). */
export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <section className="flex min-h-[85vh] flex-col items-center justify-center bg-navy-950 px-6 text-center text-white">
      <p className="font-display text-8xl text-gold md:text-9xl">500</p>
      <h1 className="mt-4 text-3xl font-semibold md:text-4xl">Something went wrong</h1>
      <p className="mt-3 max-w-md text-white/70">We’re sorry - please try again.{error.digest && <span className="mt-2 block text-xs text-white/40">Ref: {error.digest}</span>}</p>
      <Button variant="gold" className="mt-8" onClick={reset}>Try again</Button>
    </section>
  );
}
