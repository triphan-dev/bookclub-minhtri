"use client";

import TimelineImage from "../TimelineImage";
import ScrollReveal from "./ScrollReveal";
import { YearComponentProps } from "./types";

// ===== YEAR 2018: Hero Style - Founding Year (1 ảnh) =====
export default function Year2018({ data, onOpenLightbox }: YearComponentProps) {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-6 py-20 bg-gradient-to-b from-[#3949AB]/5 to-white relative">
      <ScrollReveal>
        <div className="text-center max-w-2xl">
          <svg className="w-16 h-16 text-[#3949AB] fill-current mx-auto mb-6" viewBox="0 0 24 24">
            <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" />
          </svg>
          <p className="text-[#3949AB] text-6xl md:text-8xl font-light mb-4">{data.year}</p>
          <h3 className="text-3xl md:text-4xl text-gray-800 font-light mb-2" style={{ fontFamily: "serif" }}>
            {data.title}
          </h3>
          <p className="text-[#3949AB]/70 text-lg mb-6">{data.subtitle}</p>
          <div className="w-24 h-0.5 bg-[#3949AB]/30 mx-auto mb-6" />
          <p className="text-gray-600 text-lg leading-relaxed">{data.description}</p>
        </div>
      </ScrollReveal>
      
      <ScrollReveal delay={0.3}>
        <div className="flex gap-4 mt-12">
          {data.images.map((img, i) => (
            <TimelineImage
              key={i}
              src={img}
              alt={`${data.year} - ${i + 1}`}
              year={data.year}
              images={data.images}
              index={i}
              onOpenLightbox={(idx) => onOpenLightbox(data.year, idx)}
              className="w-64 h-64 md:w-80 md:h-80 shadow-xl"
            />
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}
