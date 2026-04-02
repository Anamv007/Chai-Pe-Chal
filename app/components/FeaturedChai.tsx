"use client";

import { motion, useInView } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";

interface ChaiItem {
  id: string;
  name: string;
  tagline: string;
  image: string;
  price: string;
}

const featuredChais: ChaiItem[] = [
  {
    id: "masala",
    name: "Masala Chai",
    tagline: "Our signature blend",
    image: "/masala-chai.png",
    price: "₹30"
  },
  {
    id: "kesar",
    name: "Kesar Kulhad",
    tagline: "Saffron bliss",
    image: "/kesar-chai.png",
    price: "₹60"
  },
  {
    id: "chocolate",
    name: "Chocolate Chai",
    tagline: "Indulgent twist",
    image: "/chocolate-chai.png",
    price: "₹50"
  },
  {
    id: "iced",
    name: "Iced Chai",
    tagline: "Summer favorite",
    image: "/iced-chai.png",
    price: "₹70"
  }
];

export default function FeaturedChai() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-24 sm:py-32 bg-gradient-to-b from-white to-stone-50 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-amber-200 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-sm font-semibold tracking-widest text-amber-600 uppercase mb-4">
            House Specials
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-stone-900 mb-4">
            Signature Chai Collection
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-stone-600">
            Crafted with love, served with warmth. Each cup tells a story of tradition and taste.
          </p>
        </motion.div>

        {/* Chai Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredChais.map((chai, index) => (
            <motion.div
              key={chai.id}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="group relative"
            >
              <div className="relative bg-white rounded-3xl p-6 shadow-lg shadow-stone-200/50 border border-stone-100 hover:shadow-xl hover:shadow-stone-300/50 transition-all duration-300 overflow-hidden">
                {/* Hover gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-amber-50/0 to-amber-50/0 group-hover:from-amber-50/50 group-hover:to-orange-50/50 transition-all duration-500" />
                
                {/* Image */}
                <div className="relative h-48 mb-4 rounded-2xl bg-gradient-to-br from-stone-100 to-stone-50 overflow-hidden">
                  <Image
                    src={chai.image}
                    alt={chai.name}
                    fill
                    className="object-contain p-4 transition-transform duration-500 group-hover:scale-110"
                  />
                  
                  {/* Price Badge */}
                  <div className="absolute top-3 right-3 px-3 py-1.5 bg-stone-900 text-white text-sm font-bold rounded-full">
                    {chai.price}
                  </div>
                </div>

                {/* Content */}
                <div className="relative text-center">
                  <h3 className="font-serif text-xl font-bold text-stone-900 mb-1 group-hover:text-amber-700 transition-colors">
                    {chai.name}
                  </h3>
                  <p className="text-sm text-stone-500">{chai.tagline}</p>
                </div>

                {/* Bottom decoration */}
                <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-12 h-1 bg-gradient-to-r from-amber-400 to-orange-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="mt-16 text-center"
        >
          <Link
            href="/menu"
            className="group inline-flex items-center gap-2 px-8 py-4 bg-stone-900 text-white font-semibold rounded-full hover:bg-stone-800 transition-all duration-300 hover:shadow-lg hover:shadow-stone-900/25"
          >
            View Full Menu
            <svg className="w-5 h-5 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3" />
            </svg>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
