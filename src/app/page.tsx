"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import FloatingHearts from "@/components/FloatingHearts";
import PinkClouds from "@/components/PinkClouds";
import ConfettiHearts from "@/components/ConfettiHearts";
import InteractiveLoveCanvas from "@/components/InteractiveLoveCanvas";
import MusicPlayer from "@/components/MusicPlayer";
import IntroStage from "@/pages-flow/IntroStage";
import ProposalStage from "@/pages-flow/ProposalStage";
import CelebrationStage from "@/pages-flow/CelebrationStage";
import { romanticAudio } from "@/utils/audio";

export default function LoveStoryApp() {
  const [stage, setStage] = useState<1 | 2 | 3>(1);
  const [celebrationExplosion, setCelebrationExplosion] = useState(false);
  const [flashScreen, setFlashScreen] = useState(false);

  const handleGoToProposal = () => {
    setStage(2);
  };

  const handleYes = () => {
    // 1. Flash screen with soft candy glow
    setFlashScreen(true);

    // 2. Play celebration fanfares & start music
    romanticAudio.playCelebrationSound();
    romanticAudio.startMusic();

    // 3. Trigger 360 heart confetti fireworks
    setCelebrationExplosion(true);

    // 4. Transition to celebration stage
    setTimeout(() => {
      setFlashScreen(false);
      setStage(3);
    }, 450);
  };

  const backgroundClasses = {
    1: "bg-pink-dream-1",
    2: "bg-pink-dream-2",
    3: "bg-pink-celebration",
  }[stage];

  return (
    <main
      className={`relative min-h-screen w-full transition-colors duration-1000 ${backgroundClasses} overflow-hidden font-cute`}
    >
      {/* Dreamy Pink Sky Clouds & Skyline Horizon */}
      <PinkClouds />

      {/* Floating Pink Hearts & Sparkles */}
      <FloatingHearts count={stage === 3 ? 36 : 24} />

      {/* Touch/Click Particle Spawner */}
      <InteractiveLoveCanvas />

      {/* Confetti Fireworks and Continuous Celebration Rain */}
      <ConfettiHearts
        triggerExplosion={celebrationExplosion}
        continuous={stage === 3}
      />

      {/* Romantic Music Player (Appears once music starts) */}
      <AnimatePresence>
        {stage >= 2 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.8, delay: 1 }}
          >
            <MusicPlayer />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Screen Flash on YES click */}
      <AnimatePresence>
        {flashScreen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 bg-gradient-to-tr from-white via-pink-200 to-pink-300 z-50 pointer-events-none"
          />
        )}
      </AnimatePresence>

      {/* Interactive Stages with Smooth SPA Transitions */}
      <AnimatePresence mode="wait">
        {stage === 1 && (
          <motion.div
            key="stage-1"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.7, ease: "easeInOut" }}
            className="w-full min-h-screen flex flex-col justify-center relative z-10"
          >
            <IntroStage onProceed={handleGoToProposal} />
          </motion.div>
        )}

        {stage === 2 && (
          <motion.div
            key="stage-2"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            transition={{ duration: 0.7, ease: "easeInOut" }}
            className="w-full min-h-screen flex flex-col justify-center relative z-10"
          >
            <ProposalStage onYes={handleYes} />
          </motion.div>
        )}

        {stage === 3 && (
          <motion.div
            key="stage-3"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="w-full min-h-screen flex flex-col justify-center relative z-10"
          >
            <CelebrationStage />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
