"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { romanticAudio } from "@/utils/audio";

export default function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    const unsubscribe = romanticAudio.subscribe((playing) => {
      setIsPlaying(playing);
    });
    return () => unsubscribe();
  }, []);

  const toggleMusic = () => {
    romanticAudio.togglePlay();
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 select-none">
      {/* Romantic Music Song Name Tooltip */}
      <AnimatePresence>
        {showTooltip && (
          <motion.div
            initial={{ opacity: 0, x: 10, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 10, scale: 0.9 }}
            className="px-3.5 py-1.5 rounded-full glass-romantic text-xs font-medium text-rose-200 shadow-lg border border-rose-300/30 flex items-center gap-2 pointer-events-none"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span>Song: Gucchi ❤️</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Music Button */}
      <motion.button
        type="button"
        aria-label={isPlaying ? "Pause romantic music" : "Play romantic music"}
        onClick={toggleMusic}
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
        whileHover={{ scale: 1.12 }}
        whileTap={{ scale: 0.92 }}
        className="relative group w-14 h-14 rounded-full glass-romantic flex items-center justify-center border border-rose-300/40 shadow-[0_0_25px_rgba(244,63,94,0.5)] cursor-pointer overflow-hidden backdrop-blur-xl"
      >
        {/* Soft Glow Pulse */}
        {isPlaying && (
          <motion.div
            className="absolute inset-0 rounded-full bg-rose-500/30 blur-md pointer-events-none"
            animate={{ scale: [1, 1.3, 1], opacity: [0.4, 0.8, 0.4] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          />
        )}

        {/* Music Wave Bars or Disc */}
        <div className="relative z-10 flex items-center justify-center gap-1">
          {isPlaying ? (
            <div className="flex items-end gap-[3px] h-5">
              <motion.span
                className="w-1 bg-gradient-to-t from-rose-400 to-pink-200 rounded-full"
                animate={{ height: ["4px", "18px", "8px", "16px", "4px"] }}
                transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
              />
              <motion.span
                className="w-1 bg-gradient-to-t from-rose-400 to-pink-200 rounded-full"
                animate={{ height: ["14px", "6px", "20px", "10px", "14px"] }}
                transition={{ duration: 1.1, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
              />
              <motion.span
                className="w-1 bg-gradient-to-t from-rose-400 to-pink-200 rounded-full"
                animate={{ height: ["8px", "18px", "6px", "14px", "8px"] }}
                transition={{ duration: 1.3, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
              />
            </div>
          ) : (
            <span className="text-xl text-rose-200 drop-shadow group-hover:scale-110 transition-transform">
              🎵
            </span>
          )}
        </div>
      </motion.button>
    </div>
  );
}
