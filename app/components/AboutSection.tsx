"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";

export default function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} id="about" className="py-24 sm:py-32 bg-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-amber-50 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1525610553991-2bede1a236e2?w=800&q=80"
                alt="Friends at Chai Pe Chal"
                className="w-full aspect-[4/5] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-900/30 to-transparent" />
            </div>
            
            {/* Floating quote */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="absolute -bottom-6 -right-6 bg-white rounded-2xl p-6 shadow-xl max-w-xs"
            >
              <p className="font-serif text-lg text-stone-800 italic">
                "More than a café, it's your second home."
              </p>
            </motion.div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="inline-block text-sm font-semibold tracking-widest text-amber-600 uppercase mb-4">
              Our Story
            </span>
            
            <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-stone-900 mb-6 leading-tight">
              Where Every Sip
              <br />
              <span className="text-amber-600">Tells a Story</span>
            </h2>

            <div className="space-y-6 text-stone-600 text-lg leading-relaxed">
              <p>
                It started with a simple idea: bringing back the charm of old-school tapris but with a modern, cozy twist. <strong className="text-stone-900">Chai Pe Chal</strong> isn't just about grabbing a quick cup of coffee; it's about the hours spent laughing with friends, the quiet moments with a good book, and the warmth of a community coming together.
              </p>
              <p>
                We source the finest local tea leaves and freshly roast our coffee beans to ensure every cup feels like a warm hug. Whether you're here for our signature kulhad chai, a cheesy vada pav, or just a comfortable chair to work from, we've got a spot waiting for you.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mt-10 pt-10 border-t border-stone-200">
              {[
                { value: "50+", label: "Menu Items" },
                { value: "1000+", label: "Happy Customers" },
                { value: "5", label: "Years Serving" },
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.5 + index * 0.1, duration: 0.5 }}
                  className="text-center"
                >
                  <div className="text-3xl sm:text-4xl font-bold text-stone-900">{stat.value}</div>
                  <div className="text-sm text-stone-500 mt-1">{stat.label}</div>
                </motion.div>
              ))}
            </div>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.8, duration: 0.5 }}
              className="mt-10"
            >
              <Link
                href="/about"
                className="group inline-flex items-center gap-2 px-8 py-4 bg-stone-900 text-white font-semibold rounded-full hover:bg-stone-800 transition-all duration-300"
              >
                Read Our Full Journey
                <svg className="w-5 h-5 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3" />
                </svg>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
