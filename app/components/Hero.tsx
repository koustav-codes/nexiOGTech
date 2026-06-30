/* eslint-disable react-hooks/purity */
"use client";

import { useEffect, useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Sphere, Torus } from "@react-three/drei";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import * as THREE from "three";

gsap.registerPlugin(ScrollTrigger);

function CyberCore() {
  const outerRingRef = useRef<THREE.Mesh>(null);
  const innerRingRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (outerRingRef.current) {
      outerRingRef.current.rotation.x = state.clock.elapsedTime * 0.2;
      outerRingRef.current.rotation.y = state.clock.elapsedTime * 0.3;
    }
    if (innerRingRef.current) {
      innerRingRef.current.rotation.x = state.clock.elapsedTime * -0.5;
      innerRingRef.current.rotation.z = state.clock.elapsedTime * 0.4;
    }
  });

  const particles = useMemo(() => {
    return Array.from({ length: 40 }).map(() => ({
      position: [
        (Math.random() - 0.5) * 10,
        (Math.random() - 0.5) * 10,
        (Math.random() - 0.5) * 10
      ] as [number, number, number],
      opacity: Math.random() * 0.5 + 0.1
    }));
  }, []);

  return (
    <group position={[0, 0, 0]} scale={1.2}>
      {/* Central Glowing Orb */}
      <Sphere args={[1.5, 64, 64]}>
        <MeshDistortMaterial 
          color="#00F0FF" 
          emissive="#0066FF" 
          emissiveIntensity={2} 
          distort={0.4} 
          speed={3} 
          roughness={0.2}
          metalness={0.8}
        />
      </Sphere>

      {/* Inner Tech Ring */}
      <Torus ref={innerRingRef} args={[2.4, 0.05, 16, 100]} rotation={[Math.PI / 3, 0, 0]}>
        <meshStandardMaterial color="#7B2CBF" emissive="#7B2CBF" emissiveIntensity={1.5} metalness={1} roughness={0} />
      </Torus>

      {/* Outer Tech Ring */}
      <Torus ref={outerRingRef} args={[3.2, 0.02, 16, 100]} rotation={[-Math.PI / 4, 0, 0]}>
        <meshStandardMaterial color="#00F0FF" emissive="#00F0FF" emissiveIntensity={2} metalness={1} roughness={0} />
      </Torus>

      {/* Particle dust */}
      {particles.map((p, i) => (
        <mesh key={i} position={p.position}>
          <sphereGeometry args={[0.02, 8, 8]} />
          <meshBasicMaterial color="#FFFFFF" transparent opacity={p.opacity} />
        </mesh>
      ))}
    </group>
  );
}

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const coreRef = useRef<HTMLDivElement>(null);
  const backgroundRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current || !coreRef.current || !backgroundRef.current) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: "+=2000",
        scrub: 1,
        pin: true,
      },
    });

    // Parallax background (background scales)
    tl.to(
      backgroundRef.current,
      {
        scale: 1.5,
        opacity: 0.3,
        duration: 1,
      },
      0
    );

    // 3D Core moves and scales
    tl.to(
      coreRef.current,
      {
        scale: 2.5,
        y: "30vh",
        x: "-10vw",
        opacity: 0.2, // fades out slowly as it overtakes screen
        duration: 1,
      },
      0
    );

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <section ref={containerRef} className="relative w-full h-screen overflow-hidden bg-primary text-pure-white border-b border-white/5">
      {/* Background Tech Grid Layer */}
      <div 
        ref={backgroundRef} 
        className="absolute inset-0 z-0 pointer-events-none flex items-center justify-center"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(0, 240, 255, 0.05) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(0, 240, 255, 0.05) 1px, transparent 1px)
          `,
          backgroundSize: '4rem 4rem',
        }}
      >
        <div className="absolute w-[80vw] h-[80vw] bg-deep-purple/10 rounded-full blur-[120px] mix-blend-screen"></div>
        <div className="absolute top-0 right-0 w-[50vw] h-[50vw] bg-neon-cyan/5 rounded-full blur-[100px] mix-blend-screen"></div>
      </div>

      <div className="relative z-10 w-full h-full flex items-center max-w-7xl mx-auto px-6">
        {/* Left Content */}
        <div className="w-[55%] pr-12">
          <motion.div 
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-neon-cyan/30 bg-neon-cyan/5 mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="w-2 h-2 rounded-full bg-neon-cyan animate-pulse shadow-[0_0_10px_#00F0FF]"></div>
            <span className="text-sm font-medium tracking-widest uppercase text-neon-cyan glow-text">Next-Gen Systems</span>
          </motion.div>
          
          <motion.h1 
            className="text-6xl md:text-8xl font-bold leading-[1.1] mb-6 tracking-tighter"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
          >
            Absolute <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-pure-white via-neon-cyan to-deep-purple drop-shadow-[0_0_30px_rgba(0,240,255,0.3)]">
              Digital Power.
            </span>
          </motion.h1>
          
          <motion.p 
            className="text-xl text-slate-light mb-10 max-w-lg leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          >
            Secure, high-performance web architecture built with cutting-edge 3D technology and military-grade encryption standards.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
            className="flex gap-4"
          >
            <button className="px-10 py-5 bg-neon-cyan text-primary rounded-xl font-bold tracking-widest uppercase hover:scale-105 hover:bg-white transition-all shadow-[0_0_30px_rgba(0,240,255,0.4)] pointer-events-auto">
              Initialize
            </button>
            <button className="px-10 py-5 glass-panel text-pure-white rounded-xl font-bold tracking-widest uppercase hover:bg-white/10 transition-colors pointer-events-auto border border-white/10 hover:border-neon-cyan/50">
              Access Core
            </button>
          </motion.div>
        </div>
      </div>

      {/* Right 3D Tech Core Layer */}
      <div 
        ref={coreRef} 
        className="absolute top-0 right-0 w-[50%] h-full z-20 pointer-events-none"
      >
        <Canvas camera={{ position: [0, 0, 8], fov: 45 }} gl={{ antialias: true, alpha: true }}>
          <ambientLight intensity={0.2} />
          <directionalLight position={[10, 10, 5]} intensity={2} color="#00F0FF" />
          <directionalLight position={[-10, -10, -5]} intensity={1} color="#7B2CBF" />
          <Float rotationIntensity={0.8} floatIntensity={1.5} speed={2}>
            <CyberCore />
          </Float>
        </Canvas>
      </div>
    </section>
  );
}
