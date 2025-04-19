"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ProjectDialog } from "@/components/project-dialog";

export function WorkProjectCard({ project, index }: { project: Project, index: number }) {
    const [isDialogOpen, setIsDialogOpen] = useState(false);

    return (
        <>
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
            >
                <div
                    className="group relative bg-[#111] border border-white/10 rounded-xl overflow-hidden h-full flex flex-col cursor-pointer"
                    onClick={() => setIsDialogOpen(true)}
                >
                    <div className="relative h-48 overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-tr from-pink-500/20 to-purple-500/20 z-10"></div>
                        <Image
                            src={project.images[0] || "/placeholder.svg"}
                            alt={project.title}
                            width={400}
                            height={300}
                            className="object-cover w-full h-full transition-transform duration-500 ease-out group-hover:scale-110"
                            onError={(e) => {
                                const target = e.target as HTMLImageElement
                                target.src = "/placeholder.svg?height=400&width=600"
                            }}
                        />
                        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center z-20">
                            <div className="flex gap-4">
                                <Button size="sm" className="bg-pink-500 hover:bg-pink-600 text-white rounded-full">
                                    View Details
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

            <ProjectDialog project={project} isOpen={isDialogOpen} onClose={() => setIsDialogOpen(false)} />
        </>
    );
}