import { Breadcrumbs } from "./breadcrumbs";

/** Inner-page banner: deep-blue gradient with a subtle gold glow. */
export function PageHero({ eyebrow, title, lead, crumbs, children }: { eyebrow?: string; title: string; lead?: string; crumbs: { name: string; href: string }[]; children?: React.ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-navy-950 pb-16 pt-32 text-white md:pb-24 md:pt-40">
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(60%_80%_at_85%_0%,hsl(42_70%_62%/.22),transparent),radial-gradient(40%_60%_at_0%_100%,hsl(28_88%_55%/.10),transparent)]" />
      <div className="container relative">
        <Breadcrumbs items={crumbs} className="mb-8" />
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1 className="max-w-4xl text-4xl font-semibold leading-[1.08] md:text-6xl">{title}</h1>
        {lead && <p className="mt-6 max-w-2xl text-lg text-white/75 md:text-xl">{lead}</p>}
        {children}
      </div>
    </section>
  );
}
