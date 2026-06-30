"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Shield, Cpu, Network, Zap } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    title: "Encrypted Core",
    description: "Military-grade 256-bit AES encryption protecting your web infrastructure.",
    icon: Shield,
  },
  {
    title: "Node Networks",
    description: "Distributed, decentralized node architecture for absolute zero-downtime.",
    icon: Network,
  },
  {
    title: "Quantum Processing",
    description: "Leverage next-gen AI processing capabilities natively in the browser.",
    icon: Cpu,
  },
  {
    title: "Hyper Speed",
    description: "Lightning fast content delivery powered by global edge computing.",
    icon: Zap,
  },
];

export default function Services() {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (!containerRef.current) return;

    cardsRef.current.forEach((card) => {
      if (!card) return;
      
      gsap.fromTo(card, 
        { 
          y: 100, 
          opacity: 0,
          rotationY: 15,
          rotationX: 10
        },
        {
          y: 0,
          opacity: 1,
          rotationY: 0,
          rotationX: 0,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: card,
            start: "top 85%",
          }
        }
      );
    });

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <section ref={containerRef} className="py-32 relative bg-primary overflow-hidden border-b border-white/5">
      {/* Background glow effects */}
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-neon-cyan/10 rounded-full blur-[100px] pointer-events-none -translate-y-1/2"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-deep-purple/10 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="mb-24 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="max-w-2xl">
            <h2 className="text-sm font-bold tracking-widest uppercase text-neon-cyan mb-4 glow-text">Infrastructure</h2>
            <h3 className="text-5xl md:text-6xl font-bold text-pure-white mb-6">Built for the future.</h3>
            <p className="text-xl text-slate-light">
              We engineer digital ecosystems that deliver uncompromising speed, military-grade security, and immersive visual fidelity.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 perspective-[1000px]">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                ref={(el) => {
                  cardsRef.current[index] = el;
                }}
                className="glass-card rounded-3xl p-10 relative group"
                style={{ transformStyle: "preserve-3d" }}
              >
                {/* Internal hover glow */}
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-neon-cyan/0 to-deep-purple/0 group-hover:from-neon-cyan/10 group-hover:to-deep-purple/10 transition-all duration-500"></div>
                
                <div className="relative z-10 flex flex-col h-full pointer-events-auto">
                  <div className="w-16 h-16 rounded-2xl bg-slate-dark/80 border border-white/10 flex items-center justify-center mb-8 group-hover:border-neon-cyan/50 group-hover:shadow-[0_0_30px_rgba(0,240,255,0.2)] transition-all duration-300">
                    <Icon size={32} className="text-slate-light group-hover:text-neon-cyan transition-colors" />
                  </div>
                  <h4 className="text-2xl font-bold text-pure-white mb-4">{service.title}</h4>
                  <p className="text-slate-light leading-relaxed flex-1">{service.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
