"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const testimonials = [
  {
    id: 1,
    name: "Priya Sharma",
    role: "Tech Professional",
    quote: "In the chaos of startup life, Chai Pe Chal is my sanctuary. Their Masala Chai is the perfect reset between meetings.",
    rating: 5,
    avatar: "PS",
  },
  {
    id: 2,
    name: "Rahul Verma",
    role: "Frequent Visitor",
    quote: "Ten years, and they still make the best chai in town. The Kesar Chai is pure liquid gold. My weekend ritual.",
    rating: 5,
    avatar: "RV",
  },
  {
    id: 3,
    name: "Ananya Patel",
    role: "Food Blogger",
    quote: "I've documented chai across India. Chai Pe Chal's attention to tradition while innovating with flavors is unmatched.",
    rating: 5,
    avatar: "AP",
  },
  {
    id: 4,
    name: "Vikram Singh",
    role: "Writer",
    quote: "This is where stories begin. Every cup comes with a side of inspiration. The ambiance tells tales of decades.",
    rating: 5,
    avatar: "VS",
  },
];

const trustBadges = [
  { number: "10K+", label: "Happy Regulars" },
  { number: "50+", label: "Unique Chai Blends" },
  { number: "4.9", label: "Average Rating" },
  { number: "11", label: "Years of Legacy" },
];

export default function TrustSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: false, margin: "-100px" });

  return (
    <section ref={ref} className="relative w-full bg-stone-950 overflow-hidden py-20 md:py-32">
      {/* Background Glow */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-amber-500/5 blur-[150px]"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 2 }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.span
            className="inline-block text-amber-500/60 text-xs tracking-[0.4em] uppercase mb-4"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.8 }}
          >
            Voices
          </motion.span>
          
          <div className="overflow-hidden">
            <motion.h2
              className="text-4xl md:text-6xl font-bold text-white mb-4"
              initial={{ opacity: 0, y: 60 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
              transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              Stories from
            </motion.h2>
          </div>
          
          <div className="overflow-hidden">
            <motion.h2
              className="text-4xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-orange-500"
              initial={{ opacity: 0, y: 60 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
              transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              Our Community
            </motion.h2>
          </div>
        </div>

        {/* Trust Badges - Floating */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-20">
          {trustBadges.map((badge, index) => (
            <motion.div
              key={index}
              className="relative group"
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
              transition={{ duration: 0.8, delay: 0.3 + index * 0.15 }}
            >
              {/* Glass Card */}
              <div className="relative p-6 md:p-8 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 overflow-hidden">
                {/* Hover Glow */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-amber-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                />
                
                {/* Content */}
                <div className="relative z-10 text-center">
                  <motion.div
                    className="text-3xl md:text-4xl font-black text-amber-400 mb-1"
                    initial={{ scale: 0.5 }}
                    animate={isInView ? { scale: 1 } : { scale: 0.5 }}
                    transition={{ duration: 0.6, delay: 0.5 + index * 0.15, type: "spring" }}
                  >
                    {badge.number}
                  </motion.div>
                  <div className="text-stone-400 text-sm">{badge.label}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Testimonials Carousel */}
        <div className="relative">
          <div className="flex overflow-x-auto pb-8 gap-6 snap-x snap-mandatory scrollbar-hide">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.id}
                className="flex-shrink-0 w-[350px] md:w-[400px] snap-center"
                initial={{ opacity: 0, y: 60 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
                transition={{ duration: 0.8, delay: 0.6 + index * 0.2 }}
              >
                {/* Cinematic Testimonial Card */}
                <div className="relative p-8 rounded-3xl bg-gradient-to-br from-stone-900/80 to-stone-950/80 border border-white/5 overflow-hidden h-full">
                  {/* Quote Mark */}
                  <div className="absolute top-6 right-8 text-8xl font-serif text-amber-500/10 leading-none">
                    "
                  </div>
                  
                  {/* Rating Stars */}
                  <div className="flex gap-1 mb-6">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <motion.svg
                        key={i}
                        className="w-5 h-5 text-amber-400"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                        initial={{ opacity: 0, scale: 0 }}
                        animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }}
                        transition={{ duration: 0.3, delay: 0.8 + index * 0.2 + i * 0.1 }}
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </motion.svg>
                    ))}
                  </div>
                  
                  {/* Quote */}
                  <blockquote className="text-stone-300 text-lg font-light leading-relaxed mb-8 relative z-10">
                    &ldquo;{testimonial.quote}&rdquo;
                  </blockquote>
                  
                  {/* Author */}
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center text-white font-bold text-sm">
                      {testimonial.avatar}
                    </div>
                    <div>
                      <div className="text-white font-semibold">{testimonial.name}</div>
                      <div className="text-stone-500 text-sm">{testimonial.role}</div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Scroll Hint */}
        <div className="flex justify-center mt-4">
          <motion.p
            className="text-stone-600 text-sm flex items-center gap-2"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 1, delay: 1.5 }}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
            Swipe to explore more stories
          </motion.p>
        </div>
      </div>
    </section>
  );
}
