"use client";

import TimelineImage from "../TimelineImage";
import ScrollReveal from "./ScrollReveal";
import { YearComponentProps } from "./types";

// ===== YEAR 2020: Grid Gallery with Featured (7 ảnh) =====
export default function Year2020({ data, onOpenLightbox }: YearComponentProps) {
  const Icon = data.icon;

  return (
    <section className="py-24 px-6 bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-5xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-12">
            <Icon className="w-10 h-10 text-[#3949AB] mx-auto mb-4" />
            <div className="flex items-baseline gap-3 justify-center mb-2">
              <p className="text-[#3949AB] text-5xl font-light">{data.year}</p>
              <span className="text-gray-300">—</span>
              <h3 className="text-2xl text-gray-800 font-light" style={{ fontFamily: "serif" }}>
                {data.title}
              </h3>
            </div>
            <p className="text-[#3949AB]/60 text-sm mb-4">{data.subtitle}</p>
            <div className="w-16 h-0.5 bg-[#3949AB]/30 mx-auto mb-6" />
            <p className="text-gray-600 leading-relaxed max-w-2xl mx-auto">{data.description}</p>
          </div>
        </ScrollReveal>
        
        <ScrollReveal delay={0.2}>
          {/* Grid layout: 1 large featured + 6 smaller in grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {/* Featured image - spans 2x2 */}
            <div className="col-span-2 row-span-2">
              <TimelineImage
                src={data.images[0]}
                alt={`${data.year} - 1`}
                year={data.year}
                images={data.images}
                index={0}
                onOpenLightbox={(idx) => onOpenLightbox(data.year, idx)}
                className="w-full h-full min-h-[300px] md:min-h-[400px] shadow-xl rounded-xl overflow-hidden"
                aspectRatio="auto"
              />
            </div>
            
            {/* Remaining images - consistent square aspect ratio */}
            {data.images.slice(1).map((img, i) => (
              <div key={i + 1} className="col-span-1">
                <TimelineImage
                  src={img}
                  alt={`${data.year} - ${i + 2}`}
                  year={data.year}
                  images={data.images}
                  index={i + 1}
                  onOpenLightbox={(idx) => onOpenLightbox(data.year, idx)}
                  className="shadow-lg rounded-xl overflow-hidden hover:shadow-xl transition-shadow"
                  aspectRatio="square"
                />
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
