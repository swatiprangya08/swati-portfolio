"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);
  const [textIndex, setTextIndex] = useState(0);

  const texts = [
    "INITIALIZING SWATI.OS...",
    "ESTABLISHING SECURE CONNECTION...",
    "BYPASSING MAINFRAME...",
    "LOADING CYBER SECURITY MODULES...",
    "ACCESS GRANTED."
  ];

  useEffect(() => {
    const duration = 2500; // 2.5s total loading
    const interval = 50;
    const steps = duration / interval;
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      setProgress(Math.min((currentStep / steps) * 100, 100));
      
      if (currentStep % Math.floor(steps / texts.length) === 0) {
        setTextIndex((prev) => Math.min(prev + 1, texts.length - 1));
      }

      if (currentStep >= steps) {
        clearInterval(timer);
        setTimeout(onComplete, 500); // slight delay before unmounting
      }
    }, interval);

    return () => clearInterval(timer);
  }, [onComplete, texts.length]);

  return (
    <motion.div 
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-cyber-dark text-neon-cyan font-mono"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
    >
      <div className="w-80 max-w-full px-4 relative z-10">
        <div className="mb-4 text-sm tracking-widest text-center">
          {texts[textIndex]}
        </div>
        
        {/* Progress Bar Container */}
        <div className="h-1 w-full bg-cyber-gray overflow-hidden relative">
          <motion.div 
            className="absolute top-0 left-0 h-full bg-neon-blue shadow-[0_0_10px_#00f3ff]"
            style={{ width: `${progress}%` }}
          />
        </div>
        
        <div className="mt-2 text-right text-xs opacity-70">
          {Math.floor(progress)}%
        </div>
      </div>
      
      {/* Matrix like overlay faint */}
      <div className="absolute inset-0 pointer-events-none opacity-5 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]" />
    </motion.div>
  );
}
