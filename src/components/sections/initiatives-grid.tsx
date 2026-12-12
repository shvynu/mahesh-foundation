import { InitiativeCard } from "@/components/shared/initiative-card";
import { Reveal } from "@/components/shared/reveal";
import type { Initiative } from "@/types";

export function InitiativesGrid({ items }: { items: Initiative[] }) {
  return (
    <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((i, idx) => <Reveal as="li" key={i.slug} delay={(idx % 3) * 0.08}><InitiativeCard i={i} priority={idx < 3} /></Reveal>)}
    </ul>
  );
}
