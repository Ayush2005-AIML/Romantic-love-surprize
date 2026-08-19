"use client";

import React from "react";
import { motion } from "framer-motion";

export default function PinkClouds() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none">
      {/* Subtle Romantic Pink Checkerboard / Sky Grid Texture (from reference image) */}
      <div
        className="absolute inset-0 opacity-15"
        style={{
          backgroundImage: `
            linear-gradient(45deg, #ff80bf 25%, transparent 25%), 
            linear-gradient(-45deg, #ff80bf 25%, transparent 25%), 
            linear-gradient(45deg, transparent 75%, #ff80bf 75%), 
            linear-gradient(-45deg, transparent 75%, #ff80bf 75%)
          `,
          backgroundSize: "28px 28px",
          backgroundPosition: "0 0, 0 14px, 14px -14px, -14px 0px",
        }}
      />

      {/* Top Left Floating Dreamy Cloud */}
      <motion.div
        className="absolute -top-6 -left-10 w-64 h-36 opacity-75"
        animate={{ x: [0, 25, 0], y: [0, 6, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      >
        <svg viewBox="0 0 200 120" fill="#ffffff" className="w-full h-full drop-shadow-md">
          <ellipse cx="60" cy="80" rx="40" ry="30" />
          <ellipse cx="110" cy="70" rx="50" ry="40" />
          <ellipse cx="160" cy="85" rx="35" ry="25" />
          <rect x="30" y="70" width="150" height="30" rx="15" />
        </svg>
      </motion.div>

      {/* Top Right Floating Dreamy Cloud */}
      <motion.div
        className="absolute -top-8 -right-12 w-80 h-44 opacity-80"
        animate={{ x: [0, -30, 0], y: [0, 8, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      >
        <svg viewBox="0 0 240 140" fill="#ffffff" className="w-full h-full drop-shadow-md">
          <ellipse cx="70" cy="90" rx="45" ry="35" />
          <ellipse cx="130" cy="75" rx="60" ry="48" />
          <ellipse cx="190" cy="95" rx="40" ry="30" />
          <rect x="35" y="80" width="180" height="35" rx="18" />
        </svg>
      </motion.div>

      {/* Mid Floating Cloud Left */}
      <motion.div
        className="absolute top-[35%] -left-16 w-52 h-28 opacity-45"
        animate={{ x: [0, 40, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      >
        <svg viewBox="0 0 200 120" fill="#ffffff" className="w-full h-full">
          <ellipse cx="70" cy="70" rx="45" ry="32" />
          <ellipse cx="130" cy="65" rx="45" ry="30" />
        </svg>
      </motion.div>

      {/* Mid Floating Cloud Right */}
      <motion.div
        className="absolute top-[45%] -right-16 w-56 h-30 opacity-45"
        animate={{ x: [0, -40, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      >
        <svg viewBox="0 0 200 120" fill="#ffffff" className="w-full h-full">
          <ellipse cx="70" cy="70" rx="45" ry="32" />
          <ellipse cx="130" cy="65" rx="45" ry="30" />
        </svg>
      </motion.div>

      {/* Bottom Romantic Pixel Skyline / Hills Horizon (from reference image) */}
      <div className="absolute bottom-0 inset-x-0 h-44 sm:h-56 pointer-events-none flex flex-col justify-end">
        {/* Layer 1: Background Hills with Cute Pixel Buildings */}
        <svg
          viewBox="0 0 1200 240"
          preserveAspectRatio="none"
          className="w-full h-36 sm:h-48 text-[#ff80bf]/55 fill-current"
        >
          <path d="M 0,160 Q 150,90 320,130 Q 500,170 680,100 Q 860,50 1020,110 Q 1120,140 1200,120 L 1200,240 L 0,240 Z" />
          {/* Cute City Skyline Silhouettes */}
          <rect x="80" y="80" width="24" height="60" rx="2" fill="#ff66aa" opacity="0.6" />
          <rect x="110" y="60" width="28" height="80" rx="2" fill="#ff4d99" opacity="0.6" />
          <rect x="1050" y="70" width="30" height="70" rx="2" fill="#ff4d99" opacity="0.6" />
          <rect x="1086" y="90" width="22" height="50" rx="2" fill="#ff66aa" opacity="0.6" />
        </svg>

        {/* Layer 2: Foreground Dreamy Fluffy Bottom Clouds Horizon */}
        <div className="absolute bottom-0 inset-x-0 h-24 sm:h-32">
          <svg
            viewBox="0 0 1200 160"
            preserveAspectRatio="none"
            className="w-full h-full text-white/95 fill-current drop-shadow-[0_-6px_16px_rgba(255,105,180,0.3)]"
          >
            <path d="M 0,90 Q 60,40 140,70 Q 240,20 340,60 Q 450,10 560,50 Q 680,15 790,55 Q 900,20 1000,65 Q 1110,35 1200,80 L 1200,160 L 0,160 Z" />
          </svg>
        </div>

        {/* Tiny Cute Pixel Flower / Heart at bottom corner */}
        <div className="absolute bottom-4 right-8 sm:right-16 text-xl sm:text-2xl animate-bounce">
          🌸
        </div>
        <div className="absolute bottom-5 left-8 sm:left-16 text-lg sm:text-xl animate-pulse">
          ✨
        </div>
      </div>
    </div>
  );
}
