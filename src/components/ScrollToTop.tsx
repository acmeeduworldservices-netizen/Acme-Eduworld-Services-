/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronUp } from 'lucide-react';

interface ScrollToTopProps {
  threshold?: number;
  activeTab: string;
}

export default function ScrollToTop({ threshold = 300, activeTab }: ScrollToTopProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Only show past threshold on the home page
      if (activeTab === 'home' && window.scrollY > threshold) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    // Initial check
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [threshold, activeTab]);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 10 }}
          whileHover={{ scale: 1.1, translateY: -3 }}
          whileTap={{ scale: 0.95 }}
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 sm:bottom-6 sm:right-[220px] z-[51] flex items-center justify-center w-11 h-11 rounded-full bg-slate-900/95 border border-slate-700/80 text-slate-350 hover:text-emerald-400 hover:border-emerald-500/40 shadow-xl hover:shadow-emerald-500/10 backdrop-blur-md cursor-pointer transition-colors duration-200 group"
          title="Scroll to Top"
          aria-label="Scroll to Top"
          id="scroll-to-top-button"
        >
          {/* Subtle glowing pulse halo */}
          <span className="absolute inset-0 rounded-full bg-emerald-500/5 opacity-0 group-hover:opacity-100 group-hover:animate-ping transition-opacity duration-300 pointer-events-none" />
          
          <ChevronUp className="w-5 h-5 transition-transform duration-250 group-hover:-translate-y-0.5" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
