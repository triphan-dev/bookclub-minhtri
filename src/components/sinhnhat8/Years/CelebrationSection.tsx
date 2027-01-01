"use client";

import { PartyPopper } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

// ===== Celebration Teaser Section =====
export default function CelebrationSection() {
  return (
    <section className="py-24 px-6 bg-gradient-to-b from-white to-[#0d2549]/8">
      <ScrollReveal>
        <div className="max-w-3xl mx-auto text-center">
          <PartyPopper className="w-12 h-12 text-[#1b4ca1] mx-auto mb-6" />
          <p className="text-[#2563eb] text-sm tracking-[0.3em] uppercase mb-4 font-medium">
            Hành trình 2018 – 2026
          </p>
          <h3 className="text-3xl md:text-4xl text-[#091a34] font-light mb-4" style={{ fontFamily: "serif" }}>
            Lễ kỷ niệm 8 năm thành lập
          </h3>
          <div className="w-16 h-0.5 bg-[#d4af37]/70 mx-auto mb-6" />
          <p className="text-gray-600 text-lg leading-relaxed max-w-xl mx-auto">
            Hãy cùng chúng tôi nhìn lại hành trình 8 năm và hướng tới tương lai trong lễ kỷ niệm đặc biệt này.
          </p>
        </div>
      </ScrollReveal>
    </section>
  );
}
