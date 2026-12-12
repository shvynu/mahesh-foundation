import Image from "next/image";
import { PrintButton } from "@/components/shared/print-button";
import founder from "@/content/founder.json";
import { site } from "@/lib/site";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({ title: "Founder profile (printable)", description: founder.summary, path: "/founder/profile", noindex: true });

/** Print-optimised profile. "Download" = browser Print → Save as PDF; keeps the file always in sync with founder.json. */
export default function FounderProfilePage() {
  return (
    <article className="container max-w-3xl pb-20 pt-28 md:pt-32">
      <div className="no-print mb-8 flex items-center justify-between gap-4"><p className="text-sm text-muted-foreground">Choose “Save as PDF” in the print dialog.</p><PrintButton /></div>
      <header className="flex flex-col gap-6 border-b border-border pb-8 sm:flex-row sm:items-center">
        <Image src={founder.portrait} alt={founder.name} width={200} height={220} className="h-48 w-44 rounded-2xl object-cover" />
        <div>
          <p className="text-xs uppercase tracking-widest text-gold">{site.name}</p>
          <h1 className="mt-1 text-4xl font-semibold">{founder.name}</h1>
          <p className="mt-2 text-muted-foreground">{founder.role}</p>
        </div>
      </header>
      <section className="mt-8 space-y-4">{founder.biography.map((p) => <p key={p} className="leading-relaxed">{p}</p>)}</section>
      <section className="mt-10"><h2 className="text-2xl font-semibold">Achievements</h2><ul className="mt-3 list-disc space-y-2 pl-5">{founder.achievements.map((a) => <li key={a.title}><strong>{a.title}.</strong> {a.text}</li>)}</ul></section>
      <section className="mt-10"><h2 className="text-2xl font-semibold">Vision</h2><ul className="mt-3 list-disc space-y-2 pl-5">{founder.vision.map((a) => <li key={a.title}><strong>{a.title}.</strong> {a.text}</li>)}</ul></section>
    </article>
  );
}
