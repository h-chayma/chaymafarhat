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

interface ProjectDialogProps {
    project: Project | null;
    isOpen: boolean;
    onClose: () => void;
}

export function ProjectDialog({ project, isOpen, onClose }: ProjectDialogProps) {
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const isMobile = useMediaQuery("(max-width: 768px)");

    useEffect(() => {
        setCurrentImageIndex(0);
    }, [project]);

    if (!project) return null;

    const projectImages = [
        project.image,
        `/images/${project.title.toLowerCase()}-screenshot1.jpg`,
        `/images/${project.title.toLowerCase()}-screenshot2.jpg`,
        `/images/${project.title.toLowerCase()}-screenshot3.jpg`,
    ];

    const nextImage = () => {
        setCurrentImageIndex((prev) => (prev + 1) % projectImages.length);
    };

    const prevImage = () => {
        setCurrentImageIndex((prev) => (prev - 1 + projectImages.length) % projectImages.length);
    };

    const dialogContent = (
        <>
            <div className="relative overflow-hidden rounded-t-lg aspect-video bg-black">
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
                            src={projectImages[currentImageIndex] || "/placeholder.svg"}
                            alt={`${project.title} screenshot ${currentImageIndex + 1}`}
                            fill
                            className="object-contain"
                            priority
                            onError={(e) => {
                                const target = e.target as HTMLImageElement
                                target.src = "/placeholder.svg?height=600&width=800&text=Screenshot"
                            }}
                        />
                    </motion.div>
                </AnimatePresence>

                <div className="absolute inset-0 flex items-center justify-between p-4">
                    <Button
                        variant="ghost"
                        size="icon"
                        className="rounded-full bg-black/30 text-white hover:bg-black/50"
                        onClick={prevImage}
                    >
                        <ChevronLeft className="h-6 w-6" />
                        <span className="sr-only">Previous</span>
                    </Button>
                    <Button
                        variant="ghost"
                        size="icon"
                        className="rounded-full bg-black/30 text-white hover:bg-black/50"
                        onClick={nextImage}
                    >
                        <ChevronRight className="h-6 w-6" />
                        <span className="sr-only">Next</span>
                    </Button>
                </div>

                <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-1.5">
                    {projectImages.map((_, index) => (
                        <button
                            key={index}
                            className={`h-1.5 rounded-full transition-all ${index === currentImageIndex ? "w-6 bg-pink-500" : "w-1.5 bg-white/50"}`}
                            onClick={() => setCurrentImageIndex(index)}
                            aria-label={`Go to image ${index + 1}`}
                        />
                    ))}
                </div>
            </div>

            <div className="p-6 bg-[#0a0a0a]">
                <div className="flex justify-between items-start mb-4">
                    <h2 className="text-2xl font-bold">{project.title}</h2>
                    {!isMobile && (
                        <Button
                            variant="ghost"
                            size="icon"
                            className="text-gray-400 hover:text-white -mt-2 -mr-2"
                            onClick={onClose}
                        >
                            <X className="h-5 w-5" />
                            <span className="sr-only">Close</span>
                        </Button>
                    )}
                </div>

                <p className="text-gray-300 mb-6">{project.description}</p>

                <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map((tag) => (
                        <Badge key={tag} className="bg-pink-500/10 text-pink-400 hover:bg-pink-500/20 border-none">
                            {tag}
                        </Badge>
                    ))}
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                    {project.link && (
                        <Button asChild className="bg-pink-500 hover:bg-pink-600 text-white rounded-full">
                            <Link href={project.link} target="_blank" rel="noopener noreferrer">
                                <ExternalLink className="h-4 w-4 mr-2" />
                                Visit Project
                            </Link>
                        </Button>
                    )}
                    {project.github && (
                        <Button
                            asChild
                            variant="outline"
                            className="border-pink-500/20 text-white hover:bg-pink-500/10 rounded-full"
                        >
                            <Link href={project.github} target="_blank" rel="noopener noreferrer">
                                <Github className="h-4 w-4 mr-2" />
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
            <SheetContent side="bottom" className="p-0 bg-[#0a0a0a] border-t border-white/10 max-h-[90vh] overflow-auto">
                <SheetHeader className="sr-only">
                    <SheetTitle>{project.title}</SheetTitle>
                </SheetHeader>
                {dialogContent}
            </SheetContent>
        </Sheet>
    ) : (
        <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
            <DialogContent className="p-0 bg-[#0a0a0a] border border-white/10 max-w-3xl overflow-hidden">
                <DialogHeader className="sr-only">
                    <DialogTitle>{project.title}</DialogTitle>
                </DialogHeader>
                {dialogContent}
            </DialogContent>
        </Dialog>
    );
}