"use client";

import { motion } from "framer-motion";
import { Terminal, Code, Shield } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="relative w-full min-h-screen py-24 flex items-center justify-center px-6">
      <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* Animated Cyber Defense Radar */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative aspect-square max-w-md mx-auto w-full"
        >
          <div className="absolute inset-0 bg-neon-cyan/10 rounded-full blur-[80px] animate-pulse-fast" />
          
          <div className="relative w-full h-full rounded-full border border-neon-cyan/30 flex items-center justify-center overflow-hidden bg-cyber-dark/50 backdrop-blur-sm">
            {/* Radar Grid */}
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/grid-me.png')] opacity-20" />
            
            {/* Outer Rotating Ring */}
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
              className="absolute w-[90%] h-[90%] border border-dashed border-neon-cyan/50 rounded-full"
            />
            
            {/* Inner Rotating Ring (Reverse) */}
            <motion.div 
              animate={{ rotate: -360 }}
              transition={{ repeat: Infinity, duration: 15, ease: "linear" }}
              className="absolute w-[60%] h-[60%] border-2 border-dotted border-neon-purple/50 rounded-full"
            />
            
            {/* Crosshairs */}
            <div className="absolute w-full h-[1px] bg-neon-cyan/20" />
            <div className="absolute w-[1px] h-full bg-neon-cyan/20" />

            {/* Radar Sweep */}
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
              className="absolute w-1/2 h-1/2 top-0 left-1/2 origin-bottom-left bg-gradient-to-tr from-transparent via-neon-cyan/10 to-neon-cyan/40"
              style={{ borderRight: "2px solid #00f3ff", borderRadius: "0 100% 0 0" }}
            />

            {/* Blinking Targets */}
            <motion.div 
              animate={{ opacity: [0, 1, 0] }}
              transition={{ repeat: Infinity, duration: 2, delay: 0.5 }}
              className="absolute top-[30%] left-[60%] w-2 h-2 bg-red-500 rounded-full shadow-[0_0_10px_red]"
            />
            <motion.div 
              animate={{ opacity: [0, 1, 0] }}
              transition={{ repeat: Infinity, duration: 3, delay: 1.5 }}
              className="absolute top-[70%] left-[30%] w-2 h-2 bg-neon-purple rounded-full shadow-[0_0_10px_#b026ff]"
            />

            {/* Core Shield */}
            <div className="absolute w-24 h-24 bg-cyber-dark border border-neon-cyan rounded-full flex flex-col items-center justify-center shadow-[0_0_20px_rgba(0,243,255,0.4)] z-10">
              <Shield size={32} className="text-neon-cyan mb-1 animate-pulse-fast" />
              <span className="text-[10px] font-mono text-neon-cyan tracking-widest uppercase">Secured</span>
            </div>
            
            {/* Scanline */}
            <div className="absolute top-0 left-0 w-full h-2 bg-neon-cyan/20 blur-sm animate-[scan_3s_linear_infinite]" />
          </div>
          
          {/* Decorative Corner Metrics */}
          <div className="absolute -top-4 -left-4 text-[10px] font-mono text-neon-cyan/70">SYS.STATUS: OPTIMAL</div>
          <div className="absolute -bottom-4 -right-4 text-[10px] font-mono text-neon-purple/70">THREAT_LEVEL: LOW</div>
        </motion.div>

        {/* Text Content */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center gap-3 mb-6">
            <Terminal size={24} className="text-neon-purple" />
            <h2 className="text-3xl md:text-5xl font-black uppercase tracking-wider text-white">
              Who Am I<span className="text-neon-purple">?</span>
            </h2>
          </div>

          <div className="glass-panel p-8 rounded-xl border border-neon-purple/30 relative">
            <div className="absolute top-0 right-8 px-3 py-1 bg-neon-purple text-xs font-mono rounded-b-md text-cyber-dark font-bold">
              SYSTEM.INFO
            </div>
            
            <p className="text-gray-300 mb-6 leading-relaxed text-lg">
              I am a Cyber Security Intern with a deep passion for securing systems and applications. My journey started in Frontend Development, where I built a solid foundation in HTML, CSS, JavaScript, and Bootstrap 5. 
            </p>
            <p className="text-gray-300 mb-8 leading-relaxed text-lg">
              Currently, I am leveraging my development background to excel in Network Security, Vulnerability Assessment, and Ethical Hacking. I am proficient with tools like Nmap, Wireshark, and Kali Linux, constantly learning to stay ahead of the latest cyber threats.
            </p>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 border border-glass-border rounded-lg bg-white/5 flex items-start gap-3">
                <Shield className="text-neon-cyan shrink-0" />
                <div>
                  <h3 className="font-bold text-white mb-1">Defense</h3>
                  <p className="text-xs text-gray-400 font-mono">Vulnerability Assessment & Pentesting</p>
                </div>
              </div>
              <div className="p-4 border border-glass-border rounded-lg bg-white/5 flex items-start gap-3">
                <Code className="text-neon-purple shrink-0" />
                <div>
                  <h3 className="font-bold text-white mb-1">Development</h3>
                  <p className="text-xs text-gray-400 font-mono">Frontend Web Engineering</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
