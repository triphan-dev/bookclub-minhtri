"use client";

import { motion } from "framer-motion";
import { useRef } from "react";
import TimelineImage from "../TimelineImage";
import ScrollReveal from "./ScrollReveal";
import { YearComponentProps } from "./types";

// ===== YEAR 2019: Horizontal Scroll Gallery (2 ảnh) =====
export default function Year2019({ data, onOpenLightbox }: YearComponentProps) {
  const Icon = data.icon;
  const scrollRef = useRef<HTMLDivElement>(null);

  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-5xl mx-auto px-6 mb-12">
        <ScrollReveal>
          <div className="text-center">
            <div className="w-16 h-16 bg-[#3949AB]/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Icon className="w-8 h-8 text-[#3949AB]" />
            </div>
            <p className="text-[#3949AB] text-5xl font-light mb-2">{data.year}</p>
            <h3 className="text-2xl text-gray-800 font-light mb-1" style={{ fontFamily: "serif" }}>
              {data.title}
            </h3>
            <p className="text-[#3949AB]/60 text-sm mb-4">{data.subtitle}</p>
            <p className="text-gray-600 leading-relaxed max-w-xl mx-auto">{data.description}</p>
          </div>
        </ScrollReveal>
      </div>

      {/* Horizontal scroll gallery - edge to edge */}
      <ScrollReveal delay={0.2}>
        <div 
          ref={scrollRef}
          className="flex gap-4 overflow-x-auto scrollbar-hide px-6 pb-4 snap-x snap-mandatory"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {data.images.map((img, i) => (
            <motion.div
              key={i}
              className="flex-shrink-0 snap-center first:ml-auto last:mr-auto"
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <TimelineImage
                src={img}
                alt={`${data.year} - ${i + 1}`}
                year={data.year}
                images={data.images}
                index={i}
                onOpenLightbox={(idx) => onOpenLightbox(data.year, idx)}
                className="w-[80vw] md:w-[500px] h-64 md:h-80 shadow-xl rounded-2xl overflow-hidden"
                aspectRatio="video"
              />
            </motion.div>
          ))}
        </div>
        <p className="text-center text-gray-400 text-sm mt-4">← Kéo để xem thêm →</p>
      </ScrollReveal>
    </section>
  );
}
