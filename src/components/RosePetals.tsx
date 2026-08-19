"use client";

import React, { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";

interface Petal {
  id: number;
  x: number;
  size: number;
  duration: number;
  delay: number;
  rotateZ: number;
  rotateY: number;
  sway: number;
  opacity: number;
}

export default function RosePetals({ count = 18 }: { count?: number }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const petals: Petal[] = useMemo(() => {
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      x: Math.random() * 96 + 2,
      size: Math.floor(Math.random() * 14) + 16, // 16px - 30px
      duration: Math.random() * 6 + 7, // 7s - 13s
      delay: Math.random() * 5,
      rotateZ: Math.random() * 360,
      rotateY: Math.random() * 180,
      sway: (Math.random() - 0.5) * 80,
      opacity: Math.random() * 0.4 + 0.5,
    }));
  }, [count]);

  if (!mounted) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-10 overflow-hidden select-none">
      {petals.map((petal) => (
        <motion.div
          key={`petal-${petal.id}`}
          className="absolute"
          style={{
            left: `${petal.x}%`,
            top: "-40px",
            width: petal.size,
            height: petal.size * 1.3,
          }}
          animate={{
            y: ["0vh", "110vh"],
            x: [0, petal.sway, -petal.sway * 0.6, 0],
            rotateZ: [petal.rotateZ, petal.rotateZ + 180, petal.rotateZ + 360],
            rotateY: [petal.rotateY, petal.rotateY + 360],
            opacity: [0, petal.opacity, petal.opacity, 0],
          }}
          transition={{
            duration: petal.duration,
            repeat: Infinity,
            delay: petal.delay,
            ease: "easeInOut",
          }}
        >
          {/* SVG Rose Petal shape */}
          <svg
            viewBox="0 0 30 40"
            className="w-full h-full drop-shadow-[0_2px_8px_rgba(159,18,57,0.6)]"
          >
            <defs>
              <linearGradient
                id={`petalGrad-${petal.id}`}
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#ff4d6d" />
                <stop offset="50%" stopColor="#e11d48" />
                <stop offset="100%" stopColor="#9f1239" />
              </linearGradient>
            </defs>
            <path
              d="M 15,2 C 26,6 30,22 24,34 C 18,42 12,42 6,34 C 0,22 4,6 15,2 Z"
              fill={`url(#petalGrad-${petal.id})`}
            />
            {/* Subtle petal vein */}
            <path
              d="M 15,5 Q 15,22 15,36"
              stroke="rgba(255, 255, 255, 0.3)"
              strokeWidth="0.8"
              fill="none"
            />
          </svg>
        </motion.div>
      ))}
    </div>
  );
}
