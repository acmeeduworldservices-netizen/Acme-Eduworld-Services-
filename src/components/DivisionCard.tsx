import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import * as AllLucideIcons_Custom from 'lucide-react';
import { GraduationCap, ArrowRight } from 'lucide-react';
import { BusinessDivision } from '../types';

interface DivisionCardProps {
  div: BusinessDivision;
  setSelectedDivisionId: (id: string) => void;
  handleNavigateToTab: (tab: string) => void;
}

export const DivisionCard: React.FC<DivisionCardProps> = ({
  div,
  setSelectedDivisionId,
  handleNavigateToTab
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  const IconComponent = (AllLucideIcons_Custom as any)[div.iconName] || GraduationCap;
  const showTooltip = isHovered || isFocused;

  return (
    <div className="relative">
      <AnimatePresence>
        {showTooltip && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95, x: "-50%" }}
            animate={{ opacity: 1, y: 0, scale: 1, x: "-50%" }}
            exit={{ opacity: 0, y: 8, scale: 0.95, x: "-50%" }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            className="absolute bottom-[calc(100%+12px)] left-1/2 w-64 p-3 bg-slate-900 text-slate-100 dark:bg-white dark:text-slate-900 text-xs rounded-xl shadow-xl border border-slate-800 dark:border-slate-200 z-50 text-center pointer-events-none"
            style={{ originX: 0.5, originY: 1 }}
          >
            <p className="font-semibold text-emerald-400 dark:text-emerald-700 mb-1">Executive Summary</p>
            <p className="font-sans leading-relaxed">{div.tagline}</p>
            <div className="absolute top-full left-1/2 -translate-x-1/2 border-[6px] border-transparent border-t-slate-900 dark:border-t-white" />
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        id={`division-card-${div.id}`}
        variants={{
          hidden: { opacity: 0, y: 30 },
          show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100, damping: 15 } }
        }}
        whileHover={{
          y: -10,
          scale: [1.035, 1.055, 1.035],
          boxShadow: [
            "0 20px 25px -5px rgba(16, 185, 129, 0.15), 0 0 15px 3px rgba(52, 211, 153, 0.2)",
            "0 20px 25px -5px rgba(16, 185, 129, 0.25), 0 0 20px 5px rgba(52, 211, 153, 0.35)",
            "0 20px 25px -5px rgba(16, 185, 129, 0.15), 0 0 15px 3px rgba(52, 211, 153, 0.2)"
          ],
          borderColor: "rgba(16, 185, 129, 0.55)",
          transition: {
            y: { type: "spring", stiffness: 350, damping: 18 },
            scale: {
              repeat: Infinity,
              repeatType: "mirror",
              duration: 1.5,
              ease: "easeInOut"
            },
            boxShadow: {
              repeat: Infinity,
              repeatType: "mirror",
              duration: 1.5,
              ease: "easeInOut"
            },
            borderColor: { duration: 0.2 }
          }
        }}
        whileTap={{ scale: 0.98 }}
        tabIndex={0}
        role="button"
        aria-label={`Explore scope of ${div.name}`}
        onClick={() => {
          setSelectedDivisionId(div.id);
          handleNavigateToTab('divisions');
        }}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setSelectedDivisionId(div.id);
            handleNavigateToTab('divisions');
          }
        }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        className="bg-white border border-slate-200 rounded-xl p-5 transition-colors duration-300 cursor-pointer group flex flex-col justify-between focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:border-emerald-500 focus-visible:outline-none h-full"
      >
        <div className="space-y-3">
          <div className="w-9 h-9 bg-emerald-50 text-emerald-850 rounded-lg flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:bg-emerald-100">
            <IconComponent className="w-5 h-5 text-emerald-605" />
          </div>
          <h3 className="font-display font-extrabold text-sm text-slate-900 group-hover:text-emerald-800 truncate transition-colors">
            {div.name}
          </h3>
          <p className="text-[11.5px] leading-relaxed text-slate-500 line-clamp-2">
            {div.description}
          </p>
        </div>

        <div className="flex items-center gap-1.5 text-[10px] uppercase font-bold tracking-wider text-emerald-700 pt-4 mt-4 border-t border-slate-100">
          <span>Explore scope</span>
          <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform duration-300" />
        </div>
      </motion.div>
    </div>
  );
};
