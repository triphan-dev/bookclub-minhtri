"use client";

import TimelineImage from "../TimelineImage";
import ScrollReveal from "./ScrollReveal";
import { YearComponentProps } from "./types";

// ===== YEAR 2023: Film Strip Manual Scroll (10 ảnh) =====
export default function Year2023({ data, onOpenLightbox }: YearComponentProps) {
  const Icon = data.icon;

  return (
    <section className="py-24 bg-gradient-to-b from-white to-gray-50 overflow-hidden">
      <div className="max-w-5xl mx-auto px-6">
        <ScrollReveal>
          <div className="text-center mb-12">
            <Icon className="w-10 h-10 text-[#3949AB] mx-auto mb-3" />
            <p className="text-[#3949AB] text-4xl font-light mb-1">{data.year}</p>
            <h3 className="text-2xl text-gray-800 font-light" style={{ fontFamily: "serif" }}>
              {data.title}
            </h3>
            <p className="text-[#3949AB]/60 text-sm mb-4">{data.subtitle}</p>
            <p className="text-gray-600 max-w-2xl mx-auto leading-relaxed">
              {data.description}
            </p>
          </div>
        </ScrollReveal>
      </div>

      {/* Film Strip - Manual scroll */}
      <ScrollReveal delay={0.2}>
        <div className="relative">
          {/* Film holes - top */}
          <div className="absolute top-0 left-0 right-0 h-6 bg-gray-900 z-10 flex items-center justify-around">
            {Array.from({ length: 30 }).map((_, i) => (
              <div key={i} className="w-4 h-3 bg-gray-700 rounded-sm" />
            ))}
          </div>
          
          {/* Film holes - bottom */}
          <div className="absolute bottom-0 left-0 right-0 h-6 bg-gray-900 z-10 flex items-center justify-around">
            {Array.from({ length: 30 }).map((_, i) => (
              <div key={i} className="w-4 h-3 bg-gray-700 rounded-sm" />
            ))}
          </div>

          {/* Film strip content - scrollable */}
          <div className="bg-gray-900 py-8">
            <div 
              className="flex gap-1 overflow-x-auto scrollbar-hide px-4 snap-x snap-mandatory"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {data.images.map((img, i) => (
                <div 
                  key={i} 
                  className="flex-shrink-0 p-1 bg-gray-800 snap-center"
                  style={{ width: '280px' }}
                >
                  <TimelineImage
                    src={img}
                    alt={`${data.year} - ${i + 1}`}
                    year={data.year}
                    images={data.images}
                    index={i}
                    onOpenLightbox={(idx) => onOpenLightbox(data.year, idx)}
                    className="w-full h-44 md:h-52"
                    aspectRatio="video"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
        <p className="text-center text-gray-400 text-sm mt-6">← Kéo để xem thêm →</p>
      </ScrollReveal>
    </section>
  );
}
