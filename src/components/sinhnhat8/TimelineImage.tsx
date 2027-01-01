"use client";

import { assetUrl } from "@/lib/config";
import { BookOpen } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

interface TimelineImageProps {
  src: string;
  alt: string;
  year: number;
  images: string[]; // All images in this year for lightbox navigation
  index: number; // Index of this image in the array
  onOpenLightbox: (index: number) => void;
  className?: string;
  aspectRatio?: "square" | "video" | "portrait" | "auto";
  rounded?: boolean;
}

export default function TimelineImage({
  src,
  alt,
  onOpenLightbox,
  index,
  className = "",
  aspectRatio = "square",
  rounded = false,
}: TimelineImageProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  const aspectClasses = {
    square: "aspect-square",
    video: "aspect-video",
    portrait: "aspect-[3/4]",
    auto: "",
  };

  const handleClick = () => {
    onOpenLightbox(index);
  };

  return (
    <div
      onClick={handleClick}
      className={`relative overflow-hidden cursor-pointer group ${aspectClasses[aspectRatio]} ${rounded ? "rounded-full" : ""} ${className}`}
    >
      {/* Loading skeleton */}
      {!isLoaded && !hasError && (
        <div className="absolute inset-0 bg-gradient-to-br from-[#1b4ca1]/10 to-[#2563eb]/5 animate-pulse" />
      )}

      {/* Error fallback / Placeholder */}
      {hasError ? (
        <div className="absolute inset-0 bg-gradient-to-br from-[#1b4ca1]/10 to-[#2563eb]/5 flex items-center justify-center">
          <div className="text-center p-4">
            <BookOpen className="w-8 h-8 text-[#1b4ca1]/35 mx-auto mb-2" />
            <p className="text-xs text-[#1b4ca1]/50">{alt}</p>
          </div>
        </div>
      ) : (
        <>
          <Image
            src={assetUrl(`/events/sinhnhat8/timeline/${src}`)}
            alt={alt}
            fill
            unoptimized
            loading="lazy"
            className={`object-cover transition-all duration-500 ${
              isLoaded ? "opacity-100" : "opacity-0"
            } group-hover:scale-105`}
            sizes="(max-width: 768px) 50vw, 300px"
            onLoad={() => setIsLoaded(true)}
            onError={() => setHasError(true)}
          />

          {/* Hover overlay */}
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
            <div className="w-10 h-10 bg-white/90 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-lg">
              <svg
                className="w-5 h-5 text-[#1b4ca1]"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v6m3-3H7"
                />
              </svg>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
