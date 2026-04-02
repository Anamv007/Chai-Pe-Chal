"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { motion, useInView, AnimatePresence } from "framer-motion";

type Category = "Chai" | "Coffee" | "Fast Food" | "Chinese";

interface MenuItem {
  id: string;
  name: string;
  price: string;
  description: string;
  category: Category;
  dietary?: "veg" | "non-veg";
}

const menuItems: MenuItem[] = [
  { id: "c1", name: "Classic Masala Chai", price: "₹30", description: "Our signature blend of strong tea and aromatic Indian spices.", category: "Chai", dietary: "veg" },
  { id: "c2", name: "Adrak Tulsi Chai", price: "₹40", description: "Soothing ginger and holy basil infused tea.", category: "Chai", dietary: "veg" },
  { id: "c3", name: "Elaichi Premium", price: "₹45", description: "Rich cardamom flavored milk tea.", category: "Chai", dietary: "veg" },
  { id: "c4", name: "Kesar Kulhad Chai", price: "₹60", description: "Saffron infused tea in traditional earthen pot.", category: "Chai", dietary: "veg" },
  { id: "cf1", name: "Filter Kaapi", price: "₹50", description: "Authentic South Indian degree coffee.", category: "Coffee", dietary: "veg" },
  { id: "cf2", name: "Cappuccino", price: "₹99", description: "Rich espresso with frothed steamed milk.", category: "Coffee", dietary: "veg" },
  { id: "cf3", name: "Cold Coffee Classic", price: "₹120", description: "Thick, sweet, and creamy chilled coffee.", category: "Coffee", dietary: "veg" },
  { id: "cf4", name: "Hazelnut Frappe", price: "₹149", description: "Iced blended coffee with hazelnut syrup.", category: "Coffee", dietary: "veg" },
  { id: "ff1", name: "Bombay Vada Pav", price: "₹35", description: "Spicy potato dumpling in a soft bun.", category: "Fast Food", dietary: "veg" },
  { id: "ff2", name: "Peri Peri Fries", price: "₹90", description: "Crispy fries tossed in spicy peri peri.", category: "Fast Food", dietary: "veg" },
  { id: "ff3", name: "Cheese Grilled Sandwich", price: "₹110", description: "Loaded veggie and cheese sandwich.", category: "Fast Food", dietary: "veg" },
  { id: "ff4", name: "Aloo Tikki Burger", price: "₹85", description: "Crunchy potato patty burger.", category: "Fast Food", dietary: "veg" },
  { id: "ch1", name: "Veg Hakka Noodles", price: "₹130", description: "Wok-tossed noodles with vegetables.", category: "Chinese", dietary: "veg" },
  { id: "ch2", name: "Chilli Paneer Dry", price: "₹160", description: "Spicy paneer in tangy sauce.", category: "Chinese", dietary: "veg" },
  { id: "ch3", name: "Veg Manchurian", price: "₹140", description: "Fried veggie balls in spicy sauce.", category: "Chinese", dietary: "veg" },
  { id: "ch4", name: "Honey Chilli Potato", price: "₹140", description: "Crispy potato in honey chilli sauce.", category: "Chinese", dietary: "veg" },
];

const categories: Category[] = ["Chai", "Coffee", "Fast Food", "Chinese"];

export default function MenuSection() {
  const [activeCategory, setActiveCategory] = useState<Category>("Chai");
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const filteredItems = menuItems.filter((item) => item.category === activeCategory);

  return (
    <section ref={ref} id="menu" className="py-24 sm:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-block text-sm font-semibold tracking-widest text-amber-600 uppercase mb-4">
            Handcrafted Delights
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-stone-900 mb-4">
            Our Menu
          </h2>
        </motion.div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category, index) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === category
                  ? "bg-stone-900 text-white shadow-lg"
                  : "bg-stone-100 text-stone-600 hover:bg-stone-200"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="contents"
            >
              {filteredItems.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ y: -4, transition: { duration: 0.2 } }}
                  className="group bg-white rounded-2xl p-6 shadow-lg shadow-stone-200/50 border border-stone-100 hover:shadow-xl transition-all duration-300"
                >
                  <div className="flex justify-between items-start gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="font-semibold text-stone-900 group-hover:text-amber-700 transition-colors">
                          {item.name}
                        </h3>
                        <span className={`w-4 h-4 rounded-full ${
                          item.dietary === "veg" ? "bg-green-500" : "bg-red-500"
                        }`} />
                      </div>
                      <p className="text-stone-500 text-sm leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="text-lg font-bold text-stone-900">{item.price}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5 }}
          className="mt-16 text-center"
        >
          <Link
            href="/menu"
            className="group inline-flex items-center gap-2 px-8 py-4 bg-stone-900 text-white font-semibold rounded-full hover:bg-stone-800 transition-all duration-300"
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
