"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { CONTACT, HOURS, ADDRESS } from "../lib/config";

export default function ConversionCTA() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: false, margin: "-100px" });

  return (
    <section ref={ref} className="relative w-full bg-stone-950 overflow-hidden py-32 md:py-48">
      {/* Dramatic Background */}
      <div className="absolute inset-0">
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-stone-950 via-stone-950 to-stone-900" />
        
        {/* Spotlight Effect */}
        <motion.div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[1200px] h-[800px]"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 1.5 }}
        >
          {/* Radial Glow */}
          <div className="absolute inset-0 bg-gradient-radial from-amber-500/30 via-amber-500/10 to-transparent" />
          
          {/* Animated Pulse Rings */}
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-amber-500/20"
              initial={{ width: 0, height: 0, opacity: 1 }}
              animate={{ 
                width: [0, 400 + i * 200, 800 + i * 200],
                height: [0, 400 + i * 200, 800 + i * 200],
                opacity: [1, 0.5, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                delay: i * 1.5,
                ease: "easeOut",
              }}
            />
          ))}
        </motion.div>

        {/* Bottom Fade */}
        <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-stone-900 to-transparent" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        {/* Pre-heading */}
        <motion.span
          className="inline-block text-amber-500/60 text-xs tracking-[0.4em] uppercase mb-6"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Your Moment Awaits
        </motion.span>

        {/* Main CTA */}
        <div className="overflow-hidden mb-8">
          <motion.h2
            className="text-5xl md:text-7xl lg:text-8xl font-black text-white"
            initial={{ opacity: 0, y: 100 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 100 }}
            transition={{ duration: 1.2, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            Ready to
          </motion.h2>
        </div>
        
        <div className="overflow-hidden mb-12">
          <motion.h2
            className="text-5xl md:text-7xl lg:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-orange-500"
            initial={{ opacity: 0, y: 100 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 100 }}
            transition={{ duration: 1.2, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            Begin Your Story?
          </motion.h2>
        </div>

        {/* Supporting Text */}
        <motion.p
          className="text-stone-400 text-lg md:text-xl max-w-2xl mx-auto mb-12 font-light"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
        >
          Every great story starts with a single moment. Yours begins with the first sip.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 1, delay: 1 }}
        >
          {/* Primary CTA - Glow Effect */}
          <div className="relative">
            <motion.div
              className="absolute -inset-2 bg-gradient-to-r from-amber-500 via-orange-500 to-amber-500 rounded-full blur-lg opacity-75"
              animate={{
                opacity: [0.5, 0.8, 0.5],
                scale: [0.98, 1.02, 0.98],
              }}
              transition={{ duration: 3, repeat: Infinity }}
            />
            <motion.button
              className="relative px-10 py-5 bg-gradient-to-r from-amber-500 to-orange-500 text-stone-950 font-bold text-lg rounded-full"
              whileHover={{ scale: 1.05, boxShadow: "0 0 60px rgba(245, 158, 11, 0.6)" }}
              whileTap={{ scale: 0.98 }}
            >
              <span className="relative z-10 flex items-center gap-3">
                Visit Us Today
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </span>
            </motion.button>
          </div>

          {/* Secondary CTA */}
          <motion.a
            href={`tel:+91${CONTACT.phone.replace(/\s/g, '')}`}
            className="relative px-10 py-5 border-2 border-stone-700 text-white font-semibold text-lg rounded-full group"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.8, delay: 1.2 }}
            whileHover={{ borderColor: "#d97706", backgroundColor: "rgba(245, 158, 11, 0.1)" }}
          >
            <span className="flex items-center gap-3">
              Call to Order
              <svg className="w-5 h-5 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
            </span>
          </motion.a>
        </motion.div>

        {/* Urgency Text */}
        <motion.p
          className="text-stone-600 text-sm"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 1, delay: 1.4 }}
        >
          Open daily: {HOURS.display}
        </motion.p>

        {/* Location Hint */}
        <motion.div
          className="mt-8 inline-flex items-center gap-2 text-stone-500 text-sm"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 1, delay: 1.6 }}
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          Find us in the heart of the city
        </motion.div>
      </div>

      {/* Decorative Bottom Border */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-amber-500/50 to-transparent"
        initial={{ opacity: 0, scaleX: 0 }}
        animate={isInView ? { opacity: 1, scaleX: 1 } : { opacity: 0, scaleX: 0 }}
        transition={{ duration: 1.5, delay: 1.8 }}
      />
    </section>
  );
}
