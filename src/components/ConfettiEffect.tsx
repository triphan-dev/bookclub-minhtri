"use client";

import { motion } from "framer-motion";

// Royal blue & antique gold confetti matching CTUT brand
const confettiPieces = [
  { id: 1, x: 5, delay: 0.1, duration: 2.5, color: "#1b4ca1", size: 8, rotation: 45 },
  { id: 2, x: 15, delay: 0.3, duration: 3.2, color: "#2563eb", size: 10, rotation: 90 },
  { id: 3, x: 25, delay: 0.2, duration: 2.8, color: "#d4af37", size: 6, rotation: 135 },
  { id: 4, x: 35, delay: 0.4, duration: 3.5, color: "#60a5fa", size: 12, rotation: 180 },
  { id: 5, x: 45, delay: 0.15, duration: 2.6, color: "#102f63", size: 7, rotation: 225 },
  { id: 6, x: 55, delay: 0.35, duration: 3.1, color: "#2563eb", size: 9, rotation: 270 },
  { id: 7, x: 65, delay: 0.25, duration: 2.9, color: "#0d2549", size: 11, rotation: 315 },
  { id: 8, x: 75, delay: 0.45, duration: 3.4, color: "#e8c97a", size: 8, rotation: 360 },
  { id: 9, x: 85, delay: 0.18, duration: 2.7, color: "#2563eb", size: 10, rotation: 405 },
  { id: 10, x: 95, delay: 0.38, duration: 3.3, color: "#1b4ca1", size: 6, rotation: 450 },
  { id: 11, x: 10, delay: 0.22, duration: 3.0, color: "#60a5fa", size: 12, rotation: 60 },
  { id: 12, x: 20, delay: 0.42, duration: 2.4, color: "#1b4ca1", size: 7, rotation: 120 },
  { id: 13, x: 30, delay: 0.12, duration: 3.6, color: "#d4af37", size: 9, rotation: 150 },
  { id: 14, x: 40, delay: 0.32, duration: 2.3, color: "#1b4ca1", size: 11, rotation: 210 },
  { id: 15, x: 50, delay: 0.28, duration: 3.7, color: "#0d2549", size: 8, rotation: 240 },
  { id: 16, x: 60, delay: 0.48, duration: 2.2, color: "#2563eb", size: 10, rotation: 300 },
  { id: 17, x: 70, delay: 0.08, duration: 3.8, color: "#60a5fa", size: 6, rotation: 330 },
  { id: 18, x: 80, delay: 0.28, duration: 2.1, color: "#e8c97a", size: 12, rotation: 30 },
  { id: 19, x: 90, delay: 0.18, duration: 3.9, color: "#102f63", size: 7, rotation: 75 },
  { id: 20, x: 8, delay: 0.38, duration: 2.0, color: "#2563eb", size: 9, rotation: 105 },
];

export default function ConfettiEffect() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 pointer-events-none z-50 overflow-hidden"
    >
      {confettiPieces.map((piece) => (
        <motion.div
          key={piece.id}
          initial={{
            x: `${piece.x}vw`,
            y: -20,
            rotate: 0,
            opacity: 1,
          }}
          animate={{
            y: "110vh",
            rotate: piece.rotation + 720,
            opacity: [1, 1, 0],
          }}
          transition={{
            duration: piece.duration,
            delay: piece.delay,
            ease: "linear",
          }}
          style={{
            position: "absolute",
            width: piece.size,
            height: piece.size,
            backgroundColor: piece.color,
            borderRadius: "2px",
          }}
        />
      ))}
    </motion.div>
  );
}
