"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowUpRight, Github } from "lucide-react";
import { ProjectDialog } from "@/components/project-dialog";

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [isHovered, setIsHovered] = useState(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  return (
    <>
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 50 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
        transition={{ duration: 0.5, delay: index * 0.1 }}
        className="relative"
      >
        <div className={`grid md:grid-cols-2 gap-8 items-center ${index % 2 === 1 ? "md:flex-row-reverse" : ""}`}>
          <div
            className={`order-2 ${index % 2 === 1 ? "md:order-1" : "md:order-2"}`}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onClick={() => setIsDialogOpen(true)}
          >
            <div className="relative overflow-hidden rounded-xl border border-white/10 aspect-video cursor-pointer">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-purple-500/20 z-10"></div>
              <Image
                src={project.images[0] || "/images/placeholder.svg"}
                alt={project.title}
                width={800}
                height={600}
                className="object-cover w-full h-full transition-transform duration-500 ease-out"
                style={{
                  transform: isHovered ? "scale(1.05)" : "scale(1)",
                }}
              />
              <div className="absolute inset-0 bg-black/50 opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-center justify-center z-20">
                <div className="flex gap-4">
                  <Button>
                    View Details
                  </Button>
                </div>
              </div>
            </div>
          </div>

          <div className={`order-1 ${index % 2 === 1 ? "md:order-2" : "md:order-1"}`}>
            <div className="flex flex-col gap-4">
              <h3 className="text-2xl font-bold">{project.title}</h3>
              <p className="text-gray-300">{project.description}</p>
              <div className="flex flex-wrap gap-2 mt-2">
                {project.tags.map((tag) => (
                  <Badge key={tag}>
                    {tag}
                  </Badge>
                ))}
              </div>
              <div className="flex gap-4 mt-4">
                <Button
                  size="sm"
                  onClick={() => setIsDialogOpen(true)}
                >
                  View Details
                </Button>
                {project.github && (
                  <Button
                    asChild
                    size="sm"
                    variant="outline"
                  >
                    <Link href={project.github} target="_blank" rel="noopener noreferrer">
                      <Github />
                      View Code
                    </Link>
                  </Button>
                )}
                {project.link && (
                  <Button
                    asChild
                    size="sm"
                    variant="outline"
                  >
                    <Link href={project.link} target="_blank" rel="noopener noreferrer">
                      Visit
                      <ArrowUpRight/>
                    </Link>
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      <ProjectDialog project={project} isOpen={isDialogOpen} onClose={() => setIsDialogOpen(false)} />
    </>
  );
}