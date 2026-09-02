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
    const [imageError, setImageError] = useState(false);

    const handleImageError = () => {
        setImageError(true);
    };

    return (
        <>
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
            >
                <Card
                    className="p-0 gap-0 bg-muted-foreground/10 overflow-hidden h-full flex flex-col cursor-pointer group"
                    onClick={() => setIsDialogOpen(true)}
                >
                    <div className="relative h-48 overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-secondary/20 z-10" />

                        {imageError ? (
                            <Image
                                src="/images/not-found.webp"
                                alt="Image not found"
                                fill
                                unoptimized
                                className="object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                            />
                        ) : (
                            <Image
                                src={project.images[0] || "/images/not-found.webp"}
                                alt={project.title}
                                fill
                                className="object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                                onError={handleImageError}
                                priority={index < 3}
                            />
                        )}

                        <div className="absolute inset-0 bg-background/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center z-20">
                            <Button>View Details</Button>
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
            </motion.div>

            <ProjectDialog project={project} isOpen={isDialogOpen} onClose={() => setIsDialogOpen(false)} />
        </>
    );
}