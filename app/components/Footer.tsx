"use client";

import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer className="relative w-full h-screen bg-primary text-pure-white overflow-hidden flex flex-col items-center justify-center">
      {/* Animated Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] bg-deep-purple/10 rounded-full blur-[150px] animate-pulse"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40vw] h-[40vw] bg-neon-cyan/10 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: "1s" }}></div>
      </div>

      {/* Grid Pattern */}
      <div 
        className="absolute inset-0 z-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle at center, rgba(0,240,255,0.2) 1px, transparent 1px)`,
          backgroundSize: "60px 60px"
        }}
      ></div>

      <div className="relative z-10 text-center flex flex-col items-center max-w-4xl px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h2 className="text-[12vw] leading-none font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-pure-white to-white/10 drop-shadow-[0_0_30px_rgba(0,240,255,0.4)]">
            NexiOG
          </h2>
        </motion.div>

        <motion.p 
          className="text-2xl md:text-4xl font-bold text-neon-cyan mb-16 glow-text"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          viewport={{ once: true }}
        >
          Establish Secure Connection.
        </motion.p>

        <motion.button 
          className="relative group px-12 py-6 rounded-full bg-neon-cyan overflow-hidden pointer-events-auto shadow-[0_0_30px_rgba(0,240,255,0.5)]"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          viewport={{ once: true }}
        >
          <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
          <span className="relative z-10 text-xl font-bold tracking-widest uppercase text-primary">Deploy Core</span>
        </motion.button>
      </div>

      {/* Footer Links Area */}
      <div className="absolute bottom-0 left-0 w-full p-8 flex justify-between items-center z-10 border-t border-neon-cyan/20 glass-panel">
        <p className="text-sm font-bold text-slate-light uppercase tracking-widest">© 2026 NexiOG. All Systems Operational.</p>
        <div className="flex gap-6 pointer-events-auto">
          <a href="#" className="text-sm font-bold uppercase tracking-widest text-slate-light hover:text-neon-cyan hover:glow-text transition-all">GitHub</a>
          <a href="#" className="text-sm font-bold uppercase tracking-widest text-slate-light hover:text-neon-cyan hover:glow-text transition-all">X (Twitter)</a>
          <a href="#" className="text-sm font-bold uppercase tracking-widest text-slate-light hover:text-neon-cyan hover:glow-text transition-all">Discord</a>
        </div>
      </div>
    </footer>
  );
}
