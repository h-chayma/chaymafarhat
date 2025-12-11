"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, ExternalLink, Github, ZoomIn, ZoomOut } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useMediaQuery } from "@/hooks/use-media-query";
import { ProjectDialogProps } from "@/types/project-dialog";

export function ProjectDialog({ project, isOpen, onClose }: ProjectDialogProps) {
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const [imageErrors, setImageErrors] = useState<Set<number>>(new Set());
    const [isLoading, setIsLoading] = useState(true);
    const [zoomLevel, setZoomLevel] = useState(1);
    const [isDragging, setIsDragging] = useState(false);
    const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
    const [imagePosition, setImagePosition] = useState({ x: 0, y: 0 });
    const isMobile = useMediaQuery("(max-width: 768px)");

    useEffect(() => {
        if (isOpen && project) {
            setCurrentImageIndex(0);
            setImageErrors(new Set());
            setIsLoading(true);
            setZoomLevel(1);
            setImagePosition({ x: 0, y: 0 });
            
            project.images.forEach((src, index) => {
                const img = new window.Image();
                img.src = src;
                img.onload = () => {
                    if (index === 0) {
                        setIsLoading(false);
                    }
                };
                img.onerror = () => {
                    setImageErrors(prev => new Set(prev).add(index));
                };
            });
        }
    }, [isOpen, project]);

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
        setIsLoading(true);
        setZoomLevel(1);
        setImagePosition({ x: 0, y: 0 });
        setCurrentImageIndex((prev) => (prev + 1) % projectImages.length);
        setTimeout(() => setIsLoading(false), 300);
    };

    const prevImage = () => {
        setIsLoading(true);
        setZoomLevel(1);
        setImagePosition({ x: 0, y: 0 });
        setCurrentImageIndex((prev) => (prev - 1 + projectImages.length) % projectImages.length);
        setTimeout(() => setIsLoading(false), 300);
    };

    const handleZoomIn = () => {
        setZoomLevel(prev => Math.min(prev + 0.25, 3));
    };

    const handleZoomOut = () => {
        setZoomLevel(prev => Math.max(prev - 0.25, 1));
        if (zoomLevel <= 1.25) {
            setImagePosition({ x: 0, y: 0 });
        }
    };

    const handleResetZoom = () => {
        setZoomLevel(1);
        setImagePosition({ x: 0, y: 0 });
    };

    const handleMouseDown = (e: React.MouseEvent) => {
        if (zoomLevel > 1) {
            setIsDragging(true);
            setDragStart({ x: e.clientX - imagePosition.x, y: e.clientY - imagePosition.y });
        }
    };

    const handleMouseMove = (e: React.MouseEvent) => {
        if (isDragging) {
            setImagePosition({
                x: e.clientX - dragStart.x,
                y: e.clientY - dragStart.y
            });
        }
    };

    const handleMouseUp = () => {
        setIsDragging(false);
    };

    const handleTouchStart = (e: React.TouchEvent) => {
        if (zoomLevel > 1) {
            setIsDragging(true);
            const touch = e.touches[0];
            setDragStart({ 
                x: touch.clientX - imagePosition.x, 
                y: touch.clientY - imagePosition.y 
            });
        }
    };

    const handleTouchMove = (e: React.TouchEvent) => {
        if (isDragging) {
            const touch = e.touches[0];
            setImagePosition({
                x: touch.clientX - dragStart.x,
                y: touch.clientY - dragStart.y
            });
        }
    };

    const handleWheel = (e: React.WheelEvent) => {
        if (e.ctrlKey || e.metaKey) {
            e.preventDefault();
            if (e.deltaY < 0) {
                handleZoomIn();
            } else {
                handleZoomOut();
            }
        }
    };

    const dialogContent = (
        <>
            <div 
                className="relative overflow-hidden rounded-t-lg aspect-video bg-black"
                onMouseDown={handleMouseDown}
                onMouseMove={handleMouseMove}
                onMouseUp={handleMouseUp}
                onMouseLeave={handleMouseUp}
                onTouchStart={handleTouchStart}
                onTouchMove={handleTouchMove}
                onTouchEnd={handleMouseUp}
                onWheel={handleWheel}
                style={{ cursor: zoomLevel > 1 ? (isDragging ? 'grabbing' : 'grab') : 'default' }}
            >
                {isLoading && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/50 z-30">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
                    </div>
                )}
                
                <AnimatePresence initial={false} custom={currentImageIndex}>
                    <motion.div
                        key={currentImageIndex}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: isLoading ? 0.5 : 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="absolute inset-0"
                        style={{
                            transform: `scale(${zoomLevel}) translate(${imagePosition.x}px, ${imagePosition.y}px)`,
                            transition: isDragging ? 'none' : 'transform 0.2s ease'
                        }}
                    >
                        <Image
                            src={getImageSrc(currentImageIndex)}
                            alt={`${project.title} screenshot ${currentImageIndex + 1}`}
                            fill
                            className="object-contain"
                            priority
                            onLoad={() => setIsLoading(false)}
                            onError={() => handleImageError(currentImageIndex)}
                        />
                    </motion.div>
                </AnimatePresence>

                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
                    <Button
                        variant="ghost"
                        size="icon"
                        className="rounded-full bg-background/80 text-foreground hover:bg-background"
                        onClick={prevImage}
                        disabled={projectImages.length <= 1}
                    >
                        <ChevronLeft />
                        <span className="sr-only">Previous</span>
                    </Button>
                    
                    <div className="flex items-center gap-1 bg-background/80 rounded-full px-1">
                        <Button
                            variant="ghost"
                            size="icon"
                            className="rounded-full h-8 w-8 text-foreground hover:bg-background/50"
                            onClick={handleZoomOut}
                            disabled={zoomLevel <= 1}
                        >
                            <ZoomOut className="h-4 w-4" />
                            <span className="sr-only">Zoom Out</span>
                        </Button>
                        
                        <Button
                            variant="ghost"
                            size="sm"
                            className="h-8 px-3 text-xs text-foreground hover:bg-background/50"
                            onClick={handleResetZoom}
                        >
                            {Math.round(zoomLevel * 100)}%
                        </Button>
                        
                        <Button
                            variant="ghost"
                            size="icon"
                            className="rounded-full h-8 w-8 text-foreground hover:bg-background/50"
                            onClick={handleZoomIn}
                            disabled={zoomLevel >= 3}
                        >
                            <ZoomIn className="h-4 w-4" />
                            <span className="sr-only">Zoom In</span>
                        </Button>
                    </div>
                    
                    <Button
                        variant="ghost"
                        size="icon"
                        className="rounded-full bg-background/80 text-foreground hover:bg-background"
                        onClick={nextImage}
                        disabled={projectImages.length <= 1}
                    >
                        <ChevronRight className="h-5 w-5" />
                        <span className="sr-only">Next</span>
                    </Button>
                </div>

                {projectImages.length > 1 && (
                    <div className="absolute top-4 left-4 bg-background/80 text-foreground text-sm px-3 py-1 rounded-full">
                        {currentImageIndex + 1} / {projectImages.length}
                    </div>
                )}

                {projectImages.length > 1 && (
                    <div className="absolute bottom-16 left-0 right-0 flex justify-center gap-1">
                        {projectImages.map((_, index) => (
                            <button
                                key={index}
                                className={`h-1.5 rounded-full cursor-pointer transition-all ${index === currentImageIndex ? "w-6 bg-primary" : "w-1.5 bg-muted-foreground/50"}`}
                                onClick={() => {
                                    setIsLoading(true);
                                    setZoomLevel(1);
                                    setImagePosition({ x: 0, y: 0 });
                                    setCurrentImageIndex(index);
                                    setTimeout(() => setIsLoading(false), 300);
                                }}
                                aria-label={`Go to image ${index + 1}`}
                            />
                        ))}
                    </div>
                )}

                {!isMobile && zoomLevel > 1 && (
                    <div className="absolute top-12 right-4 bg-background/80 text-foreground text-xs px-3 py-2 rounded-lg max-w-[200px]">
                        <p className="font-medium mb-1">Pan around:</p>
                        <p className="text-muted-foreground">Click & drag or use mouse wheel to zoom</p>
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
        <Sheet open={isOpen} onOpenChange={(open) => {
            if (!open) {
                setZoomLevel(1);
                setImagePosition({ x: 0, y: 0 });
                onClose();
            }
        }}>
            <SheetContent side="bottom" className="p-0 max-h-[90vh] overflow-auto">
                <SheetHeader className="sr-only">
                    <SheetTitle>{project.title}</SheetTitle>
                </SheetHeader>
                {dialogContent}
            </SheetContent>
        </Sheet>
    ) : (
        <Dialog open={isOpen} onOpenChange={(open) => {
            if (!open) {
                setZoomLevel(1);
                setImagePosition({ x: 0, y: 0 });
                onClose();
            }
        }}>
            <DialogContent className="p-0 max-w-4xl overflow-hidden">
                <DialogHeader className="sr-only">
                    <DialogTitle>{project.title}</DialogTitle>
                </DialogHeader>
                {dialogContent}
            </DialogContent>
        </Dialog>
    );
}