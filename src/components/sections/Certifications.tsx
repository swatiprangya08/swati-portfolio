"use client";

import { motion } from "framer-motion";
import { Award, Medal, CheckCircle2 } from "lucide-react";

export default function Certifications() {
  const cyberCerts = [
    "Deloitte Cybersecurity Training",
    "Global Anti-Corruption & Financial Crime",
    "Internet Security",
    "Lean Data",
    "Passwords",
    "Taking Integrity",
    "Cyber Civilians",
    "Phishing Emails",
    "Information Security Modules",
    "Protect Our Data",
    "Social Engineering",
    "Business Relationships eLearning",
  ];

  const workshops = [
    "Robotics & Artificial Intelligence Workshop – KIIT (2025)",
    "Robomanthan Workshop – IIT KGP (2026)",
    "Microsoft Pathway Workshop – IIT KGP (2026)",
    "Math Olympiad",
    "Enigma",
    "SourceCode Event – IIT KGP (2026)",
  ];

  return (
    <section id="certifications" className="relative w-full min-h-screen py-24 flex flex-col items-center justify-center px-6">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl md:text-5xl font-black uppercase tracking-widest text-white mb-4">
          Credentials & <span className="text-neon-cyan">Events</span>
        </h2>
        <div className="w-24 h-1 bg-neon-cyan mx-auto rounded-full shadow-[0_0_10px_#00f3ff]" />
      </motion.div>

      <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12">
        
        {/* Certifications */}
        <div>
          <h3 className="text-2xl font-bold font-mono text-neon-cyan mb-8 flex items-center gap-3">
            <Award size={28} /> Certifications
          </h3>
          <div className="flex flex-wrap gap-3 mb-8">
            {cyberCerts.map((cert, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="glass-panel px-4 py-2 rounded-full border border-neon-cyan/20 text-sm font-mono text-gray-300 hover:text-white hover:border-neon-cyan transition-colors flex items-center gap-2"
              >
                <CheckCircle2 size={14} className="text-neon-cyan shrink-0" />
                <span className="truncate">{cert}</span>
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass-panel p-5 rounded-xl border border-neon-purple/30"
            >
              <h4 className="font-bold text-white mb-1">Programming</h4>
              <p className="text-neon-purple font-mono text-xs mb-2">Python (Core, Adv, OOPs)</p>
              <span className="text-xs text-gray-500">Issued by LIT</span>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="glass-panel p-5 rounded-xl border border-neon-blue/30"
            >
              <h4 className="font-bold text-white mb-1">Frontend</h4>
              <p className="text-neon-blue font-mono text-xs mb-2">Web Dev (HTML, CSS, JS, Bootstrap)</p>
              <span className="text-xs text-gray-500">Issued by CTTS</span>
            </motion.div>
          </div>
        </div>

        {/* Workshops & Events */}
        <div>
          <h3 className="text-2xl font-bold font-mono text-neon-purple mb-8 flex items-center gap-3">
            <Medal size={28} /> Workshops & Events
          </h3>
          <div className="flex flex-col gap-4">
            {workshops.map((workshop, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-panel p-4 rounded-xl border border-glass-border hover:border-neon-purple/50 transition-colors flex items-center gap-4 group"
              >
                <div className="w-2 h-2 rounded-full bg-neon-purple/50 group-hover:bg-neon-purple group-hover:shadow-[0_0_10px_#b026ff] transition-all shrink-0" />
                <span className="text-gray-300 font-mono text-sm leading-relaxed">{workshop}</span>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
