"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import CuteCatHeart from "@/components/CuteCatHeart";
import RomanticButton from "@/components/RomanticButton";
import { romanticAudio } from "@/utils/audio";
import confetti from "canvas-confetti";

export default function CelebrationStage() {
  const [kissCount, setKissCount] = useState(0);

  useEffect(() => {
    // Start music seamlessly
    romanticAudio.startMusic();
  }, []);

  const triggerLoveBurst = () => {
    setKissCount((prev) => prev + 1);
    romanticAudio.playCelebrationSound();

    confetti({
      particleCount: 60,
      spread: 100,
      origin: { y: 0.6 },
      colors: ["#ff4d6d", "#ff80bf", "#fde047", "#ffffff", "#ff1493"],
    });
  };

  const lineVariants: import("framer-motion").Variants = {
    hidden: { opacity: 0, y: 15, scale: 0.95 },
    visible: (custom: number) => ({
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        delay: custom * 0.6 + 0.25,
        duration: 0.8,
        ease: [0.215, 0.61, 0.355, 1] as const,
      },
    }),
  };

  return (
    <div className="relative h-[100dvh] w-full flex flex-col items-center justify-between p-4 sm:p-6 md:p-8 z-10 select-none overflow-hidden font-cute">
      {/* Top Happy Celebratory Character */}
      <motion.div
        initial={{ scale: 0.4, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="pt-2 sm:pt-4 flex flex-col items-center justify-center relative"
      >
        <CuteCatHeart size={190} isCelebrating={true} />
      </motion.div>

      {/* Main Emotional Narrative Revealed Line-by-Line */}
      <div className="flex flex-col items-center text-center max-w-2xl my-auto py-2 px-4 space-y-2 sm:space-y-4">
        {/* Line 1: YAY! ❤️ */}
        <motion.h1
          custom={0}
          initial="hidden"
          animate="visible"
          variants={lineVariants}
          className="font-bold text-5xl sm:text-6xl md:text-7xl text-retro-pink-title tracking-tight"
        >
          YAY! ❤️
        </motion.h1>

        {/* Line 2: You just made my heart the happiest */}
        <motion.h2
          custom={1}
          initial="hidden"
          animate="visible"
          variants={lineVariants}
          className="font-bold text-2xl sm:text-3xl md:text-4xl text-retro-pink-title leading-snug"
        >
          You just made my heart the happiest.
        </motion.h2>

        {/* Line 3: I knew you'd say yes! 🥰 */}
        <motion.p
          custom={2}
          initial="hidden"
          animate="visible"
          variants={lineVariants}
          className="text-lg sm:text-xl md:text-2xl text-retro-pink-sub font-bold flex items-center justify-center gap-2"
        >
          <span>I knew you&apos;d say yes!</span>
          <span className="text-2xl sm:text-3xl animate-bounce">🥰</span>
        </motion.p>

        {/* Line 4: Here's to our little love story ❤️ */}
        <motion.p
          custom={3}
          initial="hidden"
          animate="visible"
          variants={lineVariants}
          className="text-2xl sm:text-3xl md:text-4xl text-retro-gold font-bold tracking-wide"
        >
          Here&apos;s to our little love story ❤️
        </motion.p>

        {/* Interactive Love Burst Button */}
        <motion.div
          custom={4}
          initial="hidden"
          animate="visible"
          variants={lineVariants}
          className="pt-2"
        >
          <RomanticButton
            size="md"
            onClick={triggerLoveBurst}
            ariaLabel="Send a love burst"
            className="text-base sm:text-lg font-bold"
            icon={<span className="text-xl">💋</span>}
          >
            {kissCount > 0 ? `Sent ${kissCount} Kisses! 💖` : "Send a Kiss & Sparkle 💋"}
          </RomanticButton>
        </motion.div>
      </div>

      {/* Romantic Footer */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3, duration: 1 }}
        className="w-full text-center pb-3 text-[#881337]/75 font-bold text-xs sm:text-sm tracking-wider uppercase"
      >
        Made with ❤️ just for you
      </motion.div>
    </div>
  );
}
