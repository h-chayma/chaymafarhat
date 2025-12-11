"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, ExternalLink, Github, X } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useMediaQuery } from "@/hooks/use-media-query";
import { ProjectDialogProps } from "@/types/project-dialog";

export function ProjectDialog({ project, isOpen, onClose }: ProjectDialogProps) {
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const [imageErrors, setImageErrors] = useState<Set<number>>(new Set());
    const isMobile = useMediaQuery("(max-width: 768px)");

    useEffect(() => {
        setCurrentImageIndex(0);
        setImageErrors(new Set());
    }, [project]);

    if (!project) return null;

    const projectImages = project.images;

    const handleImageError = (index: number) => {
        setImageErrors(prev => new Set(prev).add(index));
    };

    const getImageSrc = (index: number) => {
        if (imageErrors.has(index)) {
            return "/images/not-found.webp";
        }
        return projectImages[index] || "/images/not-found.webp";
    };

    const nextImage = () => {
        setCurrentImageIndex((prev) => (prev + 1) % projectImages.length);
    };

    const prevImage = () => {
        setCurrentImageIndex((prev) => (prev - 1 + projectImages.length) % projectImages.length);
    };

    const dialogContent = (
        <>
            <div className="relative overflow-hidden rounded-t-lg aspect-video">
                <AnimatePresence initial={false} custom={currentImageIndex}>
                    <motion.div
                        key={currentImageIndex}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="absolute inset-0"
                    >
                        <Image
                            src={getImageSrc(currentImageIndex)}
                            alt={`${project.title} screenshot ${currentImageIndex + 1}`}
                            fill
                            className="object-contain"
                            priority
                            onError={() => handleImageError(currentImageIndex)}
                        />
                    </motion.div>
                </AnimatePresence>

                <div className="absolute inset-0 flex items-center justify-between p-4">
                    <Button
                        variant="ghost"
                        size="icon"
                        className="rounded-full bg-background/30 text-foreground"
                        onClick={prevImage}
                        disabled={projectImages.length <= 1}
                    >
                        <ChevronLeft />
                        <span className="sr-only">Previous</span>
                    </Button>
                    <Button
                        variant="ghost"
                        size="icon"
                        className="rounded-full bg-background/30 text-foreground"
                        onClick={nextImage}
                        disabled={projectImages.length <= 1}
                    >
                        <ChevronRight />
                        <span className="sr-only">Next</span>
                    </Button>
                </div>

                {projectImages.length > 1 && (
                    <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-1">
                        {projectImages.map((_, index) => (
                            <button
                                key={index}
                                className={`h-1.5 rounded-full cursor-pointer transition-all ${index === currentImageIndex ? "w-6 bg-primary" : "w-1.5 bg-muted-foreground/50"}`}
                                onClick={() => setCurrentImageIndex(index)}
                                aria-label={`Go to image ${index + 1}`}
                            />
                        ))}
                    </div>
                )}
            </div>

            <div className="p-6 bg-card space-y-6">
                <h2 className="text-2xl font-bold">{project.title}</h2>
                <p className="text-muted">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                        <Badge key={tag}>
                            {tag}
                        </Badge>
                    ))}
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                    {project.link && (
                        <Button asChild>
                            <Link href={project.link} target="_blank" rel="noopener noreferrer">
                                <ExternalLink className="mr-2" />
                                Visit Project
                            </Link>
                        </Button>
                    )}
                    {project.github && (
                        <Button variant="outline" asChild>
                            <Link href={project.github} target="_blank" rel="noopener noreferrer">
                                <Github className="mr-2" />
                                View Code
                            </Link>
                        </Button>
                    )}
                </div>
            </div>
        </>
    );

    return isMobile ? (
        <Sheet open={isOpen} onOpenChange={(open) => !open && onClose()}>
            <SheetContent side="bottom" className="p-0 max-h-[90vh] overflow-auto">
                <SheetHeader className="sr-only">
                    <SheetTitle>{project.title}</SheetTitle>
                </SheetHeader>
                {dialogContent}
            </SheetContent>
        </Sheet>
    ) : (
        <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
            <DialogContent className="p-0 max-w-3xl overflow-hidden">
                <DialogHeader className="sr-only">
                    <DialogTitle>{project.title}</DialogTitle>
                </DialogHeader>
                {dialogContent}
            </DialogContent>
        </Dialog>
    );
}