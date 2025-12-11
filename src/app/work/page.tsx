"use client";

import { type JSX, useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { TextGenerateEffect } from "@/components/ui/text-generate-effect";
import { WorkProjectCard } from "@/components/work-project-card";
import { Badge } from "@/components/ui/badge";
import { projects } from "@/data/projects";

export default function WorkPage(): JSX.Element {
  const [filter, setFilter] = useState<"all" | "web" | "mobile" | "api">("all");

  const filteredProjects = (filter === "all"
    ? projects
    : projects.filter((project) => project.category === filter)
  ).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <div className="min-h-screen pt-24 pb-16 relative">
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center text-center space-y-4 mb-12"
          >
            <Badge className="px-3 py-1 mb-4 text-sm">
              My Work
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-b from-foreground to-muted-foreground">
              Featured Projects
            </h1>
            <div className="max-w-[600px]">
              <TextGenerateEffect
                words="A showcase of my recent work. Each project represents a unique challenge and solution."
              />
            </div>
          </motion.div>

          <div className="flex justify-center mb-12">
            <div className="flex flex-wrap gap-2 p-1 text-muted-foreground bg-muted-foreground/10 rounded-full">
              {(["all", "web", "mobile", "api"] as const).map((category) => (
                <Button
                  key={category}
                  onClick={() => setFilter(category)}
                  variant={`${filter === category ? "default" : "ghost"}`}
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
        </div>
      </div>
    </div>
  );
}