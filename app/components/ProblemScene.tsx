"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function ProblemScene() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: false, margin: "-100px" });

  return (
    <section ref={ref} className="relative min-h-screen w-full bg-stone-950 flex items-center justify-center overflow-hidden">
      {/* Background Atmosphere */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute top-0 left-1/4 w-[600px] h-[600px] rounded-full bg-stone-900/50 blur-[120px]"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 1.5 }}
        />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 py-24 text-center">
        {/* Scene Label */}
        <motion.span
          className="inline-block text-amber-500/60 text-xs tracking-[0.4em] uppercase mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          The Reality
        </motion.span>

        {/* Main Problem Statement */}
        <div className="overflow-hidden mb-6">
          <motion.h2
            className="text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight"
            initial={{ opacity: 0, y: 60 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
            transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            Life moves fast.
          </motion.h2>
        </div>

        <div className="overflow-hidden mb-12">
          <motion.h2
            className="text-4xl md:text-6xl lg:text-7xl font-bold text-stone-500 leading-tight"
            initial={{ opacity: 0, y: 60 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
            transition={{ duration: 1, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            Moments slip away.
          </motion.h2>
        </div>

        {/* Problem Context */}
        <motion.p
          className="text-stone-400 text-lg md:text-xl max-w-2xl mx-auto mb-16 font-light"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 1, delay: 1 }}
        >
          Between deadlines and daily chaos, we forget to pause.<br />
          To breathe. To simply... be.
        </motion.p>

        {/* Visual Pain Points */}
        <div className="flex flex-wrap justify-center gap-8 md:gap-16">
          {[
            { icon: "⏰", text: "Rushed mornings" },
            { icon: "📱", text: "Digital fatigue" },
            { icon: "😔", text: "Lost connections" },
          ].map((point, index) => (
            <motion.div
              key={index}
              className="flex flex-col items-center gap-3"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.8, delay: 1.2 + index * 0.2 }}
            >
              <div className="w-16 h-16 rounded-full bg-stone-900/80 border border-stone-800 flex items-center justify-center text-2xl">
                {point.icon}
              </div>
              <span className="text-stone-500 text-sm">{point.text}</span>
            </motion.div>
          ))}
        </div>

        {/* Transition Hook */}
        <motion.div
          className="mt-24"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 1, delay: 2 }}
        >
          <motion.p
            className="text-amber-400/80 text-lg md:text-xl font-light"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            But what if there was a way to reclaim those moments?
          </motion.p>
        </motion.div>
      </div>

      {/* Scroll hint */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 1, delay: 2.5 }}
      >
        <motion.div
          className="w-6 h-10 rounded-full border-2 border-stone-700 flex justify-center pt-2"
          animate={{ borderColor: ["#44403c", "#78716c", "#44403c"] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <motion.div
            className="w-1 h-2 bg-stone-500 rounded-full"
            animate={{ y: [0, 12, 0], opacity: [1, 0.3, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
