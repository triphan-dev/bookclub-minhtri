"use client";

import { assetUrl } from "@/lib/config";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Minus, Plus, RotateCcw, X, ZoomIn } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

interface ImageInfo {
  src: string;
  year: number;
  index: number; // Index within the year
}

interface ImageLightboxProps {
  allImages: ImageInfo[]; // All images from all years
  initialIndex: number; // Global index in allImages array
  isOpen: boolean;
  onClose: () => void;
}

export default function ImageLightbox({
  allImages,
  initialIndex,
  isOpen,
  onClose,
}: ImageLightboxProps) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [showUI, setShowUI] = useState(true);
  const [zoom, setZoom] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  const hideUITimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Reset zoom when changing images
  const resetZoom = useCallback(() => {
    setZoom(1);
    setPosition({ x: 0, y: 0 });
  }, []);

  const handlePrev = useCallback(() => {
    if (zoom > 1) return; // Disable nav when zoomed
    resetZoom();
    setCurrentIndex((prev) => (prev === 0 ? allImages.length - 1 : prev - 1));
  }, [allImages.length, zoom, resetZoom]);

  const handleNext = useCallback(() => {
    if (zoom > 1) return; // Disable nav when zoomed
    resetZoom();
    setCurrentIndex((prev) => (prev === allImages.length - 1 ? 0 : prev + 1));
  }, [allImages.length, zoom, resetZoom]);

  const handleZoomIn = useCallback(() => {
    setZoom((prev) => Math.min(prev + 0.5, 4));
    setShowUI(true);
  }, []);

  const handleZoomOut = useCallback(() => {
    setZoom((prev) => {
      const newZoom = Math.max(prev - 0.5, 1);
      if (newZoom === 1) {
        setPosition({ x: 0, y: 0 });
      }
      return newZoom;
    });
    setShowUI(true);
  }, []);

  // Auto-hide UI after 3 seconds of inactivity
  const resetHideUITimer = useCallback(() => {
    setShowUI(true);
    if (hideUITimeoutRef.current) {
      clearTimeout(hideUITimeoutRef.current);
    }
    hideUITimeoutRef.current = setTimeout(() => {
      if (zoom === 1) { // Only hide when not zoomed
        setShowUI(false);
      }
    }, 3000);
  }, [zoom]);

  // Show UI on mouse move
  useEffect(() => {
    if (!isOpen) return;

    const handleMouseMove = () => {
      resetHideUITimer();
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("touchstart", handleMouseMove);

    // Initial timer
    const initTimer = setTimeout(resetHideUITimer, 0);

    return () => {
      clearTimeout(initTimer);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("touchstart", handleMouseMove);
      if (hideUITimeoutRef.current) {
        clearTimeout(hideUITimeoutRef.current);
      }
    };
  }, [isOpen, resetHideUITimer]);

  // Keyboard navigation
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      resetHideUITimer();
      if (e.key === "Escape") {
        if (zoom > 1) {
          resetZoom();
        } else {
          onClose();
        }
      }
      if (e.key === "ArrowLeft" && zoom === 1) handlePrev();
      if (e.key === "ArrowRight" && zoom === 1) handleNext();
      if (e.key === "+" || e.key === "=") handleZoomIn();
      if (e.key === "-") handleZoomOut();
      if (e.key === "0") resetZoom();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, zoom, resetHideUITimer, resetZoom, onClose, handlePrev, handleNext, handleZoomIn, handleZoomOut]);

  // Prevent scroll when lightbox is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      if (zoom > 1) {
        resetZoom();
      } else {
        onClose();
      }
    }
  };

  // Double click to zoom
  const handleDoubleClick = useCallback(() => {
    if (zoom === 1) {
      setZoom(2);
    } else {
      resetZoom();
    }
  }, [zoom, resetZoom]);

  // Drag to pan when zoomed
  const handleMouseDown = (e: React.MouseEvent) => {
    if (zoom > 1) {
      setIsDragging(true);
      setDragStart({ x: e.clientX - position.x, y: e.clientY - position.y });
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging && zoom > 1) {
      setPosition({
        x: e.clientX - dragStart.x,
        y: e.clientY - dragStart.y,
      });
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  // Touch/swipe support
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);

  const minSwipeDistance = 50;

  const onTouchStart = (e: React.TouchEvent) => {
    if (zoom > 1) return; // Disable swipe when zoomed
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    if (zoom > 1) return;
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (zoom > 1) return;
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;
    if (isLeftSwipe) handleNext();
    if (isRightSwipe) handlePrev();
  };

  // Wheel zoom
  const handleWheel = useCallback((e: React.WheelEvent) => {
    e.preventDefault();
    if (e.deltaY < 0) {
      handleZoomIn();
    } else {
      handleZoomOut();
    }
  }, [handleZoomIn, handleZoomOut]);

  if (!isOpen || allImages.length === 0) return null;

  const currentImage = allImages[currentIndex];

  // Find year boundaries for indicator
  const years = [...new Set(allImages.map(img => img.year))].sort();

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          ref={containerRef}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[100] bg-black flex items-center justify-center select-none"
          onClick={handleBackdropClick}
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
          onWheel={handleWheel}
        >
          {/* Top UI bar */}
          <motion.div
            initial={{ opacity: 1, y: 0 }}
            animate={{
              opacity: showUI ? 1 : 0,
              y: showUI ? 0 : -20,
              pointerEvents: showUI ? "auto" : "none"
            }}
            transition={{ duration: 0.3 }}
            className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between p-4 bg-gradient-to-b from-black/60 to-transparent"
          >
            {/* Image counter */}
            <div className="px-4 py-2 bg-white/10 rounded-full backdrop-blur-sm">
              <span className="text-white text-sm">
                {currentIndex + 1} / {allImages.length}
              </span>
            </div>

            {/* Year badge */}
            <motion.div
              key={currentImage.year}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="px-5 py-2 bg-[#1b4ca1] border border-[#d4af37]/50 rounded-full shadow-lg"
            >
              <span className="text-white text-sm font-semibold">Năm {currentImage.year}</span>
            </motion.div>

            {/* Close button */}
            <button
              onClick={onClose}
              className="w-10 h-10 flex items-center justify-center text-white/70 hover:text-white transition-colors bg-white/10 rounded-full hover:bg-white/20"
              aria-label="Đóng"
            >
              <X className="w-5 h-5" />
            </button>
          </motion.div>

          {/* Zoom controls */}
          <motion.div
            initial={{ opacity: 1 }}
            animate={{
              opacity: showUI ? 1 : 0,
              pointerEvents: showUI ? "auto" : "none"
            }}
            transition={{ duration: 0.3 }}
            className="absolute top-20 right-4 z-20 flex flex-col gap-2"
          >
            <button
              onClick={handleZoomIn}
              disabled={zoom >= 4}
              className="w-10 h-10 flex items-center justify-center text-white/70 hover:text-white transition-colors bg-white/10 rounded-full hover:bg-white/20 disabled:opacity-30 disabled:cursor-not-allowed"
              aria-label="Phóng to"
            >
              <Plus className="w-5 h-5" />
            </button>
            <div className="text-center text-white/60 text-xs font-medium">
              {Math.round(zoom * 100)}%
            </div>
            <button
              onClick={handleZoomOut}
              disabled={zoom <= 1}
              className="w-10 h-10 flex items-center justify-center text-white/70 hover:text-white transition-colors bg-white/10 rounded-full hover:bg-white/20 disabled:opacity-30 disabled:cursor-not-allowed"
              aria-label="Thu nhỏ"
            >
              <Minus className="w-5 h-5" />
            </button>
            {zoom > 1 && (
              <button
                onClick={resetZoom}
                className="w-10 h-10 flex items-center justify-center text-white/70 hover:text-white transition-colors bg-white/10 rounded-full hover:bg-white/20"
                aria-label="Reset zoom"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            )}
          </motion.div>

          {/* Navigation - Previous */}
          <motion.button
            initial={{ opacity: 1 }}
            animate={{
              opacity: showUI && zoom === 1 ? 1 : 0,
              pointerEvents: showUI && zoom === 1 ? "auto" : "none"
            }}
            transition={{ duration: 0.3 }}
            onClick={handlePrev}
            className="absolute left-4 z-20 w-12 h-12 flex items-center justify-center text-white/70 hover:text-white transition-colors bg-white/10 rounded-full hover:bg-white/20"
            aria-label="Ảnh trước"
          >
            <ChevronLeft className="w-6 h-6" />
          </motion.button>

          {/* Navigation - Next */}
          <motion.button
            initial={{ opacity: 1 }}
            animate={{
              opacity: showUI && zoom === 1 ? 1 : 0,
              pointerEvents: showUI && zoom === 1 ? "auto" : "none"
            }}
            transition={{ duration: 0.3 }}
            onClick={handleNext}
            className="absolute right-4 z-20 w-12 h-12 flex items-center justify-center text-white/70 hover:text-white transition-colors bg-white/10 rounded-full hover:bg-white/20"
            aria-label="Ảnh tiếp"
          >
            <ChevronRight className="w-6 h-6" />
          </motion.button>

          {/* Main image */}
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="relative w-full h-full flex items-center justify-center overflow-hidden"
            style={{ cursor: zoom > 1 ? (isDragging ? "grabbing" : "grab") : "zoom-in" }}
            onDoubleClick={handleDoubleClick}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
          >
            <motion.div
              className="relative"
              style={{
                width: "90vw",
                height: "75vh",
              }}
              animate={{
                scale: zoom,
                x: position.x,
                y: position.y,
              }}
              transition={{ type: "tween", duration: isDragging ? 0 : 0.2 }}
            >
              <Image
                src={assetUrl(`/events/sinhnhat8/timeline/${currentImage.src}`)}
                alt={`Năm ${currentImage.year} - Ảnh ${currentImage.index + 1}`}
                fill
                unoptimized
                className="object-contain pointer-events-none"
                sizes="90vw"
                priority
                draggable={false}
              />
            </motion.div>
          </motion.div>

          {/* Bottom UI - Year timeline indicator */}
          <motion.div
            initial={{ opacity: 1, y: 0 }}
            animate={{
              opacity: showUI ? 1 : 0,
              y: showUI ? 0 : 20,
              pointerEvents: showUI ? "auto" : "none"
            }}
            transition={{ duration: 0.3 }}
            className="absolute bottom-0 left-0 right-0 z-20 flex flex-col items-center pb-6 pt-12 bg-gradient-to-t from-black/60 to-transparent"
          >
            {/* Zoom hint */}
            {zoom === 1 && (
              <div className="flex items-center gap-2 text-white/40 text-xs mb-3">
                <ZoomIn className="w-3.5 h-3.5" />
                <span>Double-click hoặc scroll để zoom</span>
              </div>
            )}

            {/* Timeline dots */}
            <div className="flex items-center gap-1 px-4 py-3 bg-black/50 rounded-full backdrop-blur-sm max-w-[90vw] overflow-x-auto">
              {years.map((year, yearIdx) => {
                const yearImages = allImages.filter(img => img.year === year);
                const firstIndexOfYear = allImages.findIndex(img => img.year === year);
                const isCurrentYear = currentImage.year === year;

                return (
                  <div key={year} className="flex items-center">
                    {yearIdx > 0 && <div className="w-2 h-px bg-white/20 mx-1" />}
                    <div className="flex gap-0.5">
                      {yearImages.map((_, imgIdx) => {
                        const globalIdx = firstIndexOfYear + imgIdx;
                        const isActive = globalIdx === currentIndex;

                        return (
                          <button
                            key={imgIdx}
                            onClick={() => {
                              resetZoom();
                              setCurrentIndex(globalIdx);
                            }}
                            className={`transition-all duration-300 rounded-full ${
                              isActive
                                ? "w-3 h-3 bg-white"
                                : isCurrentYear
                                ? "w-2 h-2 bg-white/60 hover:bg-white/80"
                                : "w-2 h-2 bg-white/30 hover:bg-white/50"
                            }`}
                            aria-label={`Năm ${year} - Ảnh ${imgIdx + 1}`}
                          />
                        );
                      })}
                    </div>
                    {isCurrentYear && (
                      <span className="ml-1.5 text-white/60 text-[10px] font-medium">{year}</span>
                    )}
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Tap to show UI hint (when UI is hidden) */}
          <AnimatePresence>
            {!showUI && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white/20 text-xs"
              >
                Chạm để hiện điều khiển
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
