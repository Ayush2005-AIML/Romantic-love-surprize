"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface ClickHeart {
  id: number;
  x: number;
  y: number;
  size: number;
  color: string;
  rotation: number;
}

const BURST_COLORS = ["#ff4d6d", "#ff758f", "#f43f5e", "#fb7185", "#fda4af", "#ffffff"];

export default function InteractiveLoveCanvas() {
  const [clickHearts, setClickHearts] = useState<ClickHeart[]>([]);

  useEffect(() => {
    const handleGlobalClick = (e: MouseEvent | TouchEvent) => {
      let clientX = 0;
      let clientY = 0;

      if ("touches" in e) {
        if (e.touches.length > 0) {
          clientX = e.touches[0].clientX;
          clientY = e.touches[0].clientY;
        } else {
          return;
        }
      } else {
        clientX = e.clientX;
        clientY = e.clientY;
      }

      // Spawn 3 tiny hearts around click
      const newHearts: ClickHeart[] = Array.from({ length: 3 }, (_, i) => ({
        id: Date.now() + i + Math.random(),
        x: clientX + (Math.random() - 0.5) * 30,
        y: clientY + (Math.random() - 0.5) * 30,
        size: Math.random() * 12 + 14,
        color: BURST_COLORS[Math.floor(Math.random() * BURST_COLORS.length)],
        rotation: (Math.random() - 0.5) * 45,
      }));

      setClickHearts((prev) => [...prev.slice(-20), ...newHearts]);
    };

    window.addEventListener("click", handleGlobalClick);
    return () => {
      window.removeEventListener("click", handleGlobalClick);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-40 overflow-hidden">
      <AnimatePresence>
        {clickHearts.map((heart) => (
          <motion.div
            key={heart.id}
            initial={{
              x: heart.x - heart.size / 2,
              y: heart.y - heart.size / 2,
              opacity: 1,
              scale: 0.6,
              rotate: heart.rotation,
            }}
            animate={{
              y: heart.y - 70 - Math.random() * 30,
              x: heart.x + (Math.random() - 0.5) * 40,
              opacity: 0,
              scale: 1.4,
              rotate: heart.rotation + (Math.random() - 0.5) * 30,
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.85, ease: "easeOut" }}
            onAnimationComplete={() => {
              setClickHearts((prev) => prev.filter((h) => h.id !== heart.id));
            }}
            className="absolute select-none"
            style={{ width: heart.size, height: heart.size }}
          >
            <svg
              viewBox="0 0 24 24"
              fill={heart.color}
              className="w-full h-full drop-shadow-[0_0_8px_rgba(244,63,94,0.8)]"
            >
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
