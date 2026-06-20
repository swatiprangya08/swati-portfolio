"use client";

import { motion } from "framer-motion";
import { GraduationCap, MapPin } from "lucide-react";

export default function Education() {
  return (
    <section id="education" className="relative w-full py-24 flex flex-col items-center justify-center px-6">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl md:text-5xl font-black uppercase tracking-widest text-white mb-4">
          Academic <span className="text-neon-cyan">Timeline</span>
        </h2>
        <div className="w-24 h-1 bg-neon-cyan mx-auto rounded-full shadow-[0_0_10px_#00f3ff]" />
      </motion.div>

      <div className="max-w-4xl w-full relative">
        {/* Pathway Line */}
        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] bg-glass-border transform md:-translate-x-1/2">
          <motion.div 
            initial={{ height: 0 }}
            whileInView={{ height: "100%" }}
            viewport={{ once: true }}
            transition={{ duration: 1.5 }}
            className="w-full bg-neon-cyan shadow-[0_0_10px_#00f3ff]"
          />
        </div>

        <div className="flex flex-col gap-12">
          
          {/* Degree */}
          <div className="relative flex flex-col md:flex-row items-center md:justify-between w-full">
            <div className="md:w-[45%] flex md:justify-end pr-8 pl-12 md:pl-0 w-full mb-4 md:mb-0 text-left md:text-right">
              <motion.div 
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="glass-panel p-6 rounded-xl border border-neon-cyan/30 w-full hover:border-neon-cyan transition-colors"
              >
                <h3 className="text-xl font-bold text-white mb-1">B.Tech (CSE-AIML)</h3>
                <h4 className="text-neon-cyan font-mono text-sm mb-2">GEC Autonomous College</h4>
                <div className="flex items-center gap-2 text-gray-400 text-xs mb-3 md:justify-end">
                  <MapPin size={14} />
                  Bhubaneswar
                </div>
                <div className="inline-block px-3 py-1 bg-neon-cyan/10 border border-neon-cyan text-neon-cyan rounded text-sm font-bold shadow-[0_0_10px_rgba(0,243,255,0.2)]">
                  CGPA: 7.0 / 10
                </div>
              </motion.div>
            </div>
            <div className="absolute left-4 md:left-1/2 w-8 h-8 rounded-full bg-cyber-dark border-4 border-neon-cyan transform -translate-x-1/2 flex items-center justify-center z-10 shadow-[0_0_15px_#00f3ff]">
              <GraduationCap size={14} className="text-neon-cyan" />
            </div>
            <div className="md:w-[45%] w-full" />
          </div>


        </div>
      </div>
    </section>
  );
}
