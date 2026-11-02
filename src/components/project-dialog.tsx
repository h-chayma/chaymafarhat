"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useMediaQuery } from "@/hooks/use-media-query";
import { ProjectDialogProps } from "@/types/project-dialog";
import { useProjectImage } from "@/hooks/use-project-image";
import { IconBrandGithub, IconChevronLeft, IconChevronRight, IconExternalLink, IconLoader2, IconZoomIn, IconZoomOut } from "@tabler/icons-react";

export function ProjectDialog({ project, isOpen, onClose }: ProjectDialogProps) {
    const isMobile = useMediaQuery("(max-width: 768px)");

    const {
        currentImageIndex,
        isLoading,
        zoomLevel,
        isDragging,
        imagePosition,
        setIsDragging,
        setCurrentImageIndex,
        handleImageError,
        getImageSrc,
        navigateImage,
        handleZoom,
        startDragging,
        updatePosition,
        setImagePosition,
        setZoomLevel,
        setIsLoading
    } = useProjectImage(project, isOpen);

    if (!project) return null;

    const handleInteractionStart = (e: React.MouseEvent | React.TouchEvent) => {
        if ('touches' in e) {
            const touch = e.touches[0];
            startDragging(touch.clientX, touch.clientY);
        } else {
            startDragging(e.clientX, e.clientY);
        }
    };

    const handleInteractionMove = (e: React.MouseEvent | React.TouchEvent) => {
        if ('touches' in e) {
            const touch = e.touches[0];
            updatePosition(touch.clientX, touch.clientY);
        } else {
            updatePosition(e.clientX, e.clientY);
        }
    };

    const handleWheel = (e: React.WheelEvent) => {
        if (e.ctrlKey || e.metaKey) {
            e.preventDefault();
            if (e.deltaY < 0) {
                handleZoom('in');
            } else {
                handleZoom('out');
            }
        }
    };

    const renderImageControls = () => (
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
            <Button
                variant="ghost"
                size="icon"
                className="rounded-full bg-background/80 text-foreground hover:bg-background"
                onClick={() => navigateImage('prev', project.images)}
                disabled={project.images.length <= 1}
            >
                <IconChevronLeft />
                <span className="sr-only">Previous</span>
            </Button>

            <div className="flex items-center gap-1 bg-background/80 rounded-full px-1">
                <Button
                    variant="ghost"
                    size="icon"
                    className="rounded-full h-8 w-8 text-foreground hover:bg-background/50"
                    onClick={() => handleZoom('out')}
                    disabled={zoomLevel <= 1}
                >
                    <IconZoomOut className="h-4 w-4" />
                    <span className="sr-only">Zoom Out</span>
                </Button>

                <Button
                    variant="ghost"
                    size="sm"
                    className="h-8 px-3 text-xs text-foreground hover:bg-background/50"
                    onClick={() => handleZoom('reset')}
                >
                    {Math.round(zoomLevel * 100)}%
                </Button>

                <Button
                    variant="ghost"
                    size="icon"
                    className="rounded-full h-8 w-8 text-foreground hover:bg-background/50"
                    onClick={() => handleZoom('in')}
                    disabled={zoomLevel >= 3}
                >
                    <IconZoomIn className="h-4 w-4" />
                    <span className="sr-only">Zoom In</span>
                </Button>
            </div>

            <Button
                variant="ghost"
                size="icon"
                className="rounded-full bg-background/80 text-foreground hover:bg-background"
                onClick={() => navigateImage('next', project.images)}
                disabled={project.images.length <= 1}
            >
                <IconChevronRight />
                <span className="sr-only">Next</span>
            </Button>
        </div>
    );

    const renderImageIndicators = () => (
        project.images.length > 1 && (
            <>
                <div className="absolute top-4 left-4 bg-background/80 text-foreground text-sm px-3 py-1 rounded-full">
                    {currentImageIndex + 1} / {project.images.length}
                </div>

                <div className="absolute bottom-16 left-0 right-0 flex justify-center gap-1">
                    {project.images.map((_, index) => (
                        <button
                            key={index}
                            className={`h-1.5 rounded-full cursor-pointer transition-all ${index === currentImageIndex
                                ? "w-6 bg-primary"
                                : "w-1.5 bg-muted-foreground/50"
                                }`}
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
            </>
        )
    );

    const renderImageZoomHint = () => (
        !isMobile && zoomLevel > 1 && (
            <div className="absolute top-12 right-4 bg-background/80 text-foreground text-xs px-3 py-2 rounded-lg max-w-[200px]">
                <p className="font-medium mb-1">Pan around:</p>
                <p className="text-muted-foreground">Click & drag or use mouse wheel to zoom</p>
            </div>
        )
    );

    const imageContent = (
        <div
            className="relative overflow-hidden rounded-t-lg aspect-video bg-black"
            onMouseDown={handleInteractionStart}
            onMouseMove={handleInteractionMove}
            onMouseUp={() => setIsDragging(false)}
            onMouseLeave={() => setIsDragging(false)}
            onTouchStart={handleInteractionStart}
            onTouchMove={handleInteractionMove}
            onTouchEnd={() => setIsDragging(false)}
            onWheel={handleWheel}
            style={{ cursor: zoomLevel > 1 ? (isDragging ? 'grabbing' : 'grab') : 'default' }}
        >
            {isLoading && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/50 z-30">
                    <IconLoader2 className="h-12 w-12 animate-spin text-primary" />
                </div>
            )}

            <AnimatePresence initial={false}>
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
                        src={getImageSrc(currentImageIndex, project.images)}
                        alt={`${project.title} screenshot ${currentImageIndex + 1}`}
                        fill
                        className="object-contain"
                        priority
                        onLoad={() => setIsLoading(false)}
                        onError={() => handleImageError(currentImageIndex)}
                    />
                </motion.div>
            </AnimatePresence>

            {renderImageControls()}
            {renderImageIndicators()}
            {renderImageZoomHint()}
        </div>
    );

    const dialogContent = (
        <>
            {imageContent}

            <div className="p-6 bg-card space-y-6">
                <h2 className="text-2xl font-bold">{project.title}</h2>
                <p className="text-muted">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                        <Badge key={tag}>{tag}</Badge>
                    ))}
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                    {project.link && (
                        <Button asChild>
                            <Link href={project.link} target="_blank" rel="noopener noreferrer">
                                <IconExternalLink className="mr-2" />
                                Visit Project
                            </Link>
                        </Button>
                    )}
                    {project.github && (
                        <Button variant="outline" asChild>
                            <Link href={project.github} target="_blank" rel="noopener noreferrer">
                                <IconBrandGithub className="mr-2" />
                                View Code
                            </Link>
                        </Button>
                    )}
                </div>
            </div>
        </>
    );

    const handleClose = () => {
        handleZoom('reset');
        onClose();
    };

    return isMobile ? (
        <Sheet open={isOpen} onOpenChange={(open) => !open && handleClose()}>
            <SheetContent side="bottom" className="p-0 max-h-[90vh] overflow-auto">
                <SheetHeader className="sr-only">
                    <SheetTitle>{project.title}</SheetTitle>
                </SheetHeader>
                {dialogContent}
            </SheetContent>
        </Sheet>
    ) : (
        <Dialog open={isOpen} onOpenChange={(open) => !open && handleClose()}>
            <DialogContent className="p-0 max-w-4xl overflow-hidden">
                <DialogHeader className="sr-only">
                    <DialogTitle>{project.title}</DialogTitle>
                </DialogHeader>
                {dialogContent}
            </DialogContent>
        </Dialog>
    );
}