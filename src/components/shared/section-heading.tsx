import { cn } from "@/utils/cn";
import { Reveal } from "./reveal";

export function SectionHeading({ eyebrow, title, lead, align = "left", className, light }: { eyebrow?: string; title: React.ReactNode; lead?: React.ReactNode; align?: "left" | "center"; className?: string; light?: boolean }) {
  return (
    <Reveal className={cn("mb-12 max-w-3xl md:mb-16", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && <p className={cn("eyebrow", align === "center" && "justify-center")}>{eyebrow}</p>}
      <h2 className={cn("section-title", light && "text-white")}>{title}</h2>
      {lead && <p className={cn("lead mt-5", light && "text-white/75")}>{lead}</p>}
    </Reveal>
  );
}
