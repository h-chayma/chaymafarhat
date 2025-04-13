"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Github } from "lucide-react";

export default function ProjectCard({ project, index }: { project: Project; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [isHovered, setIsHovered] = useState(false);

  return (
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
        >
          <div className="relative overflow-hidden rounded-xl border border-white/10 aspect-video">
            <div className="absolute inset-0 bg-gradient-to-tr from-pink-500/20 to-purple-500/20 z-10" />
            <Image
              src={project.image || "/placeholder.svg"}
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
                <Button
                  asChild
                  size="sm"
                  className="bg-pink-500 hover:bg-pink-600 text-white rounded-full"
                >
                  <Link
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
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
                  <Link
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Github className="h-4 w-4 mr-2" />
                    Code
                  </Link>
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
                <Badge
                  key={tag}
                  className="bg-pink-500/10 text-pink-400 hover:bg-pink-500/20 border-none"
                >
                  {tag}
                </Badge>
              ))}
            </div>
            <div className="flex gap-4 mt-4">
              <Button
                asChild
                size="sm"
                className="bg-pink-500 hover:bg-pink-600 text-white rounded-full"
              >
                <Link
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ExternalLink className="h-4 w-4 mr-2" />
                  Visit Site
                </Link>
              </Button>
              <Button
                asChild
                size="sm"
                variant="outline"
                className="border-pink-500/20 text-white hover:bg-pink-500/10 rounded-full"
              >
                <Link
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Github className="h-4 w-4 mr-2" />
                  View Code
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}