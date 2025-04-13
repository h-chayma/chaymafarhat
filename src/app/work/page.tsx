"use client";

import { JSX, useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Spotlight } from "@/components/ui/spotlight";
import { TextGenerateEffect } from "@/components/ui/text-generate-effect";
import { ExternalLink, Github } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function WorkPage(): JSX.Element {
  const [filter, setFilter] = useState<"all" | "web" | "creative" | "open-source">("all");

  const projects: Project[] = [
    {
      id: 1,
      title: "Nebula",
      description: "AI-powered design system with component generation and theme management",
      image: "/placeholder.svg?height=600&width=800",
      tags: ["Next.js", "TypeScript", "AI", "Design Systems"],
      category: "web",
      link: "https://example.com/nebula",
      github: "https://github.com/yourusername/nebula",
    },
    {
      id: 2,
      title: "Pulse",
      description: "Real-time analytics dashboard with customizable widgets and data visualization",
      image: "/placeholder.svg?height=600&width=800",
      tags: ["React", "D3.js", "WebSockets", "Firebase"],
      category: "web",
      link: "https://example.com/pulse",
      github: "https://github.com/yourusername/pulse",
    },
    {
      id: 3,
      title: "Quantum",
      description: "Next-gen e-commerce platform with AR product previews and AI recommendations",
      image: "/placeholder.svg?height=600&width=800",
      tags: ["Next.js", "Three.js", "Stripe", "Prisma"],
      category: "web",
      link: "https://example.com/quantum",
      github: "https://github.com/yourusername/quantum",
    },
    {
      id: 4,
      title: "Prism",
      description: "Creative portfolio template for designers and artists with 3D showcases",
      image: "/placeholder.svg?height=600&width=800",
      tags: ["Three.js", "GSAP", "WebGL", "React"],
      category: "creative",
      link: "https://example.com/prism",
      github: "https://github.com/yourusername/prism",
    },
    {
      id: 5,
      title: "Echo",
      description: "AI-powered music generation app with collaborative features",
      image: "/placeholder.svg?height=600&width=800",
      tags: ["React", "Web Audio API", "TensorFlow.js", "Firebase"],
      category: "creative",
      link: "https://example.com/echo",
      github: "https://github.com/yourusername/echo",
    },
    {
      id: 6,
      title: "Nexus",
      description: "Open-source component library with accessibility and animations built-in",
      image: "/placeholder.svg?height=600&width=800",
      tags: ["React", "TypeScript", "Storybook", "Framer Motion"],
      category: "open-source",
      link: "https://example.com/nexus",
      github: "https://github.com/yourusername/nexus",
    },
  ];

  const filteredProjects = filter === "all" ? projects : projects.filter((project) => project.category === filter);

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
              {(["all", "web", "creative", "open-source"] as const).map((category) => (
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
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="group relative bg-[#111] border border-white/10 rounded-xl overflow-hidden h-full flex flex-col">
                  <div className="relative h-48 overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-tr from-pink-500/20 to-purple-500/20 z-10"></div>
                    <Image
                      src={project.image || "/placeholder.svg"}
                      alt={project.title}
                      width={400}
                      height={300}
                      className="object-cover w-full h-full transition-transform duration-500 ease-out group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center z-20">
                      <div className="flex gap-4">
                        <Button asChild size="sm" className="bg-pink-500 hover:bg-pink-600 text-white rounded-full">
                          <Link href={project.link} target="_blank" rel="noopener noreferrer">
                            <ExternalLink className="h-4 w-4 mr-2" />
                            Visit
                          </Link>
                        </Button>
                        <Button
                          asChild
                          size="sm"
                          variant="outline"
                          className="border-white/20 text-white hover:bg-white/10 rounded-full"
                        >
                          <Link href={project.github} target="_blank" rel="noopener noreferrer">
                            <Github className="h-4 w-4 mr-2" />
                            Code
                          </Link>
                        </Button>
                      </div>
                    </div>
                  </div>
                  <div className="p-6 flex flex-col flex-grow">
                    <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                    <p className="text-gray-400 mb-4 flex-grow">{project.description}</p>
                    <div className="flex flex-wrap gap-2 mt-auto">
                      {project.tags.map((tag) => (
                        <Badge key={tag} className="bg-pink-500/10 text-pink-400 hover:bg-pink-500/20 border-none">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}