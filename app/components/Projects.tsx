"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  { id: 1, title: "Fintech Dashboard", category: "Web App", color: "from-electric-blue to-neon-cyan" },
  { id: 2, title: "Cyber Security Suite", category: "Enterprise", color: "from-deep-purple to-neon-cyan" },
  { id: 3, title: "AI Image Engine", category: "SaaS", color: "from-neon-cyan to-electric-blue" },
  { id: 4, title: "Decentralized Exchange", category: "Web3", color: "from-deep-purple to-electric-blue" },
];

export default function Projects() {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollWrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current || !scrollWrapperRef.current) return;

    const wrapper = scrollWrapperRef.current;
    
    // Calculate total scroll distance
    const getScrollAmount = () => {
      const wrapperWidth = wrapper.scrollWidth;
      return -(wrapperWidth - window.innerWidth + 200); // 200 padding
    };

    const tween = gsap.to(wrapper, {
      x: getScrollAmount,
      ease: "none",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: () => `+=${getScrollAmount() * -1}`,
        pin: true,
        scrub: 1,
        invalidateOnRefresh: true,
      }
    });

    return () => {
      tween.kill();
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <section ref={containerRef} className="h-screen w-full bg-secondary text-pure-white overflow-hidden relative border-y border-white/5">
      <div className="absolute top-20 left-10 z-10">
        <h2 className="text-6xl font-bold glow-text">Featured<br/>Modules</h2>
      </div>

      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-full h-[60vh] flex items-center">
        <div ref={scrollWrapperRef} className="flex gap-16 px-[20vw] items-center h-full">
          {projects.map((project) => (
            <div 
              key={project.id} 
              className="w-[60vw] md:w-[40vw] h-[50vh] shrink-0 relative group perspective-[1000px] cursor-none"
            >
              <div className="absolute inset-0 bg-primary/80 rounded-[2rem] border border-white/10 overflow-hidden transform-gpu transition-all duration-700 group-hover:rotate-y-[-5deg] group-hover:scale-[1.02] group-hover:border-neon-cyan/50 group-hover:shadow-[0_0_40px_rgba(0,240,255,0.2)]">
                <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-10 group-hover:opacity-30 transition-opacity duration-500`}></div>
                <div className="absolute inset-0 flex flex-col justify-between p-10">
                  <div className="flex justify-between items-start">
                    <span className="px-4 py-2 rounded-full border border-neon-cyan/30 text-sm font-bold tracking-widest uppercase text-neon-cyan backdrop-blur-md bg-neon-cyan/5">
                      {project.category}
                    </span>
                    <button className="w-12 h-12 rounded-full bg-neon-cyan text-primary flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform group-hover:scale-110 shadow-[0_0_20px_rgba(0,240,255,0.6)]">
                      <ArrowUpRight strokeWidth={3} />
                    </button>
                  </div>
                  <div>
                    <h3 className="text-4xl font-bold mb-4">{project.title}</h3>
                    <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
                      <div className="h-full bg-neon-cyan w-0 group-hover:w-full transition-all duration-1000 ease-out shadow-[0_0_10px_#00F0FF]"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
