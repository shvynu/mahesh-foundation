import { ButtonLink } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="flex min-h-[85vh] flex-col items-center justify-center bg-navy-950 px-6 text-center text-white">
      <p className="font-display text-8xl text-gold md:text-9xl">404</p>
      <h1 className="mt-4 text-3xl font-semibold md:text-4xl">This page could not be found</h1>
      <p className="mt-3 max-w-md text-white/70">It may have moved, or the address may be mistyped.</p>
      <div className="mt-8 flex gap-3"><ButtonLink href="/" variant="gold">Back to home</ButtonLink><ButtonLink href="/gallery" variant="glass">Browse gallery</ButtonLink></div>
    </section>
  );
}
