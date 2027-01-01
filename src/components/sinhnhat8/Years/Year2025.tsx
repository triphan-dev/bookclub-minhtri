"use client";

import { motion } from "framer-motion";
import { useRef } from "react";
import TimelineImage from "../TimelineImage";
import ScrollReveal from "./ScrollReveal";
import { YearComponentProps } from "./types";

// ===== YEAR 2025: Grand Finale with Stacked Cards Effect (10 ảnh) =====
export default function Year2025({ data, onOpenLightbox }: YearComponentProps) {
  const Icon = data.icon;
  const scrollRef = useRef<HTMLDivElement>(null);

  return (
    <section className="py-32 bg-gradient-to-b from-[#0d2549]/8 to-white relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-2 h-2 bg-[#2563eb]/30 rounded-full" />
      <div className="absolute top-40 right-20 w-3 h-3 bg-[#1b4ca1]/20 rounded-full" />
      <div className="absolute bottom-40 left-20 w-4 h-4 bg-[#102f63]/10 rounded-full" />
      
      {/* Header with padding */}
      <div className="max-w-6xl mx-auto relative z-10 px-6">
        <ScrollReveal>
          <div className="text-center mb-12">
            <div className="w-24 h-24 bg-gradient-to-br from-[#102f63] to-[#2563eb] rounded-full flex items-center justify-center mx-auto mb-6 shadow-2xl border-2 border-[#d4af37]/40">
              <Icon className="w-12 h-12 text-white" />
            </div>
            <motion.p
              className="text-[#102f63] text-8xl md:text-[10rem] font-light mb-4"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              {data.year}
            </motion.p>
            <h3 className="text-4xl md:text-5xl text-gray-800 font-light mb-3" style={{ fontFamily: "serif" }}>
              {data.title}
            </h3>
            <p className="text-[#2563eb]/80 text-xl mb-4">{data.subtitle}</p>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto leading-relaxed">
              {data.description}
            </p>
          </div>
        </ScrollReveal>
      </div>
      
      {/* Horizontal scroll - edge to edge, no padding on container */}
      <ScrollReveal delay={0.2}>
        <div 
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto scrollbar-hide pb-8 pt-4 snap-x snap-mandatory"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none', paddingLeft: '24px', paddingRight: '24px' }}
        >
          {data.images.map((img, i) => (
            <motion.div
              key={i}
              className="flex-shrink-0 snap-center first:ml-auto last:mr-auto"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ 
                y: -10,
                transition: { duration: 0.2 }
              }}
            >
              <div className="relative group">
                {/* Card shadow layers */}
                <div className="absolute inset-0 bg-[#1b4ca1]/10 rounded-2xl transform translate-x-2 translate-y-2" />
                <div className="absolute inset-0 bg-[#102f63]/18 rounded-2xl transform translate-x-1 translate-y-1" />
                
                {/* Main card */}
                <div className="relative bg-white p-2 rounded-2xl shadow-xl">
                  <TimelineImage
                    src={img}
                    alt={`${data.year} - ${i + 1}`}
                    year={data.year}
                    images={data.images}
                    index={i}
                    onOpenLightbox={(idx) => onOpenLightbox(data.year, idx)}
                    className="w-56 h-56 md:w-72 md:h-72 rounded-xl overflow-hidden"
                    aspectRatio="square"
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        <p className="text-center text-[#1b4ca1]/50 text-sm mt-4">← Kéo để khám phá thêm →</p>
      </ScrollReveal>

      {/* Stats highlight with padding */}
      <div className="max-w-6xl mx-auto relative z-10 px-6">
        <ScrollReveal delay={0.4}>
          <div className="mt-16 grid grid-cols-3 gap-4 md:gap-8 max-w-md md:max-w-2xl mx-auto text-center">
            <div>
              <p className="text-3xl md:text-4xl font-light text-[#102f63]">8</p>
              <p className="text-gray-500 text-xs md:text-sm whitespace-nowrap">Năm</p>
            </div>
            <div>
              <p className="text-3xl md:text-4xl font-light text-[#102f63]">400+</p>
              <p className="text-gray-500 text-xs md:text-sm whitespace-nowrap">Thành viên</p>
            </div>
            <div>
              <p className="text-3xl md:text-4xl font-light text-[#102f63]">∞</p>
              <p className="text-gray-500 text-xs md:text-sm whitespace-nowrap">Đam mê</p>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
