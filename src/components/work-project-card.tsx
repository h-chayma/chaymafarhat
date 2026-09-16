"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { ProjectDialog } from "@/components/project-dialog";
import { Project } from "@/types/project";

export function WorkProjectCard({ project, index }: { project: Project; index: number }) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  return <>
    <button type="button" className="group block w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background" onClick={() => setIsDialogOpen(true)} aria-label={`View details for ${project.title}`}>
      <Card className="h-full overflow-hidden bg-card p-0 transition-colors group-hover:border-primary/50">
        <div className="relative aspect-[16/10] overflow-hidden bg-muted"><Image src={project.images[0] || "/images/not-found.webp"} alt={project.title} fill className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" priority={index < 3} /><span className="absolute right-4 top-4 inline-flex size-9 items-center justify-center rounded-full border border-white/20 bg-background/80 text-foreground backdrop-blur-sm transition-colors group-hover:bg-primary group-hover:text-primary-foreground"><ArrowUpRight className="size-4" /></span></div>
        <CardContent className="flex flex-col gap-4 p-6"><div><p className="text-xs uppercase tracking-[0.18em] text-primary">{project.category}</p><h2 className="mt-2 text-xl font-semibold tracking-tight">{project.title}</h2></div><p className="line-clamp-2 text-sm leading-6 text-muted-foreground">{project.description}</p><div className="mt-auto flex flex-wrap gap-2">{project.tags.slice(0, 3).map((tag) => <Badge key={tag} variant="secondary">{tag}</Badge>)}</div></CardContent>
      </Card>
    </button>
    <ProjectDialog project={project} isOpen={isDialogOpen} onClose={() => setIsDialogOpen(false)} />
  </>;
}
