"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import Link from "next/link";
import CinematicNavbar from "../components/CinematicNavbar";
import CinematicFooter from "../components/CinematicFooter";
import CinematicScrollTop from "../components/CinematicScrollTop";

// Required links
const MAP_LINK = "https://maps.app.goo.gl/UAM7Wq3pDTYrCqK4A";
const INSTA_LINK = "https://www.instagram.com/chai.pe.chal/";

// Floating particles
const visitParticles = [
  { id: 0, left: 5, top: 15, duration: 5, delay: 0.2 },
  { id: 1, left: 15, top: 40, duration: 4.5, delay: 0.8 },
  { id: 2, left: 30, top: 10, duration: 5.5, delay: 1.5 },
  { id: 3, left: 45, top: 50, duration: 4, delay: 0.5 },
  { id: 4, left: 60, top: 20, duration: 5.2, delay: 1.2 },
  { id: 5, left: 75, top: 60, duration: 4.8, delay: 0.9 },
  { id: 6, left: 85, top: 30, duration: 5.8, delay: 1.8 },
  { id: 7, left: 95, top: 55, duration: 4.2, delay: 0.3 },
];

// Contact Cards Data
const contactCards = [
  {
    icon: (
      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: "Location",
    content: (
      <>
        Dwarka Mor, Plot no 341,<br/>
        opp. Metro pillar no- 791,<br/>
        Nishat Park, Sector 15 Dwarka,<br/>
        New Delhi 110059
      </>
    ),
  },
  {
    icon: (
      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: "Opening Hours",
    content: (
      <>
        <strong className="text-amber-400">Everyday:</strong> 10:00 AM - 11:00 PM<br/>
        <span className="text-sm text-stone-500 italic">(Perfect for late-night cravings)</span>
      </>
    ),
  },
  {
    icon: (
      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: "Reach Out",
    content: (
      <>
        <span className="text-stone-200">+91 87000 23018</span>
      </>
    ),
    cta: {
      href: INSTA_LINK,
      label: "Follow us for updates",
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z"/>
        </svg>
      ),
    },
  },
];

export default function VisitUsPage() {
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
      {visitParticles.map((p) => (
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
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] rounded-full bg-amber-500/5 blur-[150px]" />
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
              Find Your Way
            </span>
          </motion.div>
          
          {/* Main Title */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={isLoaded ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="text-5xl md:text-7xl lg:text-8xl font-black mb-6"
          >
            <span className="text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-stone-400">
              VISIT
            </span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-orange-400">
              US
            </span>
          </motion.h1>
          
          {/* Location Pin */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isLoaded ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="text-5xl mb-6"
          >
            📍
          </motion.div>
          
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
            Come for the chai. Stay for the vibes.
          </motion.p>
        </div>
      </motion.div>
      
      {/* Content Section */}
      <div className="relative z-10 pb-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">
            
            {/* Contact Cards - Left Column */}
            <div className="lg:col-span-2 space-y-6">
              {contactCards.map((card, index) => (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
                  className="relative group"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 to-orange-500/5 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  <div className="relative p-8 rounded-3xl bg-stone-900/50 border border-stone-800 hover:border-amber-500/30 backdrop-blur-sm transition-all duration-500">
                    {/* Icon */}
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-500/20 to-orange-500/20 flex items-center justify-center text-amber-400 mb-6 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500">
                      {card.icon}
                    </div>
                    
                    {/* Content */}
                    <h3 className="text-2xl font-bold text-white mb-4">
                      {card.title}
                    </h3>
                    <p className="text-stone-400 leading-relaxed text-lg">
                      {card.content}
                    </p>
                    
                    {/* CTA Button if exists */}
                    {card.cta && (
                      <a 
                        href={card.cta.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-6 group/btn inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-stone-800 to-stone-900 border border-stone-700 text-stone-300 text-sm font-semibold rounded-full overflow-hidden transition-all duration-300 hover:border-amber-500/50 hover:text-white hover:shadow-[0_0_20px_rgba(245,158,11,0.1)] w-full justify-center"
                      >
                        <div className="absolute inset-0 bg-gradient-to-r from-amber-500/0 to-orange-500/0 group-hover/btn:from-amber-500/10 group-hover/btn:to-orange-500/10 transition-all duration-500" />
                        <span className="relative z-10 flex items-center gap-2">
                          {card.cta.icon}
                          {card.cta.label}
                        </span>
                      </a>
                    )}
                  </div>
                  
                  {/* Corner accent */}
                  <div className="absolute top-0 right-0 w-20 h-20 overflow-hidden rounded-tr-3xl">
                    <div className="absolute top-0 right-0 w-[1px] h-12 bg-gradient-to-b from-amber-500/30 to-transparent" />
                    <div className="absolute top-0 right-0 h-[1px] w-12 bg-gradient-to-l from-amber-500/30 to-transparent" />
                  </div>
                </motion.div>
              ))}
            </div>
            
            {/* Map Section - Right Column */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-3"
            >
              {/* Map Container */}
              <div className="relative rounded-3xl overflow-hidden border border-stone-800 shadow-2xl">
                {/* Glow behind map */}
                <div className="absolute -inset-4 bg-gradient-to-tr from-amber-500/10 to-orange-500/10 rounded-[2rem] blur-xl opacity-50" />
                
                <div className="relative aspect-[4/3] lg:aspect-auto lg:h-full min-h-[400px]">
                  <iframe 
                    src="https://maps.google.com/maps?q=Chai%20Pe%20Chal,%20Dwarka%20Mor,%20New%20Delhi&t=&z=15&ie=UTF8&iwloc=&output=embed"
                    className="w-full h-full border-0 outline-none"
                    allowFullScreen={true} 
                    loading="lazy" 
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Chai Pe Chal Google Maps Location"
                  />
                </div>
              </div>
              
              {/* Get Directions CTA */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="mt-8 text-center"
              >
                <a 
                  href={MAP_LINK} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="group relative inline-flex items-center gap-3 px-10 py-4 bg-gradient-to-r from-amber-500 to-orange-500 text-stone-950 font-bold rounded-full overflow-hidden transition-all duration-300 hover:shadow-[0_0_40px_rgba(245,158,11,0.4)] hover:-translate-y-1"
                >
                  {/* Glow on hover */}
                  <div className="absolute inset-0 bg-gradient-to-r from-amber-400 to-orange-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  <span className="relative z-10 flex items-center gap-3">
                    Get Directions
                    <svg 
                      xmlns="http://www.w3.org/2000/svg" 
                      fill="none" 
                      viewBox="0 0 24 24" 
                      strokeWidth={2.5} 
                      stroke="currentColor" 
                      className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                    </svg>
                  </span>
                </a>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
      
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
