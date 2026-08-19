"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import CuteCatHeart from "@/components/CuteCatHeart";
import RomanticButton from "@/components/RomanticButton";
import { romanticAudio } from "@/utils/audio";

interface IntroStageProps {
  onProceed: () => void;
}

export default function IntroStage({ onProceed }: IntroStageProps) {
  const [isTransitioning, setIsTransitioning] = useState(false);

  const handleClick = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    romanticAudio.playHeartClick();
    romanticAudio.startMusic();

    setTimeout(() => {
      onProceed();
    }, 850);
  };

  return (
    <div className="relative h-[100dvh] w-full flex flex-col items-center justify-between p-4 sm:p-6 md:p-10 z-10 select-none overflow-hidden font-cute">
      {/* Top Section */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="w-full text-center pt-4 sm:pt-8"
      >
        <motion.h1
          className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-retro-pink-title"
          animate={{ scale: [1, 1.02, 1] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
        >
          I have something special for you... ❤️
        </motion.h1>
        <p className="mt-2 sm:mt-3 text-sm sm:text-lg md:text-xl font-bold tracking-wide text-retro-pink-sub">
          A little journey straight from my heart ✨
        </p>
      </motion.div>

      {/* Center Character Photo Card */}
      <motion.div
        className="my-auto flex flex-col items-center justify-center relative py-4"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={
          isTransitioning
            ? { scale: [1, 2.5], opacity: [1, 0] }
            : { scale: 1, opacity: 1 }
        }
        transition={
          isTransitioning
            ? { duration: 0.8, ease: "easeInOut" }
            : { duration: 1, delay: 0.2 }
        }
      >
        <CuteCatHeart size={210} />
      </motion.div>

      {/* Bottom Main Button */}
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={
          isTransitioning
            ? { scale: 0.9, opacity: 0 }
            : { opacity: 1, y: 0 }
        }
        transition={{ duration: 0.9, delay: 0.4 }}
        className="w-full flex flex-col items-center justify-center pb-8 sm:pb-12"
      >
        <RomanticButton
          size="lg"
          onClick={handleClick}
          ariaLabel="Click here to get all the way to my heart"
          className="max-w-md w-full sm:w-auto text-center"
          icon={<span className="text-xl">❤️</span>}
        >
          Click Here To Get All The Way To My Heart ❤️
        </RomanticButton>
      </motion.div>

      {/* Cinematic Flash Overlay */}
      {isTransitioning && (
        <motion.div
          className="fixed inset-0 bg-gradient-to-tr from-pink-300/90 via-pink-100/95 to-white/95 z-50 pointer-events-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 0.9] }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        />
      )}
    </div>
  );
}
