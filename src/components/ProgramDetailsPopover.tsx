/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import * as LucideIcons from 'lucide-react';
import { FLAGSHIP_PROGRAMS } from '../data';
import { FlagshipProgram } from '../types';

interface ProgramDetailsPopoverProps {
  programId: string | null;
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (tabId: string) => void;
  setCompiledQueryData: (data: any) => void;
  onDownloadBrochure: (programId: string) => void;
}

export default function ProgramDetailsPopover({
  programId,
  isOpen,
  onClose,
  onNavigate,
  setCompiledQueryData,
  onDownloadBrochure
}: ProgramDetailsPopoverProps) {
  const selectedProgram = FLAGSHIP_PROGRAMS.find((p) => p.id === programId) || null;

  if (!selectedProgram) return null;

  // Resolve icons dynamically
  const renderIcon = (iconName: string, className: string = "w-6 h-6") => {
    const IconComponent = (LucideIcons as any)[iconName];
    if (IconComponent) {
      return <IconComponent className={className} />;
    }
    return <LucideIcons.Sparkles className={className} />;
  };

  const handleApplyInquiry = () => {
    const data = {
      programId: selectedProgram.id,
      message: `Direct Inquiry: Initial Consultation requested regarding: "${selectedProgram.name}".\n\nI would appreciate deeper insight into cohort availability, training delivery formats, and customizable components for our group/institution.`
    };
    setCompiledQueryData(data);
    onClose();
    onNavigate('inquiries');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop Blur overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/80 backdrop-blur-md cursor-pointer"
            id="details-popover-overlay"
          />

          {/* Modal content element */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", stiffness: 350, damping: 25 }}
            className="relative w-full max-w-3xl bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh] md:max-h-[85vh] font-sans text-slate-300"
            id="details-popover-panel"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Close Button (Desktop style) */}
            <button
              onClick={onClose}
              className="absolute top-5 right-5 text-slate-400 hover:text-white bg-slate-800/40 hover:bg-slate-800 p-2 rounded-full transition-colors z-10 border border-slate-750 cursor-pointer"
              aria-label="Close Details"
              id="details-popover-close-top"
            >
              <LucideIcons.X className="w-4 h-4" />
            </button>

            {/* Banner/Header Segment */}
            <div className="p-6 sm:p-8 bg-gradient-to-br from-emerald-600/10 via-slate-950 to-slate-950 border-b border-slate-800 relative overflow-hidden shrink-0">
              <div className="absolute right-0 bottom-0 text-emerald-500/5 w-64 h-64 pointer-events-none translate-x-12 translate-y-12">
                {renderIcon(selectedProgram.iconName, "w-full h-full")}
              </div>

              <div className="flex items-center gap-2.5 mb-2">
                <div className="p-2 bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 rounded-xl">
                  {renderIcon(selectedProgram.iconName, "w-5 h-5")}
                </div>
                <span className="text-[10px] font-mono font-bold tracking-widest text-emerald-400 uppercase">
                  Flagship Initiative Briefing
                </span>
              </div>

              <h2 className="font-display font-black text-xl sm:text-2xl text-white tracking-tight pr-8">
                {selectedProgram.name}
              </h2>
              <p className="text-xs text-slate-400 mt-1 font-medium italic">
                {selectedProgram.tagline}
              </p>
            </div>

            {/* Scrollable Information Body */}
            <div className="p-6 sm:p-8 overflow-y-auto space-y-6 flex-1 custom-scrollbar">
              
              {/* Quick Metadata highlights */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-3.5 bg-slate-850/60 rounded-xl border border-slate-800">
                  <span className="text-[9px] font-mono tracking-wider font-bold text-slate-500 uppercase block mb-1">
                    Scheduled Duration
                  </span>
                  <div className="flex items-center gap-2 text-slate-200">
                    <LucideIcons.Clock className="w-4 h-4 text-emerald-450 shrink-0" />
                    <span className="text-xs font-bold">{selectedProgram.duration}</span>
                  </div>
                </div>

                <div className="p-3.5 bg-slate-850/60 rounded-xl border border-slate-800">
                  <span className="text-[9px] font-mono tracking-wider font-bold text-slate-500 uppercase block mb-1">
                    Target Candidates
                  </span>
                  <div className="flex items-center gap-2 text-slate-200">
                    <LucideIcons.Users className="w-4 h-4 text-amber-500 shrink-0" />
                    <span className="text-xs font-bold truncate">{selectedProgram.targetAudience}</span>
                  </div>
                </div>

                <div className="p-3.5 bg-slate-850/60 rounded-xl border border-slate-800">
                  <span className="text-[9px] font-mono tracking-wider font-bold text-slate-500 uppercase block mb-1">
                    Verified High Outcomes
                  </span>
                  <div className="flex items-center gap-2 text-emerald-400">
                    <LucideIcons.Sparkles className="w-4 h-4 shrink-0" />
                    <span className="text-xs font-black">{selectedProgram.impactMetric.value}</span>
                    <span className="text-[10px] text-slate-400 truncate">{selectedProgram.impactMetric.label}</span>
                  </div>
                </div>
              </div>

              {/* Core Description block */}
              <div className="space-y-2">
                <h4 className="text-[11px] font-mono tracking-wider font-bold text-slate-400 uppercase">
                  Overview Summary
                </h4>
                <p className="text-xs sm:text-[13px] leading-relaxed text-slate-350 bg-slate-950/30 p-4 rounded-xl border border-slate-850/80">
                  {selectedProgram.description}
                </p>
              </div>

              {/* Dynamic Sublists Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                {/* Curriculum Major Pillars */}
                <div className="space-y-3">
                  <h4 className="text-[11px] font-mono tracking-wider font-bold text-emerald-400 uppercase flex items-center gap-1.5 border-b border-slate-800 pb-2">
                    <LucideIcons.BookOpen className="w-3.5 h-3.5" />
                    <span>Syllabus Major Pillars</span>
                  </h4>
                  <ul className="space-y-2.5">
                    {selectedProgram.curriculumMajorPillars.map((pillar, index) => (
                      <li key={index} className="flex items-start gap-2.5 text-xs text-slate-300">
                        <span className="mt-0.5 p-0.5 bg-emerald-500/10 text-emerald-400 rounded-md shrink-0 border border-emerald-500/15">
                          <LucideIcons.Check className="w-3 h-3" />
                        </span>
                        <span>{pillar}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Key Benefits */}
                <div className="space-y-3">
                  <h4 className="text-[11px] font-mono tracking-wider font-bold text-amber-400 uppercase flex items-center gap-1.5 border-b border-slate-800 pb-2">
                    <LucideIcons.Award className="w-3.5 h-3.5" />
                    <span>Key Candidate Benefits</span>
                  </h4>
                  <ul className="space-y-2.5">
                    {selectedProgram.keyBenefits.map((benefit, index) => (
                      <li key={index} className="flex items-start gap-2.5 text-xs text-slate-300">
                        <span className="mt-0.5 p-0.5 bg-amber-500/10 text-amber-400 rounded-md shrink-0 border border-amber-500/15">
                          <LucideIcons.Star className="w-3 h-3 fill-amber-400/20" />
                        </span>
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

            </div>

            {/* Quick Consultation & Specs CTA bar */}
            <div className="p-5 sm:p-6 bg-slate-950/80 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 shrink-0">
              <span className="text-[10px] text-slate-500 font-mono tracking-wide hidden sm:block">
                * CPD accredited programs under ACME EduWorld advisory criteria.
              </span>

              <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
                <button
                  onClick={() => onDownloadBrochure(selectedProgram.id)}
                  className="px-4 py-2.5 bg-slate-800 hover:bg-slate-750 text-slate-300 font-extrabold text-xs uppercase tracking-widest rounded-xl transition-colors border border-slate-700 flex items-center justify-center gap-2 cursor-pointer"
                  id="details-popover-brochure"
                >
                  <LucideIcons.Download className="w-3.5 h-3.5 text-amber-450" />
                  <span>Download Specs</span>
                </button>

                <button
                  onClick={handleApplyInquiry}
                  className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 hover:shadow-lg hover:shadow-emerald-950 text-white font-extrabold text-xs uppercase tracking-widest rounded-xl transition-all border border-emerald-500/20 flex items-center justify-center gap-2 cursor-pointer"
                  id="details-popover-inquire"
                >
                  <LucideIcons.MessageSquareQuote className="w-3.5 h-3.5" />
                  <span>Enquire Online</span>
                </button>
              </div>
            </div>

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
