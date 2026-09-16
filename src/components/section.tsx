import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Section({ children, className }: { children: ReactNode; className?: string }) {
  return <section className={cn("py-20 md:py-28", className)}><div className="container-shell">{children}</div></section>;
}

export function SectionHeading({ eyebrow, title, description }: { eyebrow?: string; title: string; description?: string }) {
  return <div className="max-w-2xl"><>{eyebrow && <p className="eyebrow">{eyebrow}</p>}</><h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-5xl">{title}</h2>{description && <p className="mt-5 max-w-xl leading-7 text-muted-foreground">{description}</p>}</div>;
}
