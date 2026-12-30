"use client";

import { PartyPopper } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

// ===== Celebration Teaser Section =====
export default function CelebrationSection() {
  return (
    <section className="py-24 px-6 bg-gradient-to-b from-white to-[#3949AB]/5">
      <ScrollReveal>
        <div className="max-w-3xl mx-auto text-center">
          <PartyPopper className="w-12 h-12 text-[#3949AB] mx-auto mb-6" />
          <p className="text-[#3949AB] text-sm tracking-[0.3em] uppercase mb-4 font-medium">
            Đầu năm 2026
          </p>
          <h3 className="text-3xl md:text-4xl text-gray-800 font-light mb-4" style={{ fontFamily: "serif" }}>
            Lễ kỷ niệm 8 năm thành lập
          </h3>
          <div className="w-16 h-0.5 bg-[#3949AB]/30 mx-auto mb-6" />
          <p className="text-gray-600 text-lg leading-relaxed max-w-xl mx-auto">
            Hãy cùng chúng tôi nhìn lại hành trình 8 năm và hướng tới tương lai trong lễ kỷ niệm đặc biệt này.
          </p>
        </div>
      </ScrollReveal>
    </section>
  );
}
