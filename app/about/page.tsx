"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import Link from "next/link";
import CinematicNavbar from "../components/CinematicNavbar";
import CinematicFooter from "../components/CinematicFooter";
import CinematicScrollTop from "../components/CinematicScrollTop";

// Floating particles
const aboutParticles = [
  { id: 0, left: 8, top: 20, duration: 5, delay: 0.3 },
  { id: 1, left: 20, top: 45, duration: 4.5, delay: 0.9 },
  { id: 2, left: 35, top: 12, duration: 5.5, delay: 1.6 },
  { id: 3, left: 50, top: 55, duration: 4, delay: 0.4 },
  { id: 4, left: 65, top: 25, duration: 5.2, delay: 1.1 },
  { id: 5, left: 75, top: 65, duration: 4.8, delay: 0.7 },
  { id: 6, left: 88, top: 15, duration: 5.8, delay: 1.4 },
  { id: 7, left: 92, top: 50, duration: 4.2, delay: 0.2 },
];

// Experience Cards Data
const experiences = [
  {
    icon: (
      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: "Cozy Atmosphere",
    description: "Warm Edison glow, velvet-soft seating, and a curated acoustic playlist. We've designed every corner to feel like a luxurious extension of your own living room.",
  },
  {
    icon: (
      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M13 10V3L4 14h7v7l9-11h-7z" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: "Quick Service",
    description: "We respect your time as much as your taste. Our kitchen flow is engineered to serve piping hot chai and delectable bites precisely when the craving strikes.",
  },
  {
    icon: (
      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: "Late Night Haven",
    description: "Whether you're pouring over late-night work or settling into deep midnight conversations with friends, our doors and our hearts remain open for you.",
  },
];

// Image URLs for gallery
const galleryImages = [
  "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800&q=80",
  "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=800&q=80",
  "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&q=80",
  "https://images.unsplash.com/photo-1559925393-8be0ec4767c8?w=800&q=80",
];

export default function AboutPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  
  const { scrollY } = useScroll();
  const headerY = useTransform(scrollY, [0, 400], [0, 80]);
  const headerOpacity = useTransform(scrollY, [0, 250], [1, 0]);
  
  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <main ref={containerRef} className="min-h-screen bg-stone-950 relative overflow-hidden">
      {/* Navigation */}
      <CinematicNavbar />
      
      {/* Floating Particles */}
      {aboutParticles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute w-1 h-1 bg-amber-400/20 rounded-full pointer-events-none"
          style={{
            left: `${p.left}%`,
            top: `${p.top}%`,
          }}
          animate={{
            y: [0, -40, 0],
            opacity: [0, 0.4, 0],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: "easeInOut",
          }}
        />
      ))}
      
      {/* Ambient Background */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/3 w-[600px] h-[600px] rounded-full bg-amber-500/5 blur-[150px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full bg-orange-500/5 blur-[120px]" />
        <div className="absolute top-1/2 right-0 w-[400px] h-[400px] rounded-full bg-amber-600/5 blur-[100px]" />
      </div>
      
      {/* Hero Section */}
      <motion.div
        className="relative pt-32 pb-20 px-6 text-center overflow-hidden"
        style={{ y: headerY, opacity: headerOpacity }}
      >
        {/* Header Background Glow */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-[400px] h-[400px] rounded-full bg-amber-500/10 blur-[120px] animate-pulse" />
        </div>
        
        <div className="relative z-10 max-w-4xl mx-auto">
          {/* Pre-title */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isLoaded ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-6"
          >
            <span className="inline-block text-amber-400/80 text-sm font-light tracking-[0.3em] uppercase">
              The Journey
            </span>
          </motion.div>
          
          {/* Main Title */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={isLoaded ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="text-5xl md:text-7xl lg:text-8xl font-black mb-8"
          >
            <span className="text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-stone-400">
              OUR
            </span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-orange-400">
              STORY
            </span>
          </motion.h1>
          
          {/* Decorative elements */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={isLoaded ? { scaleX: 1 } : {}}
            transition={{ duration: 1, delay: 1, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center justify-center gap-4 mb-8"
          >
            <span className="w-20 h-[1px] bg-gradient-to-r from-transparent to-amber-500/50" />
            <span className="text-amber-500/60 text-xl">✦</span>
            <span className="w-20 h-[1px] bg-gradient-to-l from-transparent to-amber-500/50" />
          </motion.div>
          
          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={isLoaded ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="text-stone-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed"
          >
            A sanctuary where the nostalgic charm of a classic Delhi tapri seamlessly blends with the refined warmth of a modern refuge.
          </motion.p>
        </div>
      </motion.div>
      
      {/* Story Section */}
      <div className="relative z-10 pb-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-32">
            {/* Image */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="relative group order-2 lg:order-1"
            >
              {/* Glow behind image */}
              <div className="absolute -inset-4 bg-gradient-to-tr from-amber-500/20 to-orange-500/20 rounded-[2rem] blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative rounded-3xl overflow-hidden aspect-[4/5] border border-stone-800">
                <img 
                  src="https://images.unsplash.com/photo-1541167760496-1628856ab772?w=800&q=80" 
                  alt="A warm cup of classic Indian chai" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/30 to-transparent" />
                <div className="absolute bottom-10 left-10 right-10">
                  <p className="text-2xl md:text-3xl font-medium text-white leading-tight drop-shadow-lg">
                    "It always starts with a cup of chai."
                  </p>
                </div>
              </div>
            </motion.div>
            
            {/* Text Content */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="order-1 lg:order-2 space-y-8"
            >
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-stone-100 to-stone-400">
                  Born from the Streets of{" "}
                </span>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-orange-400">
                  Delhi
                </span>
              </h2>
              
              <div className="w-24 h-1 bg-gradient-to-r from-amber-500 to-orange-500 rounded-full" />
              
              <div className="space-y-6 text-stone-400 text-lg leading-relaxed">
                <p>
                  <strong className="text-stone-200">Chai Pe Chal</strong> wasn't conceived in a quiet boardroom; it was forged over endless cups of steaming cutting chai at a lively, bustling tapri in Delhi. Amidst the clinking of delicate glass cups and the roar of the city, we realized a profound truth. While the modern world offered countless polished coffee chains, finding a sanctuary that felt truly like <em className="text-stone-300">"our spot"</em> was surprisingly rare.
                </p>
                <p>
                  We longed for a place that captured the raw, vibrant soul of the tapri culture—the unfiltered conversations, the comforting smell of boiling cardamom, the immediate joy of perfectly spiced snacks. But we wanted it wrapped in the embrace of warm, ambient lighting, plush seating, and a vibe welcoming enough for late-night philosophical talks or solitary evenings spent with a good book.
                </p>
                <p>
                  Today, our café serves as exactly that. It's an elegant, modern homage to the classic Indian chai culture—a space purposefully crafted to foster connection, slow down time, and bring people closer, one kulhad at a time.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
      
      {/* Experience Section */}
      <div className="relative z-10 py-20 px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-20"
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white via-stone-100 to-stone-400 mb-4">
              Why You'll Love It Here
            </h2>
            <p className="text-amber-500/70 font-light tracking-[0.2em] uppercase text-sm">
              The Chai Pe Chal Experience
            </p>
          </motion.div>
          
          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
                className="relative group"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 to-orange-500/5 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="relative p-10 rounded-3xl bg-stone-900/50 border border-stone-800 hover:border-amber-500/30 backdrop-blur-sm transition-all duration-500 h-full">
                  {/* Icon */}
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-500/20 to-orange-500/20 flex items-center justify-center text-amber-400 mb-8 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500">
                    {exp.icon}
                  </div>
                  
                  {/* Content */}
                  <h3 className="text-2xl font-bold text-white mb-5">
                    {exp.title}
                  </h3>
                  <p className="text-stone-400 leading-relaxed text-lg">
                    {exp.description}
                  </p>
                </div>
                
                {/* Corner accent */}
                <div className="absolute top-0 right-0 w-20 h-20 overflow-hidden rounded-tr-3xl">
                  <div className="absolute top-0 right-0 w-[1px] h-12 bg-gradient-to-b from-amber-500/30 to-transparent" />
                  <div className="absolute top-0 right-0 h-[1px] w-12 bg-gradient-to-l from-amber-500/30 to-transparent" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
      
      {/* Gallery Section */}
      <div className="relative z-10 py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {galleryImages.map((src, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className={`relative group ${index % 4 === 1 || index % 4 === 2 ? 'md:translate-y-8' : ''} ${index === 3 ? 'md:translate-y-16' : ''}`}
              >
                <div className="absolute -inset-2 bg-gradient-to-br from-amber-500/20 to-orange-500/20 rounded-3xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative aspect-square rounded-2xl overflow-hidden border border-stone-800">
                  <img 
                    src={src} 
                    alt={`Gallery image ${index + 1}`} 
                    className="w-full h-full object-cover scale-105 group-hover:scale-100 transition-transform duration-1000"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
      
      {/* CTA Section */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 py-20 px-6"
      >
        <div className="max-w-4xl mx-auto">
          <div className="relative rounded-3xl p-12 md:p-20 text-center overflow-hidden border border-stone-800">
            {/* Background effects */}
            <div className="absolute inset-0 bg-gradient-to-br from-stone-900 via-stone-900 to-stone-950" />
            <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/10 blur-[100px] rounded-full" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-orange-500/10 blur-[100px] rounded-full" />
            
            <div className="relative z-10">
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-8">
                Come visit us and experience <br className="hidden md:block" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-orange-400">
                  the vibe.
                </span>
              </h2>
              
              <Link
                href="/visit-us" 
                className="group relative inline-flex items-center gap-3 px-10 py-4 bg-gradient-to-r from-amber-500 to-orange-500 text-stone-950 font-bold rounded-full overflow-hidden transition-all duration-300 hover:shadow-[0_0_30px_rgba(245,158,11,0.3)]"
              >
                {/* Glow on hover */}
                <div className="absolute inset-0 bg-gradient-to-r from-amber-400 to-orange-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                <span className="relative z-10">Visit Us</span>
                <svg 
                  xmlns="http://www.w3.org/2000/svg" 
                  fill="none" 
                  viewBox="0 0 24 24" 
                  strokeWidth={2.5} 
                  stroke="currentColor" 
                  className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform duration-300"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </motion.div>
      
      {/* Back to Home CTA */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 pt-16 pb-12 px-6 text-center"
      >
        <Link
          href="/"
          className="group relative inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-stone-800 to-stone-900 border border-stone-700 text-stone-300 font-medium rounded-full overflow-hidden transition-all duration-300 hover:border-amber-500/50 hover:text-white hover:shadow-[0_0_30px_rgba(245,158,11,0.1)]"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-amber-500/0 to-orange-500/0 group-hover:from-amber-500/10 group-hover:to-orange-500/10 transition-all duration-500" />
          
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
            className="w-5 h-5 group-hover:-translate-x-1 transition-transform duration-300 relative z-10"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
          </svg>
          
          <span className="relative z-10">Back to Home</span>
        </Link>
      </motion.div>
      
      {/* Footer */}
      <CinematicFooter />
      
      {/* Scroll to Top */}
      <CinematicScrollTop />
    </main>
  );
}
