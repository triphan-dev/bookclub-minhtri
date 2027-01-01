"use client";

import TimelineImage from "../TimelineImage";
import ScrollReveal from "./ScrollReveal";
import { YearComponentProps } from "./types";

// ===== YEAR 2022: Bento Grid Layout (10 ảnh) =====
export default function Year2022({ data, onOpenLightbox }: YearComponentProps) {
  const Icon = data.icon;

  return (
    <section className="py-24 bg-gradient-to-b from-[#0d2549] via-[#102f63] to-[#1b4ca1] text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-40 h-40 border border-white rounded-full" />
        <div className="absolute bottom-10 right-10 w-60 h-60 border border-white rounded-full" />
      </div>
      
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <ScrollReveal>
          <div className="text-center mb-12">
            <Icon className="w-12 h-12 text-white/80 mx-auto mb-4" />
            <p className="text-white/60 text-sm tracking-[0.3em] uppercase mb-2">{data.year}</p>
            <h3 className="text-4xl md:text-5xl font-light mb-2" style={{ fontFamily: "serif" }}>
              {data.title}
            </h3>
            <p className="text-white/70 text-lg mb-4">{data.subtitle}</p>
            <p className="text-white/60 max-w-2xl mx-auto leading-relaxed">
              {data.description}
            </p>
          </div>
        </ScrollReveal>
        
        <ScrollReveal delay={0.2}>
          {/* Bento Grid - Mixed sizes */}
          <div className="grid grid-cols-4 md:grid-cols-6 gap-3 auto-rows-[100px] md:auto-rows-[120px]">
            {/* Large item */}
            <div className="col-span-2 row-span-2">
              <TimelineImage
                src={data.images[0]}
                alt={`${data.year} - 1`}
                year={data.year}
                images={data.images}
                index={0}
                onOpenLightbox={(idx) => onOpenLightbox(data.year, idx)}
                className="w-full h-full shadow-2xl rounded-xl overflow-hidden"
                aspectRatio="auto"
              />
            </div>
            {/* Medium items */}
            <div className="col-span-2 row-span-1">
              <TimelineImage
                src={data.images[1]}
                alt={`${data.year} - 2`}
                year={data.year}
                images={data.images}
                index={1}
                onOpenLightbox={(idx) => onOpenLightbox(data.year, idx)}
                className="w-full h-full shadow-xl rounded-xl overflow-hidden"
                aspectRatio="auto"
              />
            </div>
            <div className="col-span-2 row-span-2">
              <TimelineImage
                src={data.images[2]}
                alt={`${data.year} - 3`}
                year={data.year}
                images={data.images}
                index={2}
                onOpenLightbox={(idx) => onOpenLightbox(data.year, idx)}
                className="w-full h-full shadow-2xl rounded-xl overflow-hidden"
                aspectRatio="auto"
              />
            </div>
            {/* Small items */}
            <div className="col-span-1 row-span-1">
              <TimelineImage
                src={data.images[3]}
                alt={`${data.year} - 4`}
                year={data.year}
                images={data.images}
                index={3}
                onOpenLightbox={(idx) => onOpenLightbox(data.year, idx)}
                className="w-full h-full shadow-lg rounded-xl overflow-hidden"
                aspectRatio="auto"
              />
            </div>
            <div className="col-span-1 row-span-1">
              <TimelineImage
                src={data.images[4]}
                alt={`${data.year} - 5`}
                year={data.year}
                images={data.images}
                index={4}
                onOpenLightbox={(idx) => onOpenLightbox(data.year, idx)}
                className="w-full h-full shadow-lg rounded-xl overflow-hidden"
                aspectRatio="auto"
              />
            </div>
            {/* Second row variations */}
            <div className="col-span-2 row-span-1">
              <TimelineImage
                src={data.images[5]}
                alt={`${data.year} - 6`}
                year={data.year}
                images={data.images}
                index={5}
                onOpenLightbox={(idx) => onOpenLightbox(data.year, idx)}
                className="w-full h-full shadow-xl rounded-xl overflow-hidden"
                aspectRatio="auto"
              />
            </div>
            <div className="col-span-1 row-span-1">
              <TimelineImage
                src={data.images[6]}
                alt={`${data.year} - 7`}
                year={data.year}
                images={data.images}
                index={6}
                onOpenLightbox={(idx) => onOpenLightbox(data.year, idx)}
                className="w-full h-full shadow-lg rounded-xl overflow-hidden"
                aspectRatio="auto"
              />
            </div>
            <div className="col-span-1 row-span-1">
              <TimelineImage
                src={data.images[7]}
                alt={`${data.year} - 8`}
                year={data.year}
                images={data.images}
                index={7}
                onOpenLightbox={(idx) => onOpenLightbox(data.year, idx)}
                className="w-full h-full shadow-lg rounded-xl overflow-hidden"
                aspectRatio="auto"
              />
            </div>
            <div className="col-span-2 row-span-1">
              <TimelineImage
                src={data.images[8]}
                alt={`${data.year} - 9`}
                year={data.year}
                images={data.images}
                index={8}
                onOpenLightbox={(idx) => onOpenLightbox(data.year, idx)}
                className="w-full h-full shadow-xl rounded-xl overflow-hidden"
                aspectRatio="auto"
              />
            </div>
            <div className="col-span-2 row-span-1">
              <TimelineImage
                src={data.images[9]}
                alt={`${data.year} - 10`}
                year={data.year}
                images={data.images}
                index={9}
                onOpenLightbox={(idx) => onOpenLightbox(data.year, idx)}
                className="w-full h-full shadow-xl rounded-xl overflow-hidden"
                aspectRatio="auto"
              />
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
