import { Project } from "@/types/project";
import { useState, useEffect } from "react";

export function useProjectImage(project: Project | null, isOpen: boolean) {
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const [imageErrors, setImageErrors] = useState<Set<number>>(new Set());
    const [isLoading, setIsLoading] = useState(true);
    const [zoomLevel, setZoomLevel] = useState(1);
    const [isDragging, setIsDragging] = useState(false);
    const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
    const [imagePosition, setImagePosition] = useState({ x: 0, y: 0 });

    useEffect(() => {
        if (isOpen && project) {
            resetState();
            preloadImages(project.images);
        }
    }, [isOpen, project]);

    const resetState = () => {
        setCurrentImageIndex(0);
        setImageErrors(new Set());
        setIsLoading(true);
        setZoomLevel(1);
        setImagePosition({ x: 0, y: 0 });
    };

    const preloadImages = (images: string[]) => {
        images.forEach((src, index) => {
            const img = new Image();
            img.src = src;
            img.onload = () => {
                if (index === 0) setIsLoading(false);
            };
            img.onerror = () => {
                setImageErrors(prev => new Set(prev).add(index));
            };
        });
    };

    const handleImageError = (index: number) => {
        setImageErrors(prev => new Set(prev).add(index));
    };

    const getImageSrc = (index: number, images: string[]) => {
        return imageErrors.has(index) ? "/images/not-found.webp" : images[index] || "/images/not-found.webp";
    };

    const navigateImage = (direction: 'next' | 'prev', images: string[]) => {
        setIsLoading(true);
        setZoomLevel(1);
        setImagePosition({ x: 0, y: 0 });

        setCurrentImageIndex(prev => {
            if (direction === 'next') {
                return (prev + 1) % images.length;
            } else {
                return (prev - 1 + images.length) % images.length;
            }
        });

        setTimeout(() => setIsLoading(false), 300);
    };

    const handleZoom = (type: 'in' | 'out' | 'reset') => {
        if (type === 'reset') {
            setZoomLevel(1);
            setImagePosition({ x: 0, y: 0 });
        } else if (type === 'in') {
            setZoomLevel(prev => Math.min(prev + 0.25, 3));
        } else {
            setZoomLevel(prev => Math.max(prev - 0.25, 1));
            if (zoomLevel <= 1.25) setImagePosition({ x: 0, y: 0 });
        }
    };

    const startDragging = (clientX: number, clientY: number) => {
        if (zoomLevel > 1) {
            setIsDragging(true);
            setDragStart({
                x: clientX - imagePosition.x,
                y: clientY - imagePosition.y
            });
        }
    };

    const updatePosition = (clientX: number, clientY: number) => {
        if (isDragging) {
            setImagePosition({
                x: clientX - dragStart.x,
                y: clientY - dragStart.y
            });
        }
    };

    return {
        currentImageIndex,
        imageErrors,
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
    };
}