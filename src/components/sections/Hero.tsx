"use client";

import { motion } from "framer-motion";
import CyberScene from "./CyberScene";
import { ShieldAlert } from "lucide-react";

export default function Hero() {
  return (
    <section id="hero" className="relative w-full h-screen flex items-center justify-center overflow-hidden">
      <CyberScene />
      
      <div className="relative z-10 flex flex-col items-center justify-center text-center px-6 pointer-events-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="flex items-center gap-3 mb-4 glass-panel px-4 py-2 rounded-full border border-neon-cyan/30 shadow-[0_0_15px_rgba(0,243,255,0.2)]"
        >
          <ShieldAlert size={18} className="text-neon-cyan animate-pulse-fast" />
          <span className="text-xs md:text-sm font-mono tracking-widest text-neon-cyan uppercase">
            System Secured • Access Granted
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter mb-6 text-transparent bg-clip-text bg-gradient-to-r from-neon-blue via-white to-neon-purple drop-shadow-[0_0_20px_rgba(176,38,255,0.4)]"
          style={{ WebkitTextStroke: "1px rgba(255,255,255,0.1)" }}
        >
          SWATI PRANGYA
          <br />
          BEHERA
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="text-lg md:text-2xl font-mono text-gray-300 max-w-2xl mb-10"
        >
          Cyber Security Intern at Deloitte <br />
          <span className="text-sm md:text-lg text-neon-cyan/80">
            Frontend Development Background
          </span>
        </motion.h2>


      </div>

      {/* Cyberpunk Scanline Overlay */}
      <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_4px,3px_100%] z-20 opacity-30" />
    </section>
  );
}
