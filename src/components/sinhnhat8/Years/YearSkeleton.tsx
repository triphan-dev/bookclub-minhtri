"use client";

import { motion } from "framer-motion";

interface YearSkeletonProps {
  variant?: "hero" | "grid" | "dark";
}

export default function YearSkeleton({ variant = "grid" }: YearSkeletonProps) {
  const bgClass = variant === "dark" 
    ? "bg-[#1a1a2e]" 
    : variant === "hero" 
    ? "bg-gradient-to-b from-[#3949AB]/5 to-white" 
    : "bg-gray-50";

  return (
    <section className={`py-24 px-6 ${bgClass}`}>
      <div className="max-w-5xl mx-auto">
        {/* Header skeleton */}
        <div className="text-center mb-12">
          <motion.div
            animate={{ opacity: [0.5, 0.8, 0.5] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-12 h-12 bg-gray-200 rounded-full mx-auto mb-4"
          />
          <motion.div
            animate={{ opacity: [0.5, 0.8, 0.5] }}
            transition={{ duration: 1.5, repeat: Infinity, delay: 0.1 }}
            className="h-12 w-32 bg-gray-200 rounded mx-auto mb-2"
          />
          <motion.div
            animate={{ opacity: [0.5, 0.8, 0.5] }}
            transition={{ duration: 1.5, repeat: Infinity, delay: 0.2 }}
            className="h-6 w-48 bg-gray-200 rounded mx-auto mb-2"
          />
          <motion.div
            animate={{ opacity: [0.5, 0.8, 0.5] }}
            transition={{ duration: 1.5, repeat: Infinity, delay: 0.3 }}
            className="h-4 w-64 bg-gray-200 rounded mx-auto"
          />
        </div>

        {/* Grid skeleton */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
          {Array.from({ length: 10 }).map((_, i) => (
            <motion.div
              key={i}
              animate={{ opacity: [0.5, 0.8, 0.5] }}
              transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.05 }}
              className="aspect-square bg-gray-200 rounded-lg"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
