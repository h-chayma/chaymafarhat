"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { WorkProjectCard } from "@/components/work-project-card";
import { projects } from "@/data/projects";
import { CATEGORIES } from "@/constants/categories";
import { PageWrapper } from "@/components/page-wrapper";
import { PageHeader } from "@/components/page-header";

export default function WorkPage() {
  const [filter, setFilter] = useState<(typeof CATEGORIES)[number]>("all");

  const filteredProjects = (filter === "all"
    ? projects
    : projects.filter((project) => project.category === filter)
  ).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <PageWrapper>
      <PageHeader
        badge="My Work"
        title="Featured Projects"
        subtitle="A showcase of my recent work. Each project represents a unique challenge and solution."
      />

      <div className="flex justify-center mb-12">
        <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-2 p-1 text-muted-foreground bg-muted rounded-full">
          {CATEGORIES.map((category) => (
            <Button
              key={category}
              onClick={() => setFilter(category)}
              variant={filter === category ? "default" : "ghost"}
              aria-pressed={filter === category}
              className="capitalize"
            >
              {category}
            </Button>
          ))}
        </div>
      </div>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {filteredProjects.map((project, index) => (
          <WorkProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>
    </PageWrapper>
  );
}
