import { cn } from "@/lib/utils";
import { TechBadgeProps } from "@/types/tech-badge";

const categoryStyles: Record<string, string> = { frontend: "border-primary/40 bg-primary/10 text-primary", backend: "border-sky-400/40 bg-sky-400/10 text-sky-300", programming: "border-violet-400/40 bg-violet-400/10 text-violet-300", data: "border-emerald-400/40 bg-emerald-400/10 text-emerald-300", tools: "border-amber-400/40 bg-amber-400/10 text-amber-300", deployment: "border-cyan-400/40 bg-cyan-400/10 text-cyan-300", default: "border-border bg-muted text-muted-foreground" };

export function TechBadge({ name, category }: TechBadgeProps) {
  return <div className={cn("rounded-lg border px-4 py-3 transition-colors hover:bg-muted", categoryStyles[category] || categoryStyles.default)}><p className="font-medium">{name}</p><p className="mt-1 text-xs capitalize opacity-75">{category}</p></div>;
}
