"use client";

import React, { useEffect, useState, useMemo } from "react";
import { motion } from "framer-motion";

interface HeartItem {
  id: number;
  x: number; // 0 - 100%
  size: number;
  duration: number;
  delay: number;
  opacity: number;
  rotation: number;
  drift: number;
  color: string;
}

const CUTE_PINK_COLORS = [
  "#ff4d8d", // Hot pink
  "#ff80bf", // Sweet pink
  "#ffffff", // White sparkle
  "#ffb6c1", // Soft baby pink
  "#ff6699", // Rose pink
  "#fde047", // Gold star
];

export default function FloatingHearts({ count = 28 }: { count?: number }) {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const hearts: HeartItem[] = useMemo(() => {
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      x: Math.random() * 96 + 2,
      size: Math.floor(Math.random() * 22) + 14, // 14px - 36px
      duration: Math.random() * 8 + 6, // 6s - 14s
      delay: Math.random() * 5,
      opacity: Math.random() * 0.45 + 0.45,
      rotation: Math.random() * 40 - 20,
      drift: (Math.random() - 0.5) * 60,
      color: CUTE_PINK_COLORS[i % CUTE_PINK_COLORS.length],
    }));
  }, [count]);

  const sparkles = useMemo(() => {
    return Array.from({ length: 20 }, (_, i) => ({
      id: i,
      x: Math.random() * 96 + 2,
      y: Math.random() * 96 + 2,
      size: Math.floor(Math.random() * 12) + 12,
      duration: Math.random() * 3 + 2,
      delay: Math.random() * 3,
    }));
  }, []);

  if (!isClient) return null;

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0 select-none">
      {/* Floating Animated Hearts */}
      {hearts.map((h) => (
        <motion.div
          key={`heart-${h.id}`}
          className="absolute"
          style={{
            left: `${h.x}%`,
            bottom: "-50px",
            width: h.size,
            height: h.size,
          }}
          animate={{
            y: ["0vh", "-115vh"],
            x: [0, h.drift, -h.drift * 0.5, 0],
            rotate: [h.rotation, h.rotation + 25, h.rotation - 25, h.rotation],
            opacity: [0, h.opacity, h.opacity, 0],
            scale: [0.8, 1.1, 0.9, 0.8],
          }}
          transition={{
            duration: h.duration,
            repeat: Infinity,
            delay: h.delay,
            ease: "easeInOut",
          }}
        >
          <svg
            viewBox="0 0 24 24"
            fill={h.color}
            style={{
              filter: `drop-shadow(0 2px 4px rgba(255, 77, 141, 0.4))`,
            }}
            className="w-full h-full"
          >
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        </motion.div>
      ))}

      {/* Cute Twinkling Cross Sparkles (From reference background) */}
      {sparkles.map((s) => (
        <motion.div
          key={`sparkle-${s.id}`}
          className="absolute text-white/80"
          style={{
            left: `${s.x}%`,
            top: `${s.y}%`,
            fontSize: s.size,
          }}
          animate={{
            scale: [0, 1.3, 0],
            opacity: [0, 0.9, 0],
            rotate: [0, 45, 90],
          }}
          transition={{
            duration: s.duration,
            repeat: Infinity,
            delay: s.delay,
            ease: "easeInOut",
          }}
        >
          ✦
        </motion.div>
      ))}
    </div>
  );
}
