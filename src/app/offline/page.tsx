import { WifiOff } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({ title: "You are offline", description: "No internet connection.", path: "/offline", noindex: true });

export default function OfflinePage() {
  return (
    <section className="flex min-h-[80vh] flex-col items-center justify-center bg-navy-950 px-6 text-center text-white">
      <WifiOff className="h-12 w-12 text-gold" aria-hidden />
      <h1 className="mt-6 text-4xl font-semibold">You’re offline</h1>
      <p className="mt-3 max-w-md text-white/70">Check your connection. Pages you have already visited may still open.</p>
      <ButtonLink href="/" variant="gold" className="mt-8">Try again</ButtonLink>
    </section>
  );
}
