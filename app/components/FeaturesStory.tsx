"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import Image from "next/image";

const chaiVarieties = [
  {
    id: 1,
    name: "Masala Chai",
    tagline: "The Classic",
    description: "Our signature blend. Bold Assam tea meets aromatic spices—ginger, cardamom, cinnamon, and a whisper of clove. The heartbeat of Indian mornings.",
    image: "https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=600&q=80",
    color: "from-amber-600 to-orange-700",
    accent: "bg-amber-500",
  },
  {
    id: 2,
    name: "Kesar Chai",
    tagline: "The Luxurious",
    description: "Saffron threads steeped in creamy milk. Each sip carries the golden essence of Kashmir. Pure indulgence, served warm.",
    image: "https://images.unsplash.com/photo-1597318181409-cf64d0b5d8a2?w=600&q=80",
    color: "from-yellow-500 to-amber-600",
    accent: "bg-yellow-500",
  },
  {
    id: 3,
    name: "Chocolate Chai",
    tagline: "The Indulgent",
    description: "Rich cocoa meets our masala blend. A chocolate lover's dream with a spicy twist. Decadent without being overwhelming.",
    image: "https://images.unsplash.com/photo-1610889556528-9a770e32642f?w=600&q=80",
    color: "from-amber-800 to-stone-700",
    accent: "bg-amber-800",
  },
  {
    id: 4,
    name: "Iced Chai",
    tagline: "The Refreshing",
    description: "Our masala blend, chilled to perfection. Served over ice with a splash of milk. The taste of Indian summers in a glass.",
    image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=600&q=80",
    color: "from-stone-500 to-stone-600",
    accent: "bg-stone-500",
  },
];

export default function FeaturesStory() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: false, margin: "-100px" });
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section ref={ref} className="relative w-full bg-stone-950 overflow-hidden">
      {/* Section Header */}
      <div className="text-center py-20 md:py-32">
        <motion.span
          className="inline-block text-amber-500/60 text-xs tracking-[0.4em] uppercase mb-4"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.8 }}
        >
          The Collection
        </motion.span>
        
        <div className="overflow-hidden">
          <motion.h2
            className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-4"
            initial={{ opacity: 0, y: 60 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            Four Stories.
          </motion.h2>
        </div>
        
        <div className="overflow-hidden">
          <motion.h2
            className="text-4xl md:text-6xl lg:text-7xl font-bold text-stone-600"
            initial={{ opacity: 0, y: 60 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
            transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            One Passion.
          </motion.h2>
        </div>
      </div>

      {/* Featured Chai Slider */}
      <div className="relative pb-20 md:pb-32">
        <div className="max-w-7xl mx-auto px-6">
          {/* Main Featured Card */}
          <div className="relative">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center"
            >
              {/* Image Side */}
              <div className="relative order-2 lg:order-1">
                <div className={`relative aspect-[4/3] rounded-3xl overflow-hidden bg-gradient-to-br ${chaiVarieties[activeIndex].color}`}>
                  <Image
                    src={chaiVarieties[activeIndex].image}
                    alt={chaiVarieties[activeIndex].name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                  
                  {/* Floating Number */}
                  <motion.div
                    className="absolute top-6 right-6 text-8xl md:text-9xl font-black text-white/10"
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                  >
                    0{activeIndex + 1}
                  </motion.div>
                </div>
              </div>

              {/* Content Side */}
              <div className="order-1 lg:order-2">
                {/* Tagline */}
                <motion.span
                  className={`inline-block px-3 py-1 ${chaiVarieties[activeIndex].accent} text-stone-950 text-xs font-bold tracking-wider uppercase rounded-full mb-4`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                >
                  {chaiVarieties[activeIndex].tagline}
                </motion.span>

                {/* Name */}
                <div className="overflow-hidden mb-4">
                  <motion.h3
                    className="text-4xl md:text-5xl lg:text-6xl font-black text-white"
                    initial={{ y: "100%" }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  >
                    {chaiVarieties[activeIndex].name}
                  </motion.h3>
                </div>

                {/* Description */}
                <motion.p
                  className="text-stone-400 text-lg md:text-xl font-light leading-relaxed mb-8"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.6 }}
                >
                  {chaiVarieties[activeIndex].description}
                </motion.p>

                {/* CTA */}
                <motion.div
                  className="flex gap-4"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.8 }}
                >
                  <motion.button
                    className="px-6 py-3 bg-amber-500 text-stone-950 font-bold rounded-full"
                    whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(245, 158, 11, 0.4)" }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Order Now
                  </motion.button>
                  <motion.button
                    className="px-6 py-3 border border-stone-700 text-white font-medium rounded-full"
                    whileHover={{ borderColor: "#d97706", color: "#fbbf24" }}
                  >
                    View Menu
                  </motion.button>
                </motion.div>
              </div>
            </motion.div>
          </div>

          {/* Navigation Dots */}
          <div className="flex justify-center gap-3 mt-12">
            {chaiVarieties.map((_, index) => (
              <motion.button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`h-2 rounded-full transition-all duration-500 ${
                  index === activeIndex 
                    ? "w-12 bg-amber-500" 
                    : "w-2 bg-stone-700 hover:bg-stone-600"
                }`}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
              />
            ))}
          </div>

          {/* Navigation Arrows */}
          <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 flex justify-between pointer-events-none">
            <motion.button
              onClick={() => setActiveIndex((prev) => (prev === 0 ? chaiVarieties.length - 1 : prev - 1))}
              className="pointer-events-auto w-12 h-12 rounded-full bg-stone-900/80 border border-stone-800 flex items-center justify-center text-white ml-4"
              whileHover={{ scale: 1.1, backgroundColor: "#292524" }}
              whileTap={{ scale: 0.95 }}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </motion.button>
            <motion.button
              onClick={() => setActiveIndex((prev) => (prev === chaiVarieties.length - 1 ? 0 : prev + 1))}
              className="pointer-events-auto w-12 h-12 rounded-full bg-stone-900/80 border border-stone-800 flex items-center justify-center text-white mr-4"
              whileHover={{ scale: 1.1, backgroundColor: "#292524" }}
              whileTap={{ scale: 0.95 }}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </motion.button>
          </div>
        </div>
      </div>

      {/* Thumbnail Strip */}
      <div className="pb-20">
        <div className="max-w-5xl mx-auto px-6">
          <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
            {chaiVarieties.map((chai, index) => (
              <motion.button
                key={chai.id}
                onClick={() => setActiveIndex(index)}
                className={`relative flex-shrink-0 w-48 aspect-[3/4] rounded-2xl overflow-hidden border-2 transition-all duration-500 ${
                  index === activeIndex 
                    ? "border-amber-500 scale-105" 
                    : "border-transparent opacity-60 hover:opacity-100"
                }`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Image
                  src={chai.image}
                  alt={chai.name}
                  fill
                  className="object-cover"
                  sizes="192px"
                />
                <div className="absolute bottom-3 left-3 right-3">
                  <p className="text-white text-sm font-bold">{chai.name}</p>
                  <p className="text-stone-400 text-xs">{chai.tagline}</p>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
