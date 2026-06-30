"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Search, PenTool, Layout, Code2, TestTube2, Rocket } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const steps = [
  { id: "01", title: "Discovery", icon: Search },
  { id: "02", title: "Research", icon: PenTool },
  { id: "03", title: "Design", icon: Layout },
  { id: "04", title: "Development", icon: Code2 },
  { id: "05", title: "Testing", icon: TestTube2 },
  { id: "06", title: "Launch", icon: Rocket },
];

export default function Process() {
  const containerRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const stationsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (!containerRef.current || !pathRef.current) return;

    const pathLength = pathRef.current.getTotalLength();
    gsap.set(pathRef.current, { strokeDasharray: pathLength, strokeDashoffset: pathLength });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top center",
        end: "bottom center",
        scrub: 1,
      }
    });

    tl.to(pathRef.current, {
      strokeDashoffset: 0,
      ease: "none",
    });

    stationsRef.current.forEach((station) => {
      if (!station) return;
      gsap.fromTo(station, 
        { scale: 0.8, opacity: 0, y: 50 },
        {
          scale: 1,
          opacity: 1,
          y: 0,
          scrollTrigger: {
            trigger: station,
            start: "top 70%",
            end: "bottom center",
            scrub: true,
          }
        }
      );
    });

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <section ref={containerRef} className="py-40 relative bg-primary overflow-hidden">
      {/* Dark tech background grid */}
      <div 
        className="absolute inset-0 z-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle at center, rgba(0,240,255,0.4) 1px, transparent 1px)`,
          backgroundSize: "40px 40px"
        }}
      ></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-32">
          <h2 className="text-5xl font-bold text-pure-white mb-6">Execution Pipeline</h2>
          <p className="text-xl text-slate-light max-w-2xl mx-auto">
            Our automated, hyper-optimized process guarantees a flawless digital product delivery every time.
          </p>
        </div>

        <div className="relative">
          {/* Glowing Connecting Laser */}
          <svg className="absolute left-1/2 top-0 bottom-0 -translate-x-1/2 w-4 h-full hidden md:block" preserveAspectRatio="none">
            <path
              ref={pathRef}
              d="M 2 0 L 2 2000"
              stroke="#00F0FF"
              strokeWidth="4"
              fill="none"
              strokeLinecap="round"
              className="drop-shadow-[0_0_15px_rgba(0,240,255,1)]"
            />
            <path
              d="M 2 0 L 2 2000"
              stroke="rgba(255, 255, 255, 0.05)"
              strokeWidth="4"
              fill="none"
            />
          </svg>

          <div className="flex flex-col gap-24 relative z-10">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isEven = index % 2 === 0;
              return (
                <div 
                  key={step.id} 
                  className={`flex flex-col md:flex-row items-center gap-8 md:gap-16 ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                  ref={(el) => { stationsRef.current[index] = el; }}
                >
                  <div className={`flex-1 flex ${isEven ? 'justify-end' : 'justify-start'} w-full md:w-auto`}>
                    <div className="glass-panel p-8 rounded-3xl max-w-md w-full relative group hover:scale-105 transition-transform duration-500 border border-white/5 hover:border-neon-cyan/50">
                      <div className="absolute -inset-1 bg-gradient-to-r from-neon-cyan to-deep-purple rounded-3xl opacity-0 group-hover:opacity-30 blur transition duration-500"></div>
                      <div className="relative">
                        <span className="text-sm font-bold text-neon-cyan tracking-widest uppercase mb-2 block glow-text">Sequence {step.id}</span>
                        <h3 className="text-3xl font-bold text-pure-white">{step.title}</h3>
                      </div>
                    </div>
                  </div>

                  {/* Center Node */}
                  <div className="w-20 h-20 rounded-full bg-secondary border-2 border-neon-cyan flex items-center justify-center shrink-0 shadow-[0_0_30px_rgba(0,240,255,0.4)] relative z-20 group">
                     <div className="absolute inset-0 rounded-full border border-neon-cyan/50 animate-ping opacity-40"></div>
                     <Icon size={32} className="text-neon-cyan" />
                  </div>

                  <div className="flex-1 w-full md:w-auto text-center md:text-left hidden md:block">
                     {/* Empty space for layout balance */}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
