"use client";

import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";

export default function CinematicHero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(textRef, { once: true, margin: "-100px" });
  const [isLoaded, setIsLoaded] = useState(false);

  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 800], [0, 200]);
  const opacity = useTransform(scrollY, [0, 400], [1, 0]);

  // Pre-defined particle data for stability
  const particles = [
    { id: 0, left: 10, top: 20, duration: 4.2, delay: 0.5 },
    { id: 1, left: 25, top: 45, duration: 3.8, delay: 1.2 },
    { id: 2, left: 40, top: 15, duration: 4.5, delay: 2.1 },
    { id: 3, left: 55, top: 60, duration: 3.5, delay: 0.8 },
    { id: 4, left: 70, top: 35, duration: 4.8, delay: 1.5 },
    { id: 5, left: 85, top: 75, duration: 3.2, delay: 2.5 },
    { id: 6, left: 15, top: 80, duration: 4.0, delay: 0.3 },
    { id: 7, left: 30, top: 55, duration: 3.7, delay: 1.8 },
    { id: 8, left: 50, top: 25, duration: 4.3, delay: 2.8 },
    { id: 9, left: 65, top: 85, duration: 3.9, delay: 0.1 },
    { id: 10, left: 80, top: 40, duration: 4.6, delay: 1.1 },
    { id: 11, left: 5, top: 50, duration: 3.4, delay: 2.3 },
    { id: 12, left: 20, top: 70, duration: 4.1, delay: 0.6 },
    { id: 13, left: 35, top: 30, duration: 3.6, delay: 1.9 },
    { id: 14, left: 60, top: 10, duration: 4.7, delay: 2.6 },
    { id: 15, left: 75, top: 65, duration: 3.3, delay: 0.4 },
    { id: 16, left: 90, top: 55, duration: 4.4, delay: 1.7 },
    { id: 17, left: 12, top: 90, duration: 3.1, delay: 2.9 },
    { id: 18, left: 45, top: 5, duration: 4.9, delay: 0.2 },
    { id: 19, left: 55, top: 95, duration: 3.0, delay: 1.4 },
  ];

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section ref={containerRef} className="relative h-screen w-full overflow-hidden bg-stone-950">
      {/* Ambient Background Layers */}
      <motion.div
        className="absolute inset-0"
        style={{ y }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2, ease: "easeOut" }}
      >
        {/* Gradient Atmosphere */}
        <div className="absolute inset-0 bg-gradient-to-b from-stone-950 via-stone-900/80 to-stone-950" />
        
        {/* Ambient Light Effects */}
        <motion.div
          className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full bg-amber-500/10 blur-[150px]"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-orange-500/5 blur-[100px]"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2,
          }}
        />

        {/* Steam Animation */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-amber-200/30 rounded-full blur-sm"
              style={{ left: `${-20 + i * 10}px` }}
              animate={{
                y: [-50, -200],
                opacity: [0, 0.6, 0],
                scale: [0.5, 1.5, 0.5],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                delay: i * 0.8,
                ease: "easeOut",
              }}
            />
          ))}
        </div>
      </motion.div>

      {/* Cinematic Content */}
      <motion.div
        ref={textRef}
        className="relative z-10 flex flex-col items-center justify-center h-full px-6 text-center"
        style={{ opacity }}
      >
        {/* Pre-title - Minimal */}
        <motion.div
          className="overflow-hidden mb-6"
          initial={{ opacity: 0, y: 30 }}
          animate={isLoaded ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
        >
          <motion.span
            className="inline-block text-amber-400/80 text-sm md:text-base font-light tracking-[0.3em] uppercase"
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
          >
            A Legacy Since 2014
          </motion.span>
        </motion.div>

        {/* Main Title - Cinematic Reveal */}
        <div className="overflow-hidden mb-4">
          <motion.h1
            className="text-6xl md:text-8xl lg:text-9xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-stone-400"
            initial={{ opacity: 0, y: 100, scale: 0.9 }}
            animate={isLoaded ? { opacity: 1, y: 0, scale: 1 } : {}}
            transition={{ duration: 1.2, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            CHAI
          </motion.h1>
        </div>

        <div className="overflow-hidden mb-4">
          <motion.h1
            className="text-6xl md:text-8xl lg:text-9xl font-black text-transparent bg-clip-text bg-gradient-to-b from-amber-200 via-amber-400 to-amber-600"
            initial={{ opacity: 0, y: 100, scale: 0.9 }}
            animate={isLoaded ? { opacity: 1, y: 0, scale: 1 } : {}}
            transition={{ duration: 1.2, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            PE
          </motion.h1>
        </div>

        <div className="overflow-hidden mb-8">
          <motion.h1
            className="text-6xl md:text-8xl lg:text-9xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-stone-400"
            initial={{ opacity: 0, y: 100, scale: 0.9 }}
            animate={isLoaded ? { opacity: 1, y: 0, scale: 1 } : {}}
            transition={{ duration: 1.2, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            CHAL
          </motion.h1>
        </div>

        {/* Tagline - Dramatic Pause */}
        <motion.p
          className="text-stone-400 text-lg md:text-xl max-w-xl mb-12 font-light"
          initial={{ opacity: 0 }}
          animate={isLoaded ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 1.5 }}
        >
          Where every cup tells a story
        </motion.p>

        {/* CTA - Spotlight Effect */}
        <motion.div
          className="relative"
          initial={{ opacity: 0, y: 30 }}
          animate={isLoaded ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 1.8 }}
        >
          {/* Glow Effect */}
          <motion.div
            className="absolute -inset-2 bg-gradient-to-r from-amber-500/20 via-orange-500/20 to-amber-500/20 rounded-full blur-xl"
            animate={{
              opacity: [0.5, 1, 0.5],
              scale: [0.95, 1.05, 0.95],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          
          <motion.button
            className="relative px-10 py-4 bg-gradient-to-r from-amber-500 to-orange-500 text-stone-950 font-bold rounded-full"
            whileHover={{ 
              scale: 1.05,
              boxShadow: "0 0 40px rgba(245, 158, 11, 0.5)",
            }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.3 }}
          >
            <span className="relative z-10">Begin Your Journey</span>
          </motion.button>
        </motion.div>

        {/* Scroll Indicator - Cinematic */}
        <motion.div
          className="absolute bottom-12 left-1/2 -translate-x-1/2"
          initial={{ opacity: 0 }}
          animate={isLoaded ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 2.2 }}
        >
          <motion.div
            className="flex flex-col items-center gap-2"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <span className="text-stone-500 text-xs tracking-widest uppercase">Scroll to Explore</span>
            <svg
              className="w-6 h-6 text-amber-500/50"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <motion.path
                d="M12 5v14M5 12l7 7 7-7"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: [0, 1, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </svg>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Floating Particles */}
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute w-1 h-1 bg-amber-400/30 rounded-full"
          style={{
            left: `${p.left}%`,
            top: `${p.top}%`,
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [0, 0.5, 0],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: "easeInOut",
          }}
        />
      ))}
    </section>
  );
}
