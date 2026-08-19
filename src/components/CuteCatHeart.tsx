"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { romanticAudio } from "@/utils/audio";

interface CuteCatHeartProps {
  isSad?: boolean;
  isCelebrating?: boolean;
  onRepairComplete?: () => void;
  size?: number;
}

export default function CuteCatHeart({
  isSad = false,
  isCelebrating = false,
  onRepairComplete,
  size = 220,
}: CuteCatHeartProps) {
  const [animState, setAnimState] = useState<"idle" | "sad" | "repairing" | "happy">(
    "idle"
  );

  useEffect(() => {
    if (isCelebrating) {
      setAnimState("happy");
      return;
    }

    if (isSad) {
      setAnimState("sad");
      romanticAudio.playCrackSound();

      const repairTimer = setTimeout(() => {
        setAnimState("repairing");
        romanticAudio.playRepairSound();
      }, 1000);

      const doneTimer = setTimeout(() => {
        setAnimState("idle");
        if (onRepairComplete) onRepairComplete();
      }, 1900);

      return () => {
        clearTimeout(repairTimer);
        clearTimeout(doneTimer);
      };
    } else {
      setAnimState("idle");
    }
  }, [isSad, isCelebrating, onRepairComplete]);

  return (
    <div
      className="relative flex items-center justify-center select-none"
      style={{ width: size, height: size }}
    >
      {/* Outer Romantic Glowing Halo */}
      <motion.div
        className="absolute inset-0 rounded-3xl bg-pink-400/40 blur-2xl pointer-events-none"
        animate={{
          scale: animState === "happy" ? [1, 1.3, 1] : [1, 1.12, 1],
          opacity: animState === "happy" ? [0.8, 1, 0.8] : [0.5, 0.8, 0.5],
        }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Retro Pink Photo Card Frame (Direct reference design) */}
      <motion.div
        className="relative w-full h-full rounded-3xl bg-gradient-to-b from-[#2a1727] to-[#160c15] p-3 border-4 border-[#ff75a0] shadow-[0_12px_35px_rgba(255,105,180,0.5),inset_0_2px_4px_rgba(255,255,255,0.4)] flex items-center justify-center overflow-hidden"
        animate={
          animState === "sad"
            ? {
                x: [-6, 6, -5, 5, -2, 2, 0],
                rotate: [-3, 3, -2, 2, 0],
              }
            : animState === "happy"
            ? {
                y: [0, -8, 0],
                scale: [1, 1.05, 1],
              }
            : {
                y: [0, -3, 0],
              }
        }
        transition={{
          duration: animState === "sad" ? 0.45 : animState === "happy" ? 1.2 : 3,
          repeat: animState === "sad" ? 0 : Infinity,
          ease: "easeInOut",
        }}
      >
        {/* Frame Corner Hearts */}
        <div className="absolute top-2 left-2 text-xs text-pink-400">♥</div>
        <div className="absolute top-2 right-2 text-xs text-pink-400">♥</div>
        <div className="absolute bottom-2 left-2 text-xs text-pink-400">♥</div>
        <div className="absolute bottom-2 right-2 text-xs text-pink-400">♥</div>

        {/* Ambient Inner Stardust */}
        <div className="absolute inset-0 bg-radial-gradient from-pink-500/15 via-transparent to-transparent pointer-events-none" />

        {/* Adorable Shy Cat / Character SVG */}
        <svg
          viewBox="0 0 200 200"
          className="w-full h-full drop-shadow-[0_4px_12px_rgba(0,0,0,0.5)]"
        >
          <defs>
            <linearGradient id="catBodyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#f3e8ff" />
            </linearGradient>
            <linearGradient id="heartPinkGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ff4d8d" />
              <stop offset="100%" stopColor="#e11d48" />
            </linearGradient>
          </defs>

          {/* Ears */}
          <polygon
            points="60,85 45,45 85,65"
            fill="#ffffff"
            stroke="#4a253b"
            strokeWidth="5"
            strokeLinejoin="round"
          />
          <polygon points="62,80 52,55 78,68" fill="#ffb6c1" />

          <polygon
            points="140,85 155,45 115,65"
            fill="#ffffff"
            stroke="#4a253b"
            strokeWidth="5"
            strokeLinejoin="round"
          />
          <polygon points="138,80 148,55 122,68" fill="#ffb6c1" />

          {/* Body */}
          <ellipse
            cx="100"
            cy="140"
            rx="45"
            ry="40"
            fill="url(#catBodyGrad)"
            stroke="#4a253b"
            strokeWidth="5"
          />

          {/* Tail */}
          <path
            d="M 140,150 Q 170,145 165,125 Q 160,115 150,125"
            fill="none"
            stroke="#4a253b"
            strokeWidth="6"
            strokeLinecap="round"
          />

          {/* Head */}
          <ellipse
            cx="100"
            cy="100"
            rx="52"
            ry="44"
            fill="url(#catBodyGrad)"
            stroke="#4a253b"
            strokeWidth="5"
          />

          {/* Blushing Cheeks */}
          <ellipse cx="70" cy="112" rx="10" ry="6" fill="#ff80bf" opacity="0.8" />
          <ellipse cx="130" cy="112" rx="10" ry="6" fill="#ff80bf" opacity="0.8" />

          {/* Eyes & Expressions */}
          {animState === "sad" ? (
            /* Sad teary puppy eyes */
            <g>
              <path
                d="M 72,98 Q 80,90 88,96"
                stroke="#331828"
                strokeWidth="4.5"
                fill="none"
                strokeLinecap="round"
              />
              <path
                d="M 112,96 Q 120,90 128,98"
                stroke="#331828"
                strokeWidth="4.5"
                fill="none"
                strokeLinecap="round"
              />
              {/* Tear drops */}
              <circle cx="70" cy="106" r="3.5" fill="#60a5fa" />
              <circle cx="130" cy="106" r="3.5" fill="#60a5fa" />
              {/* Sad Mouth */}
              <path
                d="M 94,118 Q 100,112 106,118"
                stroke="#331828"
                strokeWidth="3.5"
                fill="none"
                strokeLinecap="round"
              />
            </g>
          ) : animState === "happy" ? (
            /* Happy joyful heart-eyes */
            <g>
              <path
                d="M 75,98 A 5,5 0 0,0 70,93 A 5,5 0 0,0 65,98 Q 65,104 70,108 L 75,108 Q 80,104 80,98 A 5,5 0 0,0 75,93 Z"
                fill="#ff2a6d"
              />
              <path
                d="M 125,98 A 5,5 0 0,0 120,93 A 5,5 0 0,0 115,98 Q 115,104 120,108 L 125,108 Q 130,104 130,98 A 5,5 0 0,0 125,93 Z"
                fill="#ff2a6d"
              />
              {/* Big Smile */}
              <path
                d="M 92,112 Q 100,126 108,112"
                stroke="#331828"
                strokeWidth="3.5"
                fill="#ff80bf"
                strokeLinecap="round"
              />
            </g>
          ) : (
            /* Shy cute eyes (like reference image) */
            <g>
              <ellipse cx="78" cy="98" rx="4.5" ry="6.5" fill="#331828" />
              <circle cx="76" cy="96" r="2" fill="#ffffff" />
              <ellipse cx="122" cy="98" rx="4.5" ry="6.5" fill="#331828" />
              <circle cx="120" cy="96" r="2" fill="#ffffff" />
              {/* Shy '3' cute cat mouth */}
              <path
                d="M 94,110 Q 98,116 100,111 Q 102,116 106,110"
                stroke="#331828"
                strokeWidth="3.5"
                fill="none"
                strokeLinecap="round"
              />
            </g>
          )}

          {/* Little Front Paws holding a Heart */}
          <ellipse
            cx="86"
            cy="144"
            rx="9"
            ry="11"
            fill="#ffffff"
            stroke="#4a253b"
            strokeWidth="4"
          />
          <ellipse
            cx="114"
            cy="144"
            rx="9"
            ry="11"
            fill="#ffffff"
            stroke="#4a253b"
            strokeWidth="4"
          />

          {/* Beating Heart in hands */}
          <motion.g
            animate={{ scale: [1, 1.15, 1] }}
            transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
            transform="translate(85, 130) scale(0.65)"
          >
            <path
              d="M 24,7 C 22,2 14,0 8,5 C 2,10 0,18 2,24 C 5,34 24,46 24,46 C 24,46 43,34 46,24 C 48,18 46,10 40,5 C 34,0 26,2 24,7 Z"
              fill="url(#heartPinkGrad)"
              stroke="#ffffff"
              strokeWidth="2"
            />
          </motion.g>

          {/* Golden Repair Sparkles */}
          {animState === "repairing" && (
            <motion.circle
              cx="100"
              cy="100"
              r="70"
              fill="none"
              stroke="#fbbf24"
              strokeWidth="4"
              strokeDasharray="6 10"
              initial={{ scale: 0.7, opacity: 0, rotate: 0 }}
              animate={{ scale: [0.7, 1.3], opacity: [0, 1, 0], rotate: 180 }}
              transition={{ duration: 0.9 }}
            />
          )}
        </svg>

        {/* Orbiting Sparkles */}
        <div className="absolute top-2 right-3 text-amber-300 text-lg animate-pulse">
          ✨
        </div>
        <div className="absolute bottom-3 left-3 text-pink-300 text-sm animate-bounce">
          💖
        </div>
      </motion.div>
    </div>
  );
}
