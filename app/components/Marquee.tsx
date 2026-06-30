"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring, useVelocity, useAnimationFrame, useMotionValue } from "framer-motion";

interface MarqueeProps {
  children: string;
  baseVelocity: number;
}

function wrap(min: number, max: number, v: number) {
  const rangeSize = max - min;
  return ((((v - min) % rangeSize) + rangeSize) % rangeSize) + min;
}

export default function Marquee({ children, baseVelocity = 100 }: MarqueeProps) {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 400
  });
  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 5], {
    clamp: false
  });

  const x = useTransform(baseX, (v) => `${wrap(-20, -45, v)}%`);

  const directionFactor = useRef<number>(1);
  
  useAnimationFrame((t, delta) => {
    let moveBy = directionFactor.current * baseVelocity * (delta / 1000);

    if (velocityFactor.get() < 0) {
      directionFactor.current = -1;
    } else if (velocityFactor.get() > 0) {
      directionFactor.current = 1;
    }

    moveBy += directionFactor.current * moveBy * velocityFactor.get();
    baseX.set(baseX.get() + moveBy);
  });

  return (
    <div className="overflow-hidden m-0 whitespace-nowrap flex flex-nowrap pt-8 pb-8 bg-secondary border-y border-white/5 relative z-10">
      <motion.div className="font-bold uppercase text-[6vw] flex whitespace-nowrap flex-nowrap tracking-widest" style={{ x }}>
        <span className="block mr-12 text-transparent bg-clip-text bg-gradient-to-r from-neon-cyan/80 to-deep-purple/80 opacity-60 glow-text">{children} {"//"} </span>
        <span className="block mr-12 text-transparent bg-clip-text bg-gradient-to-r from-neon-cyan/80 to-deep-purple/80 opacity-60 glow-text">{children} {"//"} </span>
        <span className="block mr-12 text-transparent bg-clip-text bg-gradient-to-r from-neon-cyan/80 to-deep-purple/80 opacity-60 glow-text">{children} {"//"} </span>
        <span className="block mr-12 text-transparent bg-clip-text bg-gradient-to-r from-neon-cyan/80 to-deep-purple/80 opacity-60 glow-text">{children} {"//"} </span>
      </motion.div>
    </div>
  );
}
