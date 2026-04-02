"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import Link from "next/link";
import React from "react";
import CinematicNavbar from "../components/CinematicNavbar";
import CinematicFooter from "../components/CinematicFooter";
import CinematicScrollTop from "../components/CinematicScrollTop";

// Types
type Category = "Chai" | "Coffee" | "Fast Food" | "Chinese";

interface MenuItem {
  id: string;
  name: string;
  price: string;
  description: string;
  category: Category;
  dietary?: "veg" | "non-veg";
}

// Menu Data
const menuItems: MenuItem[] = [
  // Chai
  { id: "c1", name: "Classic Masala Chai", price: "₹30", description: "Our signature blend of strong tea and aromatic Indian spices.", category: "Chai", dietary: "veg" },
  { id: "c2", name: "Adrak Tulsi Chai", price: "₹40", description: "Soothing ginger and holy basil infused tea, perfect for any weather.", category: "Chai", dietary: "veg" },
  { id: "c3", name: "Elaichi Premium", price: "₹45", description: "Rich cardamom flavored milk tea with a touch of sweetness.", category: "Chai", dietary: "veg" },
  { id: "c4", name: "Kesar Kulhad Chai", price: "₹60", description: "Saffron infused tea served in a traditional earthen pot.", category: "Chai", dietary: "veg" },
  { id: "c5", name: "Kashmiri Kahwa", price: "₹70", description: "Traditional green tea preparation with saffron, almonds, and spices.", category: "Chai", dietary: "veg" },
  { id: "c6", name: "Cutting Chai", price: "₹20", description: "Half-glass of strong, boiled tapri-style Mumbai tea.", category: "Chai", dietary: "veg" },
  
  // Coffee
  { id: "cf1", name: "Filter Kaapi", price: "₹50", description: "Authentic South Indian degree coffee frothed to perfection.", category: "Coffee", dietary: "veg" },
  { id: "cf2", name: "Cappuccino", price: "₹99", description: "Rich espresso topped with deeply frothed steamed milk.", category: "Coffee", dietary: "veg" },
  { id: "cf3", name: "Cold Coffee Classic", price: "₹120", description: "Thick, sweet, and creamy chilled coffee blend.", category: "Coffee", dietary: "veg" },
  { id: "cf4", name: "Hazelnut Frappe", price: "₹149", description: "Iced blended coffee with premium hazelnut syrup and whipped cream.", category: "Coffee", dietary: "veg" },
  { id: "cf5", name: "Mocha Burst", price: "₹130", description: "Espresso combined with rich chocolate syrup and steamed milk.", category: "Coffee", dietary: "veg" },
  { id: "cf6", name: "Americano", price: "₹80", description: "Simple, smooth, and robust watered-down espresso.", category: "Coffee", dietary: "veg" },

  // Fast Food
  { id: "ff1", name: "Bombay Vada Pav", price: "₹35", description: "Spicy potato dumpling stuffed in a soft bun with lip-smacking chutneys.", category: "Fast Food", dietary: "veg" },
  { id: "ff2", name: "Peri Peri Fries", price: "₹90", description: "Crispy french fries tossed in an addictive spicy peri peri mix.", category: "Fast Food", dietary: "veg" },
  { id: "ff3", name: "Cheese Grilled Sandwich", price: "₹110", description: "Three layers of bread loaded with veggies, cheese, and green chutney.", category: "Fast Food", dietary: "veg" },
  { id: "ff4", name: "Classic Aloo Tikki Burger", price: "₹85", description: "Crunchy potato patty with fresh lettuce, tomatoes and special mayo.", category: "Fast Food", dietary: "veg" },
  { id: "ff5", name: "Nachos with Salsa", price: "₹120", description: "Crispy corn tortillas served with tangy Mexican salsa and cheese dip.", category: "Fast Food", dietary: "veg" },
  { id: "ff6", name: "Paneer Wrap", price: "₹140", description: "Soft tortilla strip heavily stuffed with spiced cottage cheese.", category: "Fast Food", dietary: "veg" },

  // Chinese
  { id: "ch1", name: "Veg Hakka Noodles", price: "₹130", description: "Wok-tossed noodles with julienned vegetables and soy sauce.", category: "Chinese", dietary: "veg" },
  { id: "ch2", name: "Chilli Paneer Dry", price: "₹160", description: "Cottage cheese cubes tossed in a spicy, sweet and tangy sauce.", category: "Chinese", dietary: "veg" },
  { id: "ch3", name: "Veg Manchurian", price: "₹140", description: "Fried veggie balls in a spicy, sweet and tangy brown sauce.", category: "Chinese", dietary: "veg" },
  { id: "ch4", name: "Spring Rolls", price: "₹110", description: "Crispy deep-fried rolls stuffed with crunchy stir-fried veggies.", category: "Chinese", dietary: "veg" },
  { id: "ch5", name: "Fried Rice", price: "₹130", description: "Classic wok-tossed rice with finely chopped seasonal vegetables.", category: "Chinese", dietary: "veg" },
  { id: "ch6", name: "Honey Chilli Potato", price: "₹140", description: "Crispy potato fries glazed with sticky honey-chilli sauce.", category: "Chinese", dietary: "veg" },
];

const categories: Category[] = ["Chai", "Coffee", "Fast Food", "Chinese"];

// Category Icons (SVG paths)
const categoryIcons: Record<Category, React.ReactNode> = {
  Chai: (
    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M17 8h1a4 4 0 1 1 0 8h-1M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V8zM6 1v4M10 1v4M14 1v4" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  Coffee: (
    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M18 8h1a4 4 0 0 1 0 8h-1M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8zM6 1v3M10 1v3M14 1v3" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  "Fast Food": (
    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M3 11h18M5 11V9a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v2M7 11v6a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2v-6" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  Chinese: (
    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c1.5 0 3-.3 4.3-.9M12 2c3 0 5.5 2 6.5 5M12 2c-3 0-5.5 2-6.5 5" strokeLinecap="round"/>
      <path d="M12 12v6M9 15h6" strokeLinecap="round"/>
    </svg>
  ),
};

// Floating particles
const menuParticles = [
  { id: 0, left: 5, top: 15, duration: 5, delay: 0.2 },
  { id: 1, left: 15, top: 35, duration: 4.5, delay: 0.8 },
  { id: 2, left: 25, top: 10, duration: 5.5, delay: 1.5 },
  { id: 3, left: 35, top: 45, duration: 4, delay: 0.5 },
  { id: 4, left: 50, top: 20, duration: 5.2, delay: 1.2 },
  { id: 5, left: 60, top: 55, duration: 4.8, delay: 0.9 },
  { id: 6, left: 70, top: 8, duration: 5.8, delay: 1.8 },
  { id: 7, left: 80, top: 40, duration: 4.2, delay: 0.3 },
  { id: 8, left: 90, top: 25, duration: 5.5, delay: 1.1 },
  { id: 9, left: 95, top: 60, duration: 4.6, delay: 0.7 },
];

// Menu Item Card Component
function MenuItemCard({ item, index }: { item: MenuItem; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      className="group relative"
    >
      <div className="relative p-6 rounded-2xl bg-stone-900/50 border border-stone-800 hover:border-amber-500/30 backdrop-blur-sm transition-all duration-500 hover:bg-stone-900/80">
        {/* Glow on hover */}
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-amber-500/0 via-orange-500/0 to-amber-500/0 group-hover:from-amber-500/5 group-hover:via-orange-500/5 group-hover:to-amber-500/5 transition-all duration-500" />
        
        {/* Content */}
        <div className="relative z-10">
          {/* Header: Name + Price */}
          <div className="flex items-start justify-between gap-4 mb-3">
            <h3 className="font-bold text-lg text-stone-100 group-hover:text-white transition-colors duration-300">
              {item.name}
            </h3>
            <span className="shrink-0 text-xl font-bold text-amber-400 group-hover:text-amber-300 transition-colors duration-300">
              {item.price}
            </span>
          </div>
          
          {/* Description */}
          <p className="text-stone-400 text-sm leading-relaxed group-hover:text-stone-300 transition-colors duration-300 mb-4">
            {item.description}
          </p>
          
          {/* Dietary Badge */}
          <div className="flex items-center gap-2">
            <span className={`w-3 h-3 rounded-full ${item.dietary === "veg" ? "bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.5)]" : "bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.5)]"}`} />
            <span className="text-xs font-medium text-stone-500 uppercase tracking-wider">
              {item.dietary === "veg" ? "Pure Veg" : "Non-Veg"}
            </span>
          </div>
        </div>
        
        {/* Corner accent */}
        <div className="absolute top-0 right-0 w-20 h-20 overflow-hidden rounded-tr-2xl">
          <div className="absolute top-0 right-0 w-[1px] h-12 bg-gradient-to-b from-amber-500/50 to-transparent" />
          <div className="absolute top-0 right-0 h-[1px] w-12 bg-gradient-to-l from-amber-500/50 to-transparent" />
        </div>
      </div>
    </motion.div>
  );
}

// Category Section Component
function CategorySection({ category, items, index }: { category: Category; items: MenuItem[]; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  
  return (
    <motion.section
      ref={ref}
      initial={{ opacity: 0 }}
      animate={isInView ? { opacity: 1 } : {}}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="relative"
    >
      {/* Category Header */}
      <div className="mb-12 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="inline-flex items-center gap-3 mb-4"
        >
          <span className="text-amber-500/70">{categoryIcons[category]}</span>
          <h2 className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white via-stone-100 to-stone-400">
            {category}
          </h2>
          <span className="text-amber-500/70">{categoryIcons[category]}</span>
        </motion.div>
        
        {/* Decorative line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={isInView ? { scaleX: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="w-24 h-[1px] mx-auto bg-gradient-to-r from-transparent via-amber-500/50 to-transparent"
        />
        
        {/* Item count */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-4 text-stone-500 text-sm"
        >
          {items.length} items
        </motion.p>
      </div>
      
      {/* Items Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6 max-w-5xl mx-auto">
        {items.map((item, idx) => (
          <MenuItemCard key={item.id} item={item} index={idx} />
        ))}
      </div>
    </motion.section>
  );
}

export default function MenuPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<Category | "All">("All");
  
  const { scrollY } = useScroll();
  const headerY = useTransform(scrollY, [0, 400], [0, 100]);
  const headerOpacity = useTransform(scrollY, [0, 300], [1, 0]);
  
  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <main ref={containerRef} className="min-h-screen bg-stone-950 relative overflow-hidden">
      {/* Navigation */}
      <CinematicNavbar />
      
      {/* Floating Particles */}
      {menuParticles.map((p) => (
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
      
      {/* Cinematic Header */}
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
              Crafted with Love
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
              OUR
            </span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-orange-400">
              MENU
            </span>
          </motion.h1>
          
          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={isLoaded ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="text-stone-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed"
          >
            Explore our carefully curated selection of beverages and culinary delights
          </motion.p>
          
          {/* Decorative elements */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={isLoaded ? { scaleX: 1 } : {}}
            transition={{ duration: 1, delay: 1, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center justify-center gap-4 mt-8"
          >
            <span className="w-16 h-[1px] bg-gradient-to-r from-transparent to-amber-500/50" />
            <span className="text-amber-500/60 text-xl">✦</span>
            <span className="w-16 h-[1px] bg-gradient-to-l from-transparent to-amber-500/50" />
          </motion.div>
        </div>
      </motion.div>
      
      {/* Category Filter Buttons */}
      <div className="relative z-10 px-6 mb-12">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-wrap justify-center gap-3">
            <motion.button
              onClick={() => setSelectedCategory("All")}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`relative px-6 py-3 rounded-full font-medium text-sm transition-all duration-300 ${
                selectedCategory === "All"
                  ? "bg-gradient-to-r from-amber-500 to-orange-500 text-stone-900 shadow-[0_0_20px_rgba(245,158,11,0.3)]"
                  : "bg-stone-900/50 border border-stone-800 text-stone-400 hover:border-amber-500/50 hover:text-amber-400"
              }`}
            >
              All Items
            </motion.button>
            {categories.map((category) => (
              <motion.button
                key={category}
                onClick={() => setSelectedCategory(category)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`relative px-6 py-3 rounded-full font-medium text-sm transition-all duration-300 flex items-center gap-2 ${
                  selectedCategory === category
                    ? "bg-gradient-to-r from-amber-500 to-orange-500 text-stone-900 shadow-[0_0_20px_rgba(245,158,11,0.3)]"
                    : "bg-stone-900/50 border border-stone-800 text-stone-400 hover:border-amber-500/50 hover:text-amber-400"
                }`}
              >
                {categoryIcons[category]}
                {category}
              </motion.button>
            ))}
          </div>
        </div>
      </div>
      
      {/* Menu Content */}
      <div className="relative z-10 pb-32 px-6">
        <div className="max-w-6xl mx-auto space-y-24">
          {selectedCategory === "All" ? (
            categories.map((category, index) => {
              const items = menuItems.filter((item) => item.category === category);
              return (
                <CategorySection
                  key={category}
                  category={category}
                  items={items}
                  index={index}
                />
              );
            })
          ) : (
            <CategorySection
              key={selectedCategory}
              category={selectedCategory}
              items={menuItems.filter((item) => item.category === selectedCategory)}
              index={0}
            />
          )}
        </div>
      </div>
      
      {/* Back to Home CTA */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 pt-20 pb-8 px-6 text-center"
      >
        <Link
          href="/"
          className="group relative inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-stone-800 to-stone-900 border border-stone-700 text-stone-300 font-medium rounded-full overflow-hidden transition-all duration-300 hover:border-amber-500/50 hover:text-white hover:shadow-[0_0_30px_rgba(245,158,11,0.1)]"
        >
          {/* Glow on hover */}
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
