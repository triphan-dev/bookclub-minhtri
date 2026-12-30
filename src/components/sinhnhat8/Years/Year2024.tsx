"use client";

import { motion } from "framer-motion";
import TimelineImage from "../TimelineImage";
import ScrollReveal from "./ScrollReveal";
import { YearComponentProps } from "./types";

// ===== YEAR 2024: Polaroid Scattered Gallery (10 ảnh) =====
export default function Year2024({ data, onOpenLightbox }: YearComponentProps) {
  const Icon = data.icon;
  
  // Random rotations for polaroid effect
  const rotations = [-6, 3, -4, 5, -3, 4, -5, 2, -4, 6];
  const offsets = [
    { x: 0, y: 0 },
    { x: 10, y: -5 },
    { x: -8, y: 8 },
    { x: 5, y: 5 },
    { x: -12, y: -3 },
    { x: 8, y: -8 },
    { x: -5, y: 10 },
    { x: 12, y: 3 },
    { x: -10, y: -8 },
    { x: 6, y: 6 },
  ];

  return (
    <section className="py-24 px-6 bg-[#1a1a2e] text-white overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-16">
            <Icon className="w-12 h-12 text-white/60 mx-auto mb-4" />
            <p className="text-white/40 text-sm tracking-[0.3em] uppercase mb-2">Năm {data.year}</p>
            <h3 className="text-4xl md:text-5xl font-light mb-2" style={{ fontFamily: "serif" }}>
              {data.title}
            </h3>
            <p className="text-white/60 text-lg mb-4">{data.subtitle}</p>
            <div className="w-16 h-0.5 bg-white/30 mx-auto mb-6" />
            <p className="text-white/50 leading-relaxed max-w-2xl mx-auto">{data.description}</p>
          </div>
        </ScrollReveal>
        
        <ScrollReveal delay={0.2}>
          {/* Polaroid Grid - No caption */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6 md:gap-8">
            {data.images.map((img, i) => (
              <motion.div
                key={i}
                className="relative"
                style={{
                  transform: `rotate(${rotations[i]}deg) translate(${offsets[i].x}px, ${offsets[i].y}px)`,
                }}
                whileHover={{
                  scale: 1.1,
                  rotate: 0,
                  zIndex: 10,
                }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                {/* Polaroid frame - no caption */}
                <div className="bg-white p-2 shadow-2xl">
                  <TimelineImage
                    src={img}
                    alt={`${data.year} - ${i + 1}`}
                    year={data.year}
                    images={data.images}
                    index={i}
                    onOpenLightbox={(idx) => onOpenLightbox(data.year, idx)}
                    className="w-full h-32 md:h-40"
                    aspectRatio="square"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
