"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

function Counter({ from, to, duration = 2, suffix = "" }: { from: number, to: number, duration?: number, suffix?: string }) {
  const [count, setCount] = useState(from);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!inView) return;
    
    let startTime: number;
    let animationFrame: number;

    const updateCounter = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = (timestamp - startTime) / (duration * 1000);

      if (progress < 1) {
        // Easing function (easeOutExpo)
        const easeProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
        setCount(Math.floor(from + (to - from) * easeProgress));
        animationFrame = requestAnimationFrame(updateCounter);
      } else {
        setCount(to);
      }
    };

    animationFrame = requestAnimationFrame(updateCounter);

    return () => cancelAnimationFrame(animationFrame);
  }, [from, to, duration, inView]);

  return <span ref={ref}>{count}{suffix}</span>;
}

export default function Stats() {
  return (
    <section className="py-32 bg-primary relative border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 divide-y md:divide-y-0 md:divide-x divide-white/10">
          
          <div className="flex flex-col items-center justify-center p-8">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-7xl font-bold text-pure-white mb-4 tracking-tighter glow-text"
            >
              <Counter from={0} to={150} suffix="+" />
            </motion.div>
            <p className="text-xl text-slate-light font-bold uppercase tracking-widest text-center">Deployments</p>
          </div>

          <div className="flex flex-col items-center justify-center p-8">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-neon-cyan to-deep-purple mb-4 tracking-tighter"
            >
              <Counter from={0} to={99} suffix=".9%" />
            </motion.div>
            <p className="text-xl text-slate-light font-bold uppercase tracking-widest text-center">Uptime SLA</p>
          </div>

          <div className="flex flex-col items-center justify-center p-8">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="text-7xl font-bold text-pure-white mb-4 tracking-tighter glow-text"
            >
              <Counter from={0} to={0} suffix="ms" />
            </motion.div>
            <p className="text-xl text-slate-light font-bold uppercase tracking-widest text-center">Latency</p>
          </div>

        </div>
      </div>
    </section>
  );
}
