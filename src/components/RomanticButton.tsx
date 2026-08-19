"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface RomanticButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  size?: "sm" | "md" | "lg" | "xl";
  scaleMultiplier?: number;
  glowLevel?: "sm" | "md" | "lg" | "intense";
  icon?: React.ReactNode;
  ariaLabel?: string;
  pulse?: boolean;
}

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  color: string;
}

export default function RomanticButton({
  children,
  onClick,
  className = "",
  size = "md",
  scaleMultiplier = 1,
  icon,
  ariaLabel,
  pulse = true,
}: RomanticButtonProps) {
  const [particles, setParticles] = useState<Particle[]>([]);

  const spawnHoverParticles = () => {
    const newParticles: Particle[] = Array.from({ length: 6 }, (_, i) => ({
      id: Date.now() + i,
      x: (Math.random() - 0.5) * 80,
      y: -(Math.random() * 40 + 20),
      size: Math.random() * 8 + 8,
      color: i % 2 === 0 ? "#ff80bf" : "#ffffff",
    }));
    setParticles((prev) => [...prev.slice(-12), ...newParticles]);
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    const burst: Particle[] = Array.from({ length: 8 }, (_, i) => ({
      id: Date.now() + i,
      x: (Math.random() - 0.5) * 100,
      y: (Math.random() - 0.5) * 60 - 20,
      size: Math.random() * 12 + 8,
      color: ["#ffffff", "#ff80bf", "#ff3388", "#fde047"][i % 4],
    }));
    setParticles((prev) => [...prev.slice(-14), ...burst]);
  };

  const sizeClasses = {
    sm: "px-6 py-2 text-sm sm:text-base",
    md: "px-8 py-3 text-base sm:text-lg",
    lg: "px-10 py-3.5 sm:py-4 text-lg sm:text-xl",
    xl: "px-12 py-4 sm:py-5 text-xl sm:text-2xl font-bold",
  }[size];

  return (
    <div className="relative inline-flex items-center justify-center select-none">
      {/* Floating Micro Hearts on Hover/Click */}
      <AnimatePresence>
        {particles.map((p) => (
          <motion.div
            key={p.id}
            className="absolute pointer-events-none z-30"
            initial={{ x: 0, y: 0, opacity: 1, scale: 0.5 }}
            animate={{
              x: p.x,
              y: p.y,
              opacity: 0,
              scale: 1.2,
              rotate: (Math.random() - 0.5) * 60,
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            onAnimationComplete={() => {
              setParticles((prev) => prev.filter((item) => item.id !== p.id));
            }}
            style={{ width: p.size, height: p.size }}
          >
            <svg viewBox="0 0 24 24" fill={p.color} className="w-full h-full drop-shadow">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          </motion.div>
        ))}
      </AnimatePresence>

      {/* Button Ambient Soft Glow */}
      <motion.div
        className="absolute inset-0 rounded-2xl bg-pink-500/45 blur-lg pointer-events-none"
        animate={
          pulse
            ? {
                scale: [1, 1.12, 1.04, 1.16, 1],
                opacity: [0.6, 0.9, 0.7, 0.95, 0.6],
              }
            : {}
        }
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Cute Glossy 3D Button (Matching Reference YES Button) */}
      <motion.button
        type="button"
        aria-label={ariaLabel}
        onClick={onClick}
        onPointerDown={handlePointerDown}
        onMouseEnter={spawnHoverParticles}
        style={{ scale: scaleMultiplier }}
        whileHover={{
          scale: scaleMultiplier * 1.05,
          transition: { duration: 0.15 },
        }}
        whileTap={{
          scale: scaleMultiplier * 0.95,
          transition: { duration: 0.1 },
        }}
        className={`relative z-10 flex items-center justify-center gap-2 rounded-2xl font-cute font-bold tracking-wide text-white bg-gradient-to-b from-[#ff3377] via-[#f0135d] to-[#d6004b] border-2 border-white/80 border-b-4 border-b-[#990033] shadow-[0_8px_20px_rgba(255,42,109,0.45),inset_0_2px_2px_rgba(255,255,255,0.7)] cursor-pointer overflow-hidden transition-all duration-200 ${sizeClasses} ${className}`}
      >
        {/* Glossy Top Reflection Pill */}
        <div className="absolute top-1 inset-x-3 h-2 rounded-full bg-white/40 pointer-events-none" />

        {/* Button Content */}
        <span className="relative z-10 drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)] flex items-center gap-2">
          {children}
          {icon && <span className="inline-block">{icon}</span>}
        </span>
      </motion.button>
    </div>
  );
}
