"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ProjectDialog } from "@/components/project-dialog";
import { Project } from "@/types/project";

export function WorkProjectCard({ project, index }: { project: Project; index: number }) {
    const [isDialogOpen, setIsDialogOpen] = useState(false);

    return (
        <>
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
            >
                <button
                    type="button"
                    className="block w-full h-full rounded-xl text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                    onClick={() => setIsDialogOpen(true)}
                    aria-label={`View details for ${project.title}`}
                >
                <Card className="p-0 gap-0 bg-muted overflow-hidden h-full flex flex-col cursor-pointer group">
                    <div className="relative h-48 overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-secondary/20 z-10" />

                        <Image
                            src={project.images[0] || "/images/not-found.webp"}
                            alt={project.title}
                            fill
                            className="object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                            onError={(event) => { event.currentTarget.src = "/images/not-found.webp"; }}
                            priority={index < 3}
                        />

                        <div className="absolute inset-0 bg-background/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center z-20">
                            <span className="inline-flex h-9 items-center justify-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground">View Details</span>
                        </div>
                    </div>

                    <CardContent className="p-6 flex flex-col flex-grow space-y-4">
                        <CardHeader className="p-0">
                            <CardTitle className="text-xl">{project.title}</CardTitle>
                        </CardHeader>
                        <p className="text-muted-foreground flex-grow">{project.description}</p>
                        <div className="flex flex-wrap gap-2">
                            {project.tags.map((tag) => (
                                <Badge key={tag}>{tag}</Badge>
                            ))}
                        </div>
                    </CardContent>
                </Card>
                </button>
            </motion.div>

            <ProjectDialog project={project} isOpen={isDialogOpen} onClose={() => setIsDialogOpen(false)} />
        </>
    );
}
