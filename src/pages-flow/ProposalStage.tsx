"use client";

import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import CuteCatHeart from "@/components/CuteCatHeart";
import RomanticButton from "@/components/RomanticButton";

interface ProposalStageProps {
  onYes: () => void;
}

const NO_MESSAGES = [
  "Are you sure? 🥺",
  "Think about it again... ❤️",
  "My heart might break 💔",
  "Please don't do this to me 😭❤️",
  "You're really making me work for this 😭",
  "My heart is still waiting for you ❤️",
  "Okay... one more chance? 🥺",
  "Look at that YES button calling you! 🥰💖",
  "There's only one answer in your heart... ✨❤️",
  "Say YES already, sweetheart! 🌹",
];

const YES_SCALES = [1.0, 1.16, 1.32, 1.5, 1.7, 1.95, 2.2];

export default function ProposalStage({ onYes }: ProposalStageProps) {
  const [noCount, setNoCount] = useState(0);
  const [isSad, setIsSad] = useState(false);
  const [currentMessage, setCurrentMessage] = useState<string | null>(null);
  const [noPosition, setNoPosition] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement | null>(null);

  const handleNoAttempt = (e?: React.MouseEvent | React.TouchEvent) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }

    const nextCount = noCount + 1;
    setNoCount(nextCount);

    // Trigger character sad & repair animation
    setIsSad(true);

    // Pick cute message
    const msgIndex = (nextCount - 1) % NO_MESSAGES.length;
    setCurrentMessage(NO_MESSAGES[msgIndex]);

    // Dodge button
    dodgeNoButton();
  };

  const dodgeNoButton = () => {
    const angles = [45, 135, 225, 315, 90, 270, 0, 180];
    const chosenAngle = angles[Math.floor(Math.random() * angles.length)];
    const distance = Math.floor(Math.random() * 50) + 70; // 70px - 120px

    const rad = (chosenAngle * Math.PI) / 180;
    const newX = Math.round(Math.cos(rad) * distance);
    const newY = Math.round(Math.sin(rad) * (distance * 0.65));

    setNoPosition({ x: newX, y: newY });
  };

  const currentScale =
    noCount < YES_SCALES.length
      ? YES_SCALES[noCount]
      : YES_SCALES[YES_SCALES.length - 1];

  return (
    <div
      ref={containerRef}
      className="relative h-[100dvh] w-full flex flex-col items-center justify-between p-4 sm:p-6 md:p-8 z-10 select-none overflow-hidden font-cute"
    >
      {/* Header & Character Card (Styled like reference) */}
      <div className="w-full flex flex-col items-center pt-2 sm:pt-4 z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative flex items-center justify-center mb-1"
        >
          <CuteCatHeart
            isSad={isSad}
            size={185}
            onRepairComplete={() => setIsSad(false)}
          />
        </motion.div>

        {/* Main Question (Reference Styled Typography) */}
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-4xl sm:text-5xl md:text-6xl font-bold text-center text-retro-pink-title tracking-tight mt-1"
        >
          Will You Be Mine?
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.35 }}
          className="text-xs sm:text-sm md:text-base font-bold text-center mt-1 tracking-wide text-retro-pink-sub max-w-md"
        >
          I have one very important question for you... ❤️
        </motion.p>

        {/* Cute Speech Bubble on No Attempt */}
        <div className="h-12 flex items-center justify-center mt-1 px-4">
          <AnimatePresence mode="wait">
            {currentMessage && (
              <motion.div
                key={currentMessage + noCount}
                initial={{ opacity: 0, y: 8, scale: 0.85 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.9 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="px-5 py-2 rounded-2xl cute-speech-bubble font-bold text-base sm:text-xl text-center flex items-center gap-2"
              >
                <span>{currentMessage}</span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Button Action Arena (Reference YES/NO Buttons) */}
      <div className="w-full flex-1 flex flex-col items-center justify-center relative z-20 my-auto">
        <div className="relative flex flex-col sm:flex-row items-center justify-center gap-5 sm:gap-8 w-full max-w-md min-h-[140px]">
          {/* YES BUTTON (Hot Pink 3D Glossy Button) */}
          <motion.div
            layout
            transition={{ type: "spring", stiffness: 350, damping: 25 }}
            className="z-30 flex items-center justify-center"
          >
            <RomanticButton
              size={noCount >= 3 ? "xl" : "lg"}
              scaleMultiplier={currentScale}
              onClick={onYes}
              ariaLabel="Yes, I will be yours"
              className="text-lg sm:text-xl md:text-2xl whitespace-nowrap"
              icon={<span className="text-xl animate-bounce">✨</span>}
            >
              YES+
            </RomanticButton>
          </motion.div>

          {/* NO BUTTON (White Pill with Pink Border from Reference) */}
          <motion.div
            className="relative z-20"
            animate={{
              x: noPosition.x,
              y: noPosition.y,
            }}
            transition={{
              type: "spring",
              stiffness: 450,
              damping: 24,
            }}
          >
            <motion.button
              type="button"
              onClick={handleNoAttempt}
              onMouseEnter={handleNoAttempt}
              onTouchStart={handleNoAttempt}
              whileHover={{ scale: 0.95 }}
              whileTap={{ scale: 0.85 }}
              aria-label="No"
              className="px-8 py-3 rounded-2xl text-base sm:text-lg font-bold text-[#881337] bg-white/95 hover:bg-white border-2 border-[#ff80bf] border-b-4 border-b-[#e6005c] shadow-[0_6px_15px_rgba(255,105,180,0.3)] transition-all cursor-pointer select-none whitespace-nowrap"
            >
              No
            </motion.button>
          </motion.div>
        </div>

        {/* Playful Hint text */}
        {noCount >= 3 && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-xs sm:text-sm text-[#881337] font-bold mt-3 tracking-wider text-center"
          >
            (Hint: The &apos;No&apos; button seems shy, but &apos;YES&apos; is waiting for you! 🥰)
          </motion.p>
        )}
      </div>

      {/* Footer */}
      <div className="pb-3 text-xs sm:text-sm text-[#881337]/70 font-bold text-center">
        Made with all my heart ❤️
      </div>
    </div>
  );
}
