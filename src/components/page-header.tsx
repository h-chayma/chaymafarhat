import { Badge } from "./ui/badge";
import { TextGenerateEffect } from "./ui/text-generate-effect";
import { Reveal } from "./reveal";

interface PageHeaderProps { title: string; subtitle: string; badge: string }

export function PageHeader({ title, subtitle, badge }: PageHeaderProps) {
  return (
    <Reveal>
      <header className="flex flex-col items-center gap-4 pb-12 text-center">
        <Badge className="px-3 py-1 text-sm">{badge}</Badge>
        <h1 className="text-4xl font-bold tracking-tight text-foreground md:text-5xl">{title}</h1>
        <div className="max-w-[600px]"><TextGenerateEffect words={subtitle} /></div>
      </header>
    </Reveal>
  );
}
