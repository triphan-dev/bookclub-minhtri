"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import TimelineImage from "../TimelineImage";
import ScrollReveal from "./ScrollReveal";
import { YearComponentProps } from "./types";

// ===== YEAR 2021: Carousel with Dots Navigation (8 ảnh) =====
export default function Year2021({ data, onOpenLightbox }: YearComponentProps) {
  const Icon = data.icon;
  const [currentIndex, setCurrentIndex] = useState(0);
  const imagesPerView = 4;
  const totalPages = Math.ceil(data.images.length / imagesPerView);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % totalPages);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + totalPages) % totalPages);
  };

  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          {/* Centered header */}
          <div className="text-center mb-12">
            <div className="w-16 h-16 bg-gradient-to-br from-[#102f63] to-[#2563eb] rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
              <Icon className="w-8 h-8 text-white" />
            </div>
            <p className="text-[#102f63] text-4xl font-light mb-1">{data.year}</p>
            <h3 className="text-2xl text-gray-800 font-light mb-1" style={{ fontFamily: "serif" }}>
              {data.title}
            </h3>
            <p className="text-[#2563eb]/75 text-sm mb-4">{data.subtitle}</p>
            <p className="text-gray-600 leading-relaxed max-w-2xl mx-auto">{data.description}</p>
          </div>
        </ScrollReveal>
        
        <ScrollReveal delay={0.2}>
          {/* Carousel Container */}
          <div className="relative">
            {/* Navigation Arrows */}
            <button
              onClick={prevSlide}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 w-10 h-10 bg-white shadow-lg rounded-full flex items-center justify-center hover:bg-gray-50 transition-colors"
            >
              <ChevronLeft className="w-5 h-5 text-gray-600" />
            </button>
            <button
              onClick={nextSlide}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 w-10 h-10 bg-white shadow-lg rounded-full flex items-center justify-center hover:bg-gray-50 transition-colors"
            >
              <ChevronRight className="w-5 h-5 text-gray-600" />
            </button>

            {/* Images Grid with Animation */}
            <div className="overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentIndex}
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ duration: 0.3 }}
                  className="grid grid-cols-2 md:grid-cols-4 gap-4"
                >
                  {data.images
                    .slice(currentIndex * imagesPerView, (currentIndex + 1) * imagesPerView)
                    .map((img, i) => (
                      <TimelineImage
                        key={currentIndex * imagesPerView + i}
                        src={img}
                        alt={`${data.year} - ${currentIndex * imagesPerView + i + 1}`}
                        year={data.year}
                        images={data.images}
                        index={currentIndex * imagesPerView + i}
                        onOpenLightbox={(idx) => onOpenLightbox(data.year, idx)}
                        className="shadow-md hover:shadow-xl transition-shadow rounded-xl overflow-hidden"
                        aspectRatio="square"
                      />
                    ))}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Dots Navigation */}
            <div className="flex justify-center gap-2 mt-6">
              {Array.from({ length: totalPages }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentIndex(i)}
                  className={`w-2.5 h-2.5 rounded-full transition-all ${
                    i === currentIndex
                      ? "bg-[#1b4ca1] w-8"
                      : "bg-gray-300 hover:bg-gray-400"
                  }`}
                />
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
