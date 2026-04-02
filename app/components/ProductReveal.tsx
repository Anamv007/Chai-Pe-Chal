"use client";

import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

export default function ProductReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: false, margin: "-100px" });
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 0.8]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);

  return (
    <section ref={ref} className="relative min-h-screen w-full bg-stone-950 overflow-hidden">
      {/* Dramatic Background */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute inset-0 bg-gradient-to-b from-stone-950 via-stone-900/50 to-stone-950"
          style={{ opacity }}
        />
        
        {/* Radial Glow */}
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] rounded-full bg-gradient-radial from-amber-500/20 via-transparent to-transparent"
          style={{ scale, opacity: useTransform(scrollYProgress, [0.2, 0.5], [0, 0.6]) }}
        />
      </div>

      <div className="relative z-10 min-h-screen flex items-center justify-center">
        <div className="max-w-6xl mx-auto px-6">
          {/* Scene Label */}
          <motion.span
            className="inline-block text-amber-500/60 text-xs tracking-[0.4em] uppercase mb-8"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            The Answer
          </motion.span>

          {/* Two Column Layout */}
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Text Content */}
            <div className="order-2 lg:order-1">
              {/* Dramatic Reveal Text */}
              <div className="overflow-hidden mb-2">
                <motion.h2
                  className="text-5xl md:text-7xl lg:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-orange-500"
                  initial={{ opacity: 0, x: -100 }}
                  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -100 }}
                  transition={{ duration: 1.2, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                >
                  CHAI
                </motion.h2>
              </div>
              
              <div className="overflow-hidden mb-8">
                <motion.p
                  className="text-xl md:text-2xl text-stone-400 font-light"
                  initial={{ opacity: 0, x: -50 }}
                  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
                  transition={{ duration: 1, delay: 0.6 }}
                >
                  Not just a drink. A ritual. A pause. A moment reclaimed.
                </motion.p>
              </div>

              {/* Feature Pills */}
              <div className="flex flex-wrap gap-3 mb-10">
                {[
                  "Steam rising",
                  "Aromas filling",
                  "Warmth spreading",
                ].map((text, index) => (
                  <motion.span
                    key={index}
                    className="inline-block px-4 py-2 bg-amber-500/10 border border-amber-500/30 rounded-full text-amber-300/80 text-sm"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                    transition={{ duration: 0.6, delay: 0.8 + index * 0.15 }}
                  >
                    {text}
                  </motion.span>
                ))}
              </div>

              {/* Supporting Text */}
              <motion.p
                className="text-stone-500 text-base md:text-lg max-w-lg font-light leading-relaxed"
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                transition={{ duration: 1, delay: 1.2 }}
              >
                For over a decade, Chai Pe Chal has been crafting moments of stillness. 
                Each cup is an invitation to slow down, connect, and simply be present.
              </motion.p>
            </div>

            {/* Hero Image */}
            <div className="order-1 lg:order-2 relative">
              {/* Glow Ring */}
              <motion.div
                className="absolute -inset-4 rounded-full bg-gradient-to-r from-amber-500/30 to-orange-500/30 blur-2xl"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                transition={{ duration: 1.5, delay: 0.5 }}
              />
              
              {/* Main Image Container */}
              <motion.div
                className="relative aspect-square max-w-lg mx-auto"
                initial={{ opacity: 0, scale: 0.9, rotate: -5 }}
                animate={isInView ? { opacity: 1, scale: 1, rotate: 0 } : { opacity: 0, scale: 0.9, rotate: -5 }}
                transition={{ duration: 1.2, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="relative w-full h-full rounded-3xl overflow-hidden border border-amber-500/20">
                  <Image
                    src="https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=800&q=80"
                    alt="Steaming chai cup"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 500px"
                  />
                </div>
              </motion.div>

              {/* Floating Stats */}
              <motion.div
                className="absolute -right-4 top-1/4 px-4 py-3 bg-stone-900/90 backdrop-blur-sm border border-stone-800 rounded-2xl"
                initial={{ opacity: 0, x: 30 }}
                animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
                transition={{ duration: 0.8, delay: 1.4 }}
              >
                <div className="text-3xl font-bold text-amber-400">10+</div>
                <div className="text-xs text-stone-500">Years of Craft</div>
              </motion.div>

              <motion.div
                className="absolute -left-4 bottom-1/4 px-4 py-3 bg-stone-900/90 backdrop-blur-sm border border-stone-800 rounded-2xl"
                initial={{ opacity: 0, x: -30 }}
                animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
                transition={{ duration: 0.8, delay: 1.6 }}
              >
                <div className="text-3xl font-bold text-amber-400">50+</div>
                <div className="text-xs text-stone-500">Unique Blends</div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
