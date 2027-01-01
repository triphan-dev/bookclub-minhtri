"use client";

import { motion } from "framer-motion";
import {
  Award,
  Bell,
  BookOpen,
  CalendarDays,
  ChevronDown,
  ChevronUp,
  Flag,
  HeartHandshake,
  Users,
} from "lucide-react";
import { useState } from "react";
import TimelineImage from "../TimelineImage";
import ScrollReveal from "./ScrollReveal";
import { YearComponentProps } from "./types";

const INITIAL_VISIBLE = 8;

const MILESTONES_2026 = [
  {
    date: "14/04/2026",
    title: "Ngày Sách & Văn hóa đọc Việt Nam lần thứ 5",
    icon: BookOpen,
  },
  {
    date: "06/09/2026",
    title: "Hành trình Về Nguồn 02/09",
    icon: Flag,
  },
  {
    date: "Năm học 2025–2026",
    title: "Bằng khen Hội Sinh viên TP. Cần Thơ",
    icon: Award,
  },
  {
    date: "26–27/09/2026",
    title: "Phỏng vấn tuyển thành viên 2026–2027",
    icon: Users,
  },
  {
    date: "18/10/2026",
    title: "Họp mặt Tân thành viên & Kỷ niệm 20/10",
    icon: HeartHandshake,
  },
  {
    date: "09/11/2026",
    title: "Cuộc thi Rung Chuông Vàng",
    icon: Bell,
  },
];

// ===== YEAR 2026: Milestones + Expandable Gallery Grid (29 ảnh) =====
export default function Year2026({ data, onOpenLightbox }: YearComponentProps) {
  const Icon = data.icon;
  const [showAll, setShowAll] = useState(false);

  const hasMore = data.images.length > INITIAL_VISIBLE;
  const visibleImages = showAll
    ? data.images
    : data.images.slice(0, INITIAL_VISIBLE);

  return (
    <section className="py-24 sm:py-32 bg-gradient-to-b from-[#0d2549]/5 via-white to-[#eaf1fb]/60 relative overflow-hidden">
      {/* Decorative accents */}
      <div className="hidden sm:block absolute top-20 left-10 w-2.5 h-2.5 bg-[#d4af37]/40 rounded-full" />
      <div className="hidden sm:block absolute top-44 right-16 w-3 h-3 bg-[#2563eb]/20 rounded-full" />
      <div className="hidden sm:block absolute bottom-32 left-20 w-4 h-4 bg-[#1b4ca1]/15 rounded-full" />

      <div className="max-w-6xl mx-auto relative z-10 px-4 sm:px-6">
        {/* Header */}
        <ScrollReveal>
          <div className="text-center mb-10 sm:mb-12">
            <div className="w-20 h-20 sm:w-24 sm:h-24 bg-gradient-to-br from-[#102f63] to-[#2563eb] rounded-full flex items-center justify-center mx-auto mb-6 shadow-2xl border-2 border-[#d4af37]/50">
              <Icon className="w-10 h-10 sm:w-12 sm:h-12 text-[#f3dc9a]" />
            </div>
            <motion.p
              className="text-[#102f63] text-7xl sm:text-8xl md:text-[9.5rem] font-light leading-none mb-4"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              {data.year}
            </motion.p>
            <h3
              className="text-3xl sm:text-4xl md:text-5xl text-[#091a34] font-light mb-3"
              style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
            >
              {data.title}
            </h3>
            <p className="text-[#2563eb] text-lg sm:text-xl font-medium mb-4">
              {data.subtitle}
            </p>
            <div className="w-20 h-0.5 bg-gradient-to-r from-transparent via-[#d4af37] to-transparent mx-auto mb-5" />
            <p className="text-gray-600 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
              {data.description}
            </p>
          </div>
        </ScrollReveal>

        {/* 6 Highlighted Milestones of 2026 */}
        <ScrollReveal delay={0.1}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-10">
            {MILESTONES_2026.map((item, idx) => {
              const MilestoneIcon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className="flex items-start gap-3 p-3.5 sm:p-4 rounded-xl bg-white/95 border border-[#1b4ca1]/15 shadow-sm hover:shadow-md hover:border-[#d4af37]/60 transition-all"
                >
                  <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#102f63] to-[#1b4ca1] flex items-center justify-center shrink-0 border border-[#d4af37]/35">
                    <MilestoneIcon className="w-4 h-4 text-[#f3dc9a]" />
                  </div>
                  <div className="min-w-0">
                    <p className="inline-flex items-center gap-1 text-[11px] font-semibold tracking-wider uppercase text-[#2563eb]">
                      <CalendarDays className="w-3 h-3 shrink-0" />
                      <span>{item.date}</span>
                    </p>
                    <p className="text-sm font-medium text-[#091a34] leading-snug mt-0.5">
                      {item.title}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </ScrollReveal>

        {/* Responsive Photo Grid (2 cols mobile, 3-4 cols desktop) */}
        <ScrollReveal delay={0.2}>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
            {visibleImages.map((img, i) => (
              <motion.div
                key={img}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-20px" }}
                transition={{ duration: 0.35, delay: Math.min(i % 8, 7) * 0.04 }}
              >
                <TimelineImage
                  src={img}
                  alt={`Năm 2026 - Ảnh ${i + 1}`}
                  year={data.year}
                  images={data.images}
                  index={i}
                  onOpenLightbox={(idx) => onOpenLightbox(data.year, idx)}
                  className="rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow border border-[#1b4ca1]/10"
                  aspectRatio="square"
                />
              </motion.div>
            ))}
          </div>

          {/* Expand / Collapse toggle */}
          {hasMore && (
            <div className="mt-8 text-center">
              <button
                type="button"
                onClick={() => setShowAll((prev) => !prev)}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium text-white shadow-lg transition-all hover:-translate-y-0.5 cursor-pointer border border-[#d4af37]/60"
                style={{
                  background:
                    "linear-gradient(135deg, #102f63 0%, #1b4ca1 60%, #2563eb 100%)",
                }}
              >
                {showAll ? (
                  <>
                    <span>Thu gọn ảnh 2026</span>
                    <ChevronUp className="w-4 h-4 text-[#f3dc9a]" />
                  </>
                ) : (
                  <>
                    <span>Xem tất cả ảnh 2026 ({data.images.length} ảnh)</span>
                    <ChevronDown className="w-4 h-4 text-[#f3dc9a]" />
                  </>
                )}
              </button>
            </div>
          )}
        </ScrollReveal>

        {/* Stats highlight */}
        <ScrollReveal delay={0.3}>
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
