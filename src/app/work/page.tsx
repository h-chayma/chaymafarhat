"use client";

import { type JSX, useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Spotlight } from "@/components/ui/spotlight";
import { TextGenerateEffect } from "@/components/ui/text-generate-effect";
import { projects } from "@/data/data";
import { WorkProjectCard } from "@/components/work-project-card";

export default function WorkPage(): JSX.Element {
  const [filter, setFilter] = useState<"all" | "web" | "mobile" | "api">("all");

  const filteredProjects = (filter === "all"
    ? projects
    : projects.filter((project) => project.category === filter)
  ).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <div className="min-h-screen pt-24 pb-16 relative">
      <Spotlight className="-top-40 left-0 md:left-60 md:-top-20" fill="rgba(244, 114, 182, 0.15)" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center text-center space-y-4 mb-12"
          >
            <div className="inline-block rounded-full bg-pink-400/10 px-3 py-1 text-sm text-pink-400 mb-4">My Work</div>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-500">
              Featured Projects
            </h1>
            <div className="max-w-[600px]">
              <TextGenerateEffect
                words="A showcase of my recent work. Each project represents a unique challenge and solution."
                className="text-gray-400"
              />
            </div>
          </motion.div>

          <div className="flex justify-center mb-12">
            <div className="flex flex-wrap gap-2 p-1 bg-[#111] rounded-full">
              {(["all", "web", "mobile", "api"] as const).map((category) => (
                <Button
                  key={category}
                  onClick={() => setFilter(category)}
                  variant="ghost"
                  className={`rounded-full capitalize ${filter === category
                    ? "bg-pink-500 text-white hover:bg-pink-600"
                    : "text-gray-400 hover:text-white hover:bg-[#222]"
                    }`}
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