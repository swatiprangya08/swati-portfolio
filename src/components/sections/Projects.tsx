"use client";

import { motion } from "framer-motion";
import { ExternalLink, ShieldCheck, Code, ArrowRight } from "lucide-react";

export default function Projects() {
  const cyberProjects = [
    { title: "Vulnerability Scanning", desc: "Network analysis and open port mapping using Nmap to identify potential entry points.", icon: ShieldCheck },
    { title: "Network Traffic Analysis", desc: "Packet sniffing and protocol analysis using Wireshark to detect anomalous network behavior.", icon: ShieldCheck },
    { title: "Web App Security", desc: "Basic web application security assessment identifying OWASP Top 10 vulnerabilities.", icon: ShieldCheck },
  ];

  const frontendProjects = [
    { title: "Personal Portfolio Website", desc: "3D futuristic portfolio using Next.js, Three.js, and Framer Motion.", icon: Code },
    { title: "To-Do List Web App", desc: "Interactive task management app with local storage persistence.", icon: Code },
    { title: "Responsive Landing Page", desc: "Mobile-first optimized landing page with Bootstrap 5 and modern CSS.", icon: Code },
  ];

  return (
    <section id="projects" className="relative w-full min-h-screen py-24 flex flex-col items-center justify-center px-6 overflow-hidden">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16 relative z-10"
      >
        <h2 className="text-4xl md:text-5xl font-black uppercase tracking-widest text-white mb-4">
          Project <span className="text-neon-blue">Showcase</span>
        </h2>
        <div className="w-24 h-1 bg-neon-blue mx-auto rounded-full shadow-[0_0_10px_#00f3ff]" />
      </motion.div>

      {/* 3D Carousel Container */}
      <div className="relative w-full max-w-7xl mx-auto flex items-center justify-center h-[500px] perspective-[1200px]">
        {/* Cyber Security Carousel */}
        <div className="absolute left-0 md:left-1/4 transform -translate-x-1/2 w-80 h-[400px] flex justify-center items-center preserve-3d animate-[spin_20s_linear_infinite] hover:[animation-play-state:paused]">
          {cyberProjects.map((project, i) => {
            const angle = (i / cyberProjects.length) * 360;
            return (
              <div 
                key={i}
                className="absolute w-72 h-80 glass-panel p-6 rounded-xl border border-neon-cyan/40 hover:border-neon-cyan transition-all duration-300 group shadow-[0_0_15px_rgba(0,243,255,0.1)] flex flex-col"
                style={{
                  transform: `rotateY(${angle}deg) translateZ(250px)`,
                  backfaceVisibility: 'hidden'
                }}
              >
                <div className="absolute -top-6 -left-6 text-neon-cyan/20 opacity-50 scale-150 pointer-events-none">
                  <ShieldCheck size={100} />
                </div>
                <div className="relative z-10 flex flex-col h-full">
                  <div className="flex justify-between items-start mb-4">
                    <h4 className="text-xl font-bold text-white group-hover:text-neon-cyan transition-colors drop-shadow-md">{project.title}</h4>
                    <ArrowRight size={20} className="text-gray-500 group-hover:text-neon-cyan transform group-hover:-rotate-45 transition-all" />
                  </div>
                  <p className="text-gray-300 font-mono text-sm leading-relaxed mb-4">{project.desc}</p>
                  <div className="flex items-center justify-between mt-auto">
                    <span className="text-xs font-mono text-neon-cyan/70 uppercase tracking-widest border border-neon-cyan/30 px-2 py-1 rounded">COMPLETED</span>
                    <button className="text-neon-cyan hover:text-white transition-colors bg-neon-cyan/10 p-2 rounded-full hover:bg-neon-cyan/30">
                      <ExternalLink size={18} />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Frontend Carousel */}
        <div className="absolute right-0 md:right-1/4 transform translate-x-1/2 w-80 h-[400px] flex justify-center items-center preserve-3d animate-[spin_20s_linear_infinite_reverse] hover:[animation-play-state:paused]">
          {frontendProjects.map((project, i) => {
            const angle = (i / frontendProjects.length) * 360;
            return (
              <div 
                key={i}
                className="absolute w-72 h-80 glass-panel p-6 rounded-xl border border-neon-purple/40 hover:border-neon-purple transition-all duration-300 group shadow-[0_0_15px_rgba(176,38,255,0.1)] flex flex-col"
                style={{
                  transform: `rotateY(${angle}deg) translateZ(250px)`,
                  backfaceVisibility: 'hidden'
                }}
              >
                <div className="absolute -top-6 -right-6 text-neon-purple/20 opacity-50 scale-150 pointer-events-none">
                  <Code size={100} />
                </div>
                <div className="relative z-10 flex flex-col h-full">
                  <div className="flex justify-between items-start mb-4">
                    <h4 className="text-xl font-bold text-white group-hover:text-neon-purple transition-colors drop-shadow-md">{project.title}</h4>
                    <ArrowRight size={20} className="text-gray-500 group-hover:text-neon-purple transform group-hover:-rotate-45 transition-all" />
                  </div>
                  <p className="text-gray-300 font-mono text-sm leading-relaxed mb-4">{project.desc}</p>
                  <div className="flex items-center justify-between mt-auto">
                    <span className="text-xs font-mono text-neon-purple/70 uppercase tracking-widest border border-neon-purple/30 px-2 py-1 rounded">DEPLOYED</span>
                    <button className="text-neon-purple hover:text-white transition-colors bg-neon-purple/10 p-2 rounded-full hover:bg-neon-purple/30">
                      <ExternalLink size={18} />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
