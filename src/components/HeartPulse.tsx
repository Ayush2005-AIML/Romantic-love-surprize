"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { romanticAudio } from "@/utils/audio";

interface HeartPulseProps {
  isCracking?: boolean;
  size?: number;
  celebrationMode?: boolean;
  onRepairComplete?: () => void;
  innerContent?: React.ReactNode;
}

interface Shard {
  id: number;
  x: number;
  y: number;
  targetX: number;
  targetY: number;
  rotate: number;
  scale: number;
}

export default function HeartPulse({
  isCracking = false,
  size = 180,
  celebrationMode = false,
  onRepairComplete,
  innerContent,
}: HeartPulseProps) {
  const [crackPhase, setCrackPhase] = useState<"idle" | "cracking" | "split" | "repairing">("idle");
  const [shards, setShards] = useState<Shard[]>([]);

  useEffect(() => {
    if (isCracking) {
      // 1. Start cracking sequence
      setCrackPhase("cracking");
      romanticAudio.playCrackSound();

      // Generate falling broken shards
      const newShards: Shard[] = Array.from({ length: 8 }, (_, i) => ({
        id: Date.now() + i,
        x: (Math.random() - 0.5) * 30,
        y: (Math.random() - 0.5) * 20,
        targetX: (Math.random() - 0.5) * 120,
        targetY: Math.random() * 90 + 70,
        rotate: (Math.random() - 0.5) * 180,
        scale: Math.random() * 0.4 + 0.3,
      }));
      setShards(newShards);

      // 2. Split phase
      const splitTimer = setTimeout(() => {
        setCrackPhase("split");
      }, 350);

      // 3. Repair phase begins
      const repairTimer = setTimeout(() => {
        setCrackPhase("repairing");
        romanticAudio.playRepairSound();
      }, 1200);

      // 4. Return to normal idle
      const doneTimer = setTimeout(() => {
        setCrackPhase("idle");
        setShards([]);
        if (onRepairComplete) onRepairComplete();
      }, 2100);

      return () => {
        clearTimeout(splitTimer);
        clearTimeout(repairTimer);
        clearTimeout(doneTimer);
      };
    } else {
      setCrackPhase("idle");
      setShards([]);
    }
  }, [isCracking, onRepairComplete]);

  const isSplit = crackPhase === "split" || crackPhase === "cracking";
  const isRepairing = crackPhase === "repairing";

  return (
    <div
      className="relative flex items-center justify-center select-none"
      style={{ width: size, height: size }}
    >
      {/* Ambient Pulsing Glow Underlay */}
      <motion.div
        className="absolute inset-0 rounded-full blur-2xl pointer-events-none"
        style={{
          background: celebrationMode
            ? "radial-gradient(circle, rgba(244, 63, 94, 0.9) 0%, rgba(225, 29, 72, 0.4) 60%, transparent 100%)"
            : isRepairing
            ? "radial-gradient(circle, rgba(251, 191, 36, 0.8) 0%, rgba(244, 63, 94, 0.5) 60%, transparent 100%)"
            : "radial-gradient(circle, rgba(244, 63, 94, 0.6) 0%, rgba(225, 29, 72, 0.25) 70%, transparent 100%)",
        }}
        animate={
          celebrationMode
            ? { scale: [1, 1.4, 1.15, 1.35, 1], opacity: [0.8, 1, 0.85, 1, 0.8] }
            : isSplit
            ? { scale: [1, 0.85], opacity: [0.6, 0.25] }
            : isRepairing
            ? { scale: [0.9, 1.5, 1.1], opacity: [0.4, 1, 0.7] }
            : { scale: [1, 1.22, 1.05, 1.28, 1], opacity: [0.55, 0.95, 0.7, 1, 0.55] }
        }
        transition={{
          duration: celebrationMode ? 1.4 : isSplit ? 0.4 : isRepairing ? 0.9 : 1.6,
          repeat: isSplit || isRepairing ? 0 : Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Main Heart Container with Natural Heartbeat Physics */}
      <motion.div
        className="relative w-full h-full flex items-center justify-center"
        animate={
          isSplit
            ? {
                x: [-6, 6, -5, 5, -2, 2, 0],
                y: [-3, 3, -2, 2, -1, 1, 0],
                rotate: [-2, 2, -1.5, 1.5, 0],
                scale: 0.95,
              }
            : isRepairing
            ? {
                scale: [0.95, 1.18, 1],
                filter: [
                  "drop-shadow(0 0 20px rgba(251, 191, 36, 0.5))",
                  "drop-shadow(0 0 50px rgba(251, 191, 36, 0.95)) drop-shadow(0 0 35px rgba(244, 63, 94, 0.8))",
                  "drop-shadow(0 0 25px rgba(244, 63, 94, 0.6))",
                ],
              }
            : celebrationMode
            ? {
                scale: [1, 1.18, 1.06, 1.25, 1],
                filter: [
                  "drop-shadow(0 0 30px rgba(244, 63, 94, 0.75))",
                  "drop-shadow(0 0 65px rgba(244, 63, 94, 1)) drop-shadow(0 0 100px rgba(251, 113, 133, 0.6))",
                  "drop-shadow(0 0 35px rgba(244, 63, 94, 0.8))",
                  "drop-shadow(0 0 70px rgba(244, 63, 94, 1))",
                  "drop-shadow(0 0 30px rgba(244, 63, 94, 0.75))",
                ],
              }
            : {
                scale: [1, 1.14, 1.04, 1.2, 1],
                filter: [
                  "drop-shadow(0 0 20px rgba(244, 63, 94, 0.6))",
                  "drop-shadow(0 0 45px rgba(244, 63, 94, 0.9))",
                  "drop-shadow(0 0 25px rgba(244, 63, 94, 0.65))",
                  "drop-shadow(0 0 55px rgba(244, 63, 94, 0.95))",
                  "drop-shadow(0 0 20px rgba(244, 63, 94, 0.6))",
                ],
              }
        }
        transition={{
          duration: isSplit ? 0.5 : isRepairing ? 0.9 : celebrationMode ? 1.4 : 1.6,
          repeat: isSplit || isRepairing ? 0 : Infinity,
          ease: isSplit ? "easeInOut" : [0.215, 0.61, 0.355, 1],
        }}
      >
        <svg
          viewBox="0 0 100 100"
          className="w-full h-full overflow-visible"
        >
          <defs>
            {/* Romantic Gradient */}
            <linearGradient id="heartGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ff4d6d" />
              <stop offset="45%" stopColor="#e11d48" />
              <stop offset="85%" stopColor="#9f1239" />
              <stop offset="100%" stopColor="#5c061d" />
            </linearGradient>

            {/* Radiant Highlight Gradient */}
            <linearGradient id="heartHighlight" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="rgba(255, 255, 255, 0.65)" />
              <stop offset="100%" stopColor="rgba(255, 255, 255, 0)" />
            </linearGradient>

            {/* Golden Repair Glow */}
            <linearGradient id="goldGlow" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fffbeb" />
              <stop offset="50%" stopColor="#fbbf24" />
              <stop offset="100%" stopColor="#f59e0b" />
            </linearGradient>

            {/* Split Masks */}
            <clipPath id="leftHalfClip">
              <rect x="0" y="0" width="50" height="100" />
            </clipPath>
            <clipPath id="rightHalfClip">
              <rect x="50" y="0" width="50" height="100" />
            </clipPath>
          </defs>

          {/* Left Lobe (Splits Left on Crack) */}
          <motion.g
            clipPath="url(#leftHalfClip)"
            animate={
              isSplit
                ? { x: -7, y: 3, rotate: -6, transformOrigin: "50% 90%" }
                : isRepairing
                ? { x: 0, y: 0, rotate: 0 }
                : { x: 0, y: 0, rotate: 0 }
            }
            transition={{ duration: isSplit ? 0.35 : 0.6, ease: "easeOut" }}
          >
            <path
              d="M 50,88 C 47,85 10,60 10,32 C 10,16 22,6 36,6 C 44,6 48,11 50,15 C 52,11 56,6 64,6 C 78,6 90,16 90,32 C 90,60 53,85 50,88 Z"
              fill="url(#heartGradient)"
            />
            {/* Top Left Specular Highlight */}
            <ellipse
              cx="32"
              cy="22"
              rx="12"
              ry="7"
              transform="rotate(-30 32 22)"
              fill="url(#heartHighlight)"
            />
          </motion.g>

          {/* Right Lobe (Splits Right on Crack) */}
          <motion.g
            clipPath="url(#rightHalfClip)"
            animate={
              isSplit
                ? { x: 7, y: 3, rotate: 6, transformOrigin: "50% 90%" }
                : isRepairing
                ? { x: 0, y: 0, rotate: 0 }
                : { x: 0, y: 0, rotate: 0 }
            }
            transition={{ duration: isSplit ? 0.35 : 0.6, ease: "easeOut" }}
          >
            <path
              d="M 50,88 C 47,85 10,60 10,32 C 10,16 22,6 36,6 C 44,6 48,11 50,15 C 52,11 56,6 64,6 C 78,6 90,16 90,32 C 90,60 53,85 50,88 Z"
              fill="url(#heartGradient)"
            />
          </motion.g>

          {/* Dynamic Jagged Crack Line */}
          <AnimatePresence>
            {(isSplit || isRepairing) && (
              <motion.path
                d="M 50,15 L 47,28 L 54,40 L 46,54 L 53,68 L 48,78 L 50,88"
                fill="none"
                stroke={isRepairing ? "url(#goldGlow)" : "rgba(255, 235, 238, 0.95)"}
                strokeWidth={isRepairing ? 4 : 3}
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={
                  isRepairing
                    ? {
                        pathLength: [1, 0.5, 0],
                        opacity: [1, 0.8, 0],
                        strokeWidth: [4, 6, 0],
                      }
                    : {
                        pathLength: 1,
                        opacity: 1,
                      }
                }
                exit={{ opacity: 0 }}
                transition={{
                  duration: isRepairing ? 0.8 : 0.25,
                  ease: "easeInOut",
                }}
                style={{
                  filter: isRepairing
                    ? "drop-shadow(0 0 8px rgba(251, 191, 36, 1))"
                    : "drop-shadow(0 0 4px rgba(0, 0, 0, 0.5))",
                }}
              />
            )}
          </AnimatePresence>

          {/* Golden Repair Sparkles Halo */}
          {isRepairing && (
            <motion.circle
              cx="50"
              cy="50"
              r="40"
              fill="none"
              stroke="url(#goldGlow)"
              strokeWidth="3"
              strokeDasharray="4 8"
              initial={{ scale: 0.7, opacity: 0, rotate: 0 }}
              animate={{
                scale: [0.7, 1.4],
                opacity: [0, 1, 0],
                rotate: 180,
              }}
              transition={{ duration: 0.9, ease: "easeOut" }}
              style={{ filter: "drop-shadow(0 0 12px rgba(251, 191, 36, 1))" }}
            />
          )}
        </svg>

        {/* Falling Broken Shards */}
        <AnimatePresence>
          {shards.map((shard) => (
            <motion.div
              key={shard.id}
              className="absolute pointer-events-none"
              style={{
                top: "50%",
                left: "50%",
                width: 14,
                height: 14,
              }}
              initial={{
                x: shard.x,
                y: shard.y,
                opacity: 1,
                scale: shard.scale,
                rotate: 0,
              }}
              animate={{
                x: shard.targetX,
                y: shard.targetY,
                opacity: [1, 0.9, 0],
                rotate: shard.rotate,
                scale: [shard.scale, shard.scale * 0.7],
              }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.9, ease: "easeIn" }}
            >
              <svg viewBox="0 0 24 24" className="w-full h-full text-rose-300 drop-shadow-md fill-current">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
            </motion.div>
          ))}
        </AnimatePresence>

        {/* Custom Inner Content / Emoji Overlay */}
        {innerContent && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            {innerContent}
          </div>
        )}
      </motion.div>
    </div>
  );
}
