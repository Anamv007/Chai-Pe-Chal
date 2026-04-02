"use client";

import { useEffect, useState } from "react";

export default function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);

  // Monitor scroll position
  useEffect(() => {
    const toggleVisibility = () => {
      // Show button if we scroll past 400px
      if (window.scrollY > 400) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);
    // Clean up cleanly
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <button
      onClick={handleScrollToTop}
      aria-label="Scroll to top"
      className={`fixed bottom-6 right-6 sm:bottom-8 sm:right-8 z-[99] p-3.5 sm:p-4 rounded-full bg-gradient-to-tr from-[#BF360C] to-[#FF8A65] text-white shadow-[0_8px_25px_rgba(191,54,12,0.3)] hover:shadow-[0_12px_30px_rgba(191,54,12,0.45)] transition-all duration-500 hover:-translate-y-2 group ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10 pointer-events-none"
      }`}
    >
      {/* Decorative inner glow ring */}
      <div className="absolute inset-0 rounded-full border border-white/20 scale-[0.8] opacity-0 group-hover:scale-[1] group-hover:opacity-100 transition-all duration-500"></div>
      
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={3}
        stroke="currentColor"
        className="w-5 h-5 sm:w-6 sm:h-6 relative z-10"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M8.25 10.5l3.75-3.75m0 0l3.75 3.75m-3.75-3.75v10.5"
        />
      </svg>
    </button>
  );
}
