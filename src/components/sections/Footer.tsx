"use client";

import { Mail, Phone, Globe2 } from "lucide-react";

export default function Footer() {
  const languages = ["English", "Hindi", "Odia"];

  return (
    <footer id="contact" className="relative w-full py-16 border-t border-glass-border bg-cyber-dark overflow-hidden">
      {/* Scanline Background */}
      <div className="absolute inset-0 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
        
        {/* Brand */}
        <div>
          <div className="flex items-center gap-2 text-neon-cyan mb-4">
            <span className="font-mono font-bold tracking-wider text-xl text-white">
              SWATI<span className="text-neon-purple">.OS</span>
            </span>
          </div>
          <p className="text-gray-400 font-mono text-sm leading-relaxed max-w-xs">
            Securing systems and applications through continuous learning and practical experience.
          </p>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-white font-bold tracking-wider mb-6 font-mono text-sm">SECURE_COMMUNICATION_CHANNELS</h4>
          <div className="flex flex-col gap-4">
            <a href="mailto:swatiprangya08@gmail.com" className="flex items-center gap-3 text-gray-400 hover:text-neon-cyan transition-colors font-mono text-sm group">
              <Mail size={16} className="group-hover:animate-pulse-fast" /> swatiprangya08@gmail.com
            </a>
            <a href="tel:+917328081403" className="flex items-center gap-3 text-gray-400 hover:text-neon-purple transition-colors font-mono text-sm group">
              <Phone size={16} className="group-hover:animate-pulse-fast" /> +91 7328081403
            </a>
            <a href="https://www.linkedin.com/in/swati-prangya-40873b330" target="_blank" rel="noreferrer" className="flex items-center gap-3 text-gray-400 hover:text-neon-blue transition-colors font-mono text-sm group">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="group-hover:animate-pulse-fast"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg> swati-prangya-40873b330
            </a>
          </div>
        </div>

        {/* Languages & System Status */}
        <div>
          <h4 className="text-white font-bold tracking-wider mb-6 font-mono text-sm">SYSTEM_PARAMETERS</h4>
          
          <div className="mb-6">
            <p className="text-gray-500 font-mono text-xs mb-2">Supported Languages</p>
            <div className="flex gap-3">
              {languages.map((lang, i) => (
                <span key={i} className="flex items-center gap-1 text-gray-300 font-mono text-xs border border-glass-border px-2 py-1 rounded bg-white/5">
                  <Globe2 size={10} className="text-neon-cyan" /> {lang}
                </span>
              ))}
            </div>
          </div>

          <div>
            <p className="text-gray-500 font-mono text-xs mb-2">System Status</p>
            <div className="flex items-center gap-2 text-neon-cyan font-mono text-xs">
              <div className="w-2 h-2 rounded-full bg-neon-cyan animate-pulse-fast shadow-[0_0_8px_#00f3ff]" />
              ONLINE & SECURE
            </div>
          </div>
        </div>

      </div>

      <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-glass-border text-center flex flex-col md:flex-row items-center justify-between gap-4 relative z-10">
        <p className="text-gray-600 font-mono text-xs">
          © {new Date().getFullYear()} Swati Prangya Behera. All rights reserved.
        </p>
        <p className="text-gray-600 font-mono text-xs">
          INITIATING_LOGOUT_SEQUENCE...
        </p>
      </div>
    </footer>
  );
}
