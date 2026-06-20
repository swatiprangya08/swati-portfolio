"use client";

import { motion } from "framer-motion";
import { Shield, Code2, BookOpen, ChevronRight } from "lucide-react";

export default function Skills() {
  const cyberSkills = [
    { name: "Network Security", level: 90 },
    { name: "Vulnerability Assessment", level: 85 },
    { name: "Penetration Testing (Basic)", level: 75 },
    { name: "Web App Pentesting", level: 80 },
    { name: "Infrastructure Pentesting", level: 70 },
    { name: "Android Pentesting & Reporting", level: 75 },
    { name: "Linux & Kali Linux", level: 85 },
    { name: "Nmap", level: 90 },
    { name: "Wireshark", level: 85 },
  ];

  const frontendSkills = [
    { name: "HTML", level: 95 },
    { name: "CSS", level: 90 },
    { name: "JavaScript (Basic)", level: 70 },
    { name: "Bootstrap 5", level: 85 },
    { name: "MySQL (Basic)", level: 65 },
    { name: "VS Code", level: 95 },
  ];

  const coreSubjects = [
    "DSA", "OOPS", "DBMS", "Operating System", "DOM Manipulation"
  ];

  return (
    <section id="skills" className="relative w-full min-h-screen py-24 flex flex-col items-center justify-center px-6">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl md:text-5xl font-black uppercase tracking-widest text-white mb-4">
          Core <span className="text-neon-cyan">Capabilities</span>
        </h2>
        <div className="w-24 h-1 bg-neon-cyan mx-auto rounded-full shadow-[0_0_10px_#00f3ff]" />
      </motion.div>

      <div className="max-w-7xl w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        
        {/* Cyber Security Skills */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="glass-panel p-8 rounded-xl border border-neon-cyan/30"
        >
          <div className="flex items-center gap-4 mb-8 border-b border-glass-border pb-4">
            <div className="p-3 bg-neon-cyan/10 rounded-lg">
              <Shield size={28} className="text-neon-cyan" />
            </div>
            <h3 className="text-2xl font-bold text-white tracking-wider">Cyber Security</h3>
          </div>
          <div className="flex flex-col gap-5">
            {cyberSkills.map((skill, index) => (
              <div key={index} className="w-full">
                <div className="flex justify-between mb-1 text-sm font-mono text-gray-300">
                  <span>{skill.name}</span>
                  <span className="text-neon-cyan">{skill.level}%</span>
                </div>
                <div className="h-2 w-full bg-cyber-gray rounded-full overflow-hidden border border-glass-border">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.2 + (index * 0.1) }}
                    className="h-full bg-neon-cyan shadow-[0_0_10px_#00f3ff]"
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Frontend Skills */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="glass-panel p-8 rounded-xl border border-neon-purple/30"
        >
          <div className="flex items-center gap-4 mb-8 border-b border-glass-border pb-4">
            <div className="p-3 bg-neon-purple/10 rounded-lg">
              <Code2 size={28} className="text-neon-purple" />
            </div>
            <h3 className="text-2xl font-bold text-white tracking-wider">Frontend</h3>
          </div>
          <div className="flex flex-col gap-5">
            {frontendSkills.map((skill, index) => (
              <div key={index} className="w-full">
                <div className="flex justify-between mb-1 text-sm font-mono text-gray-300">
                  <span>{skill.name}</span>
                  <span className="text-neon-purple">{skill.level}%</span>
                </div>
                <div className="h-2 w-full bg-cyber-gray rounded-full overflow-hidden border border-glass-border">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.4 + (index * 0.1) }}
                    className="h-full bg-neon-purple shadow-[0_0_10px_#b026ff]"
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Core Subjects */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="glass-panel p-8 rounded-xl border border-neon-blue/30 h-fit"
        >
          <div className="flex items-center gap-4 mb-8 border-b border-glass-border pb-4">
            <div className="p-3 bg-neon-blue/10 rounded-lg">
              <BookOpen size={28} className="text-neon-blue" />
            </div>
            <h3 className="text-2xl font-bold text-white tracking-wider">Core Subjects</h3>
          </div>
          <ul className="flex flex-col gap-4">
            {coreSubjects.map((subject, index) => (
              <motion.li 
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.6 + (index * 0.1) }}
                className="flex items-center gap-3 text-gray-300 font-mono text-lg bg-white/5 p-3 rounded-lg border border-glass-border hover:border-neon-blue transition-colors duration-300 group"
              >
                <ChevronRight size={18} className="text-neon-blue group-hover:translate-x-1 transition-transform" />
                {subject}
              </motion.li>
            ))}
          </ul>
        </motion.div>

      </div>
    </section>
  );
}
