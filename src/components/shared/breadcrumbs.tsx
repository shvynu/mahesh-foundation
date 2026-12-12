import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { JsonLd } from "./json-ld";
import { breadcrumbSchema } from "@/lib/schema";

export function Breadcrumbs({ items, className = "" }: { items: { name: string; href: string }[]; className?: string }) {
  const all = [{ name: "Home", href: "/" }, ...items];
  return (
    <nav aria-label="Breadcrumb" className={className}>
      <JsonLd data={breadcrumbSchema(all)} />
      <ol className="flex flex-wrap items-center gap-1.5 text-sm opacity-80">
        {all.map((it, i) => (
          <li key={it.href} className="flex items-center gap-1.5">
            {i > 0 && <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />}
            {i === all.length - 1 ? <span aria-current="page">{it.name}</span> : <Link href={it.href} className="hover:text-gold">{it.name}</Link>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
