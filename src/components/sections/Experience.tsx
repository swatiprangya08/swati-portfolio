"use client";

import { motion } from "framer-motion";
import { Briefcase, Target, MapPin, Calendar, Server } from "lucide-react";

export default function Experience() {
  const responsibilities = [
    "Assisted in Vulnerability Assessment and Penetration Testing (VAPT)",
    "Web Application Security Testing",
    "Android Security Testing",
    "Infrastructure Security Assessment",
    "Reconnaissance and Vulnerability Scanning",
    "Security Testing using Nmap, Wireshark, Kali Linux",
    "Vulnerability Validation",
    "Risk Assessment",
    "Security Reporting",
    "Remediation Recommendations"
  ];

  return (
    <section id="experience" className="relative w-full min-h-screen py-24 flex flex-col items-center justify-center px-6">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl md:text-5xl font-black uppercase tracking-widest text-white mb-4">
          Professional <span className="text-neon-purple">Experience</span>
        </h2>
        <div className="w-24 h-1 bg-neon-purple mx-auto rounded-full shadow-[0_0_10px_#b026ff]" />
      </motion.div>

      <div className="max-w-5xl w-full">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="glass-panel rounded-2xl border border-neon-purple/50 p-1 overflow-hidden relative"
        >
          {/* Animated glowing border effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-neon-blue via-neon-purple to-neon-cyan opacity-20 animate-pulse-fast blur-xl" />
          
          <div className="relative bg-cyber-dark/80 backdrop-blur-xl p-8 md:p-12 rounded-xl">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10 border-b border-glass-border pb-8">
              <div>
                <div className="flex items-center gap-3 mb-2 text-neon-cyan">
                  <Briefcase size={20} />
                  <span className="font-mono text-sm tracking-widest uppercase">Internship</span>
                </div>
                <h3 className="text-3xl font-black text-white mb-2">Cyber Security Intern (VAPT)</h3>
                <h4 className="text-xl text-gray-300 font-mono flex items-center gap-2">
                  <Server size={18} className="text-neon-purple" /> Deloitte
                </h4>
              </div>
              <div className="flex flex-col gap-2 font-mono text-sm text-gray-400">
                <div className="flex items-center gap-2">
                  <Calendar size={16} className="text-neon-cyan" />
                  <span>2024 - Present</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin size={16} className="text-neon-cyan" />
                  <span>Remote / India</span>
                </div>
              </div>
            </div>

            {/* Content Dashboard */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h5 className="flex items-center gap-2 text-lg font-bold text-white mb-6">
                  <Target size={20} className="text-neon-purple" />
                  Key Responsibilities
                </h5>
                <ul className="space-y-4">
                  {responsibilities.slice(0, 5).map((item, i) => (
                    <motion.li 
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      className="flex items-start gap-3 text-gray-300 font-mono text-sm"
                    >
                      <span className="text-neon-cyan mt-1">▹</span>
                      {item}
                    </motion.li>
                  ))}
                </ul>
              </div>
              
              <div>
                <h5 className="flex items-center gap-2 text-lg font-bold text-white mb-6 md:opacity-0 md:block hidden">
                  <Target size={20} />
                  Continued
                </h5>
                <ul className="space-y-4">
                  {responsibilities.slice(5).map((item, i) => (
                    <motion.li 
                      key={i + 5}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: (i + 5) * 0.1 }}
                      className="flex items-start gap-3 text-gray-300 font-mono text-sm"
                    >
                      <span className="text-neon-purple mt-1">▹</span>
                      {item}
                    </motion.li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
