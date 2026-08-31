"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface OverlayProps {
  isVisible: boolean;
  onComplete: () => void;
}

export function RezAIPointerOverlay({ isVisible, onComplete }: OverlayProps) {
  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(() => {
        onComplete();
      }, 3500); // Dispărea după 3.5 secunde (0.5s desenare + 3s afișare)
      return () => clearTimeout(timer);
    }
  }, [isVisible, onComplete]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.5 } }}
          className="fixed inset-0 pointer-events-none z-[100] overflow-hidden"
        >
          {/* Fundal foarte discret pentru accentuare */}
          <div className="absolute inset-0 bg-black/10 backdrop-blur-[1px]" />

          {/* Săgeată SVG curbata premium */}
          <svg className="w-full h-full absolute inset-0">
            <defs>
              <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="4" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
            </defs>

            {/* Calea curbată desenată automat din zona de jos-centru spre widget-ul RezAI */}
            <motion.path
              d="M 50% 70% Q 75% 85%, calc(100% - 90px) calc(100% - 50px)"
              fill="none"
              stroke="#facc15"
              strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray="8 8"
              filter="url(#glow)"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
            />
          </svg>

          {/* Textul mare „AICI! :)” plasat deasupra widget-ului RezAI */}
          <motion.div
            initial={{ scale: 0, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            transition={{ delay: 0.7, type: "spring", stiffness: 200 }}
            className="absolute bottom-16 right-6 sm:right-10 flex flex-col items-center select-none"
          >
            <motion.div
              animate={{ y: [-4, 4, -4] }}
              transition={{ repeat: Infinity, duration: 1.2, ease: "easeInOut" }}
              className="bg-[#facc15] text-black font-black text-lg sm:text-2xl px-5 py-2 rounded-2xl shadow-[0_10px_25px_rgba(250,204,21,0.5)] border-2 border-white flex items-center gap-2"
            >
              <span>AICI! :)</span>
              <span className="text-xl">👇</span>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}