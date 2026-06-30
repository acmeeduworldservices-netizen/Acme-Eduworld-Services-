/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import * as LucideIcons from 'lucide-react';
import { motion } from 'motion/react';
import { BUSINESS_DIVISIONS } from '../data';
import { BusinessDivision } from '../types';

interface DivisionsProps {
  selectedDivisionId: string | null;
  setSelectedDivisionId: (id: string | null) => void;
  onNavigate: (tabId: string) => void;
  setCompiledQueryData: (data: any) => void;
}

export default function Divisions({ selectedDivisionId, setSelectedDivisionId, onNavigate, setCompiledQueryData }: DivisionsProps) {
  const [activeDivId, setActiveDivId] = useState(BUSINESS_DIVISIONS[0].id);
  const [selectedServices, setSelectedServices] = useState<Record<string, string[]>>({});
  const [generatedBrief, setGeneratedBrief] = useState<{ divName: string; services: string[]; dateString: string } | null>(null);

  // If a division was selected from the Hero search, load it!
  useEffect(() => {
    if (selectedDivisionId) {
      setActiveDivId(selectedDivisionId);
      // Reset selected id so it doesn't loop
      setSelectedDivisionId(null);
    }
  }, [selectedDivisionId, setSelectedDivisionId]);

  const activeDivision = BUSINESS_DIVISIONS.find(d => d.id === activeDivId) || BUSINESS_DIVISIONS[0];

  // Icon resolver
  const renderIcon = (iconName: string, className: string = "w-6 h-6") => {
    const IconComponent = (LucideIcons as any)[iconName];
    if (IconComponent) {
      return <IconComponent className={className} />;
    }
    return <LucideIcons.HelpCircle className={className} />;
  };

  // Toggle service selection for the quote/brief builder
  const toggleServiceSelect = (divisionId: string, serviceName: string) => {
    setSelectedServices(prev => {
      const current = prev[divisionId] || [];
      const updated = current.includes(serviceName)
        ? current.filter(s => s !== serviceName)
        : [...current, serviceName];
      return { ...prev, [divisionId]: updated };
    });
  };

  // Compile selected services into a customizable corporate brief
  const handleGenerateBrief = () => {
    const selected = selectedServices[activeDivision.id] || [];
    if (selected.length === 0) {
      alert("Please select at least one of the services below to draft a corporate brief.");
      return;
    }
    const today = new Date().toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
    setGeneratedBrief({
      divName: activeDivision.name,
      services: selected,
      dateString: today
    });
  };

  // Send compiled brief straight to Inquiry Form
  const sendToInquiryPortal = () => {
    if (!generatedBrief) return;
    setCompiledQueryData({
      divisionId: activeDivision.id,
      message: `Selected Services Scope:\n${generatedBrief.services.map(s => `• ${s}`).join('\n')}\nCompiled via Interactive corporate Scope Builder.`
    });
    onNavigate('inquiries');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16">
      
      {/* Structural header and division text */}
      <div className="text-center max-w-3xl mx-auto mb-12">
        <h2 className="font-display font-extrabold text-3xl text-slate-950 tracking-tight">Structured Corporate Divisions</h2>
        <div className="w-20 h-1.5 bg-emerald-600 mx-auto mt-3 rounded-full" />
        <p className="text-slate-600 mt-4 leading-relaxed font-sans text-md">
          ACME EduWorld Services operates through 8 highly specialized divisions. Each business unit is designed to meet strict regulatory metrics, scale regional competence, and empower continuous vocational expertise.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Side Sidebar - 8 Divisions List buttons */}
        <div className="lg:col-span-4 space-y-2">
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 shadow-xs">
            <h3 className="text-[11px] font-mono tracking-widest text-slate-500 uppercase px-3 py-1.5 font-bold mb-2">Division Matrix Directory</h3>
            <div className="space-y-1" role="tablist" aria-label="Business Divisions Matrix Directory">
              {BUSINESS_DIVISIONS.map((div) => {
                const isActive = div.id === activeDivId;
                return (
                  <button
                    key={div.id}
                    role="tab"
                    aria-selected={isActive}
                    aria-controls="division-detail-panel"
                    aria-label={`View division profile: ${div.name}`}
                    onClick={() => {
                      setActiveDivId(div.id);
                      setGeneratedBrief(null);
                    }}
                    className={`w-full text-left px-4 py-3.5 rounded-lg flex items-center justify-between transition-all cursor-pointer border ${
                      isActive
                        ? 'bg-white text-emerald-900 border-emerald-500/30 ring-1 ring-emerald-500/20 font-bold shadow-xs'
                        : 'bg-transparent text-slate-700 hover:text-slate-900 hover:bg-slate-100/60 border-transparent'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className={`p-1.5 rounded-lg transition-colors shrink-0 ${isActive ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200/50 text-slate-500'}`}>
                        {renderIcon(div.iconName, "w-4.5 h-4.5")}
                      </div>
                      <span className="text-[13px] truncate font-sans tracking-wide">{div.name}</span>
                    </div>
                    <LucideIcons.ChevronRight className={`w-4 h-4 shrink-0 transition-transform ${isActive ? 'text-emerald-600 translate-x-0.5' : 'text-slate-400'}`} />
                  </button>
                );
              })}
            </div>
          </div>
          <div className="bg-emerald-950 text-emerald-200 p-5 rounded-xl border border-emerald-900 shadow-lg text-[13px] leading-relaxed relative overflow-hidden">
            <LucideIcons.ShieldAlert className="w-8 h-8 text-emerald-400 absolute right-3 bottom-3 opacity-15" />
            <h4 className="font-bold text-xs uppercase tracking-wider text-emerald-400 font-mono mb-1">Quality Assurance Standards</h4>
            All listed courses, research audits, and academy lesson curricula are certified against regional and international administrative guidelines to guarantee excellent human performance.
          </div>
        </div>

        {/* Right Side Detail Board & Interactive Builder */}
        <div className="lg:col-span-8 flex flex-col space-y-6">
          
          {/* Main detail card for selected division with spring switch transition */}
          <motion.div 
            key={activeDivision.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 110, damping: 16 }}
            id="division-detail-panel"
            role="tabpanel"
            aria-label={`${activeDivision.name} detailed profile`}
            className="bg-white border border-slate-200 shadow-sm rounded-xl p-6 md:p-8 relative"
          >
            
            {/* Animated corner pill */}
            <div className="absolute right-6 top-6 hidden sm:block">
              <span className="bg-slate-100 text-slate-800 font-mono text-[10px] uppercase font-bold tracking-widest px-2.5 py-1 rounded-sm border border-slate-200">
                ACTIVE DEPT
              </span>
            </div>

            {/* Title block with color coding */}
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center shadow-inner shrink-0 leading-none">
                {renderIcon(activeDivision.iconName, "w-8 h-8")}
              </div>
              <div>
                <h3 className="font-display font-extrabold text-2xl text-slate-950 leading-tight">
                  {activeDivision.name}
                </h3>
                <p className="text-slate-500 font-medium text-xs mt-1 italic tracking-wide">
                  "{activeDivision.tagline}"
                </p>
              </div>
            </div>

            {/* Core expanded profile */}
            <div className="mt-6 space-y-4">
              <div>
                <span className="text-[9.5px] font-mono tracking-widest text-emerald-700 uppercase font-bold block mb-1">Functional Mandate</span>
                <p className="text-[13.5px] leading-relaxed text-slate-700 font-sans">
                  {activeDivision.expandedDesc}
                </p>
              </div>

              <div className="bg-slate-50 border border-slate-150 p-4 rounded-lg text-xs leading-relaxed">
                <span className="font-bold text-slate-900">Immediate Target Audience:</span> {activeDivision.targetAudience}
              </div>
            </div>

            {/* Interactive Scope & Checklist Matrix - Choose services */}
            <div className="mt-8">
              <h4 className="text-[10px] font-mono tracking-widest text-emerald-800 uppercase font-bold border-b border-slate-100 pb-2 flex items-center justify-between">
                <span>Select active services to compile customize brief</span>
                <span className="bg-emerald-50 text-emerald-900 border border-emerald-100 px-2 py-0.5 rounded text-[9px]">
                  Selectable
                </span>
              </h4>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-4" role="group" aria-label="Selectable division services">
                {activeDivision.services.map((srv, index) => {
                  const isChecked = (selectedServices[activeDivision.id] || []).includes(srv);
                  return (
                    <button 
                      key={index}
                      onClick={() => toggleServiceSelect(activeDivision.id, srv)}
                      aria-pressed={isChecked}
                      aria-label={`Toggle service selection for ${srv}`}
                      className={`flex items-start gap-3 p-3.5 rounded-lg border text-left transition-all cursor-pointer w-full focus:outline-none ${
                        isChecked 
                          ? 'bg-emerald-50/50 border-emerald-500/25 ring-1 ring-emerald-500/10'
                          : 'bg-white border-slate-150 hover:bg-slate-100/40'
                      }`}
                    >
                      <div 
                        className={`w-4 h-4 rounded-md border flex items-center justify-center shrink-0 mt-0.5 transition-all ${
                          isChecked 
                            ? 'bg-emerald-600 border-emerald-600 text-white' 
                            : 'bg-white border-slate-350'
                        }`}
                        aria-hidden="true"
                      >
                        {isChecked && <LucideIcons.Check className="w-3 h-3 stroke-[3]" />}
                      </div>
                      <span className={`text-[12.5px] leading-tight font-medium ${isChecked ? 'text-emerald-950 font-extrabold' : 'text-slate-600'}`}>
                        {srv}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Action buttons */}
              <div className="mt-6 flex flex-wrap gap-4 items-center justify-between border-t border-slate-100 pt-5">
                <p className="text-xs text-slate-500 font-mono">
                  Selected: <span className="font-bold text-slate-900">{(selectedServices[activeDivision.id] || []).length}</span> item(s) from this unit
                </p>
                <button
                  onClick={handleGenerateBrief}
                  disabled={(selectedServices[activeDivision.id] || []).length === 0}
                  className={`px-5 py-2.5 rounded-lg text-xs font-semibold uppercase tracking-wider flex items-center gap-2 transition-all cursor-pointer ${
                    (selectedServices[activeDivision.id] || []).length > 0
                      ? 'bg-slate-900 hover:bg-slate-800 text-white shadow-xs'
                      : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                  }`}
                >
                  <LucideIcons.FileText className="w-4 h-4" />
                  <span>Generate Customized Scope Brief</span>
                </button>
              </div>
            </div>

          </motion.div>

          {/* Render real-time generated Brief Brochure */}
          {generatedBrief && (
            <div className="bg-linear-to-b from-emerald-50/20 to-teal-50/20 border-2 border-dashed border-emerald-500/30 rounded-xl p-6 shadow-inner relative animate-fade-in">
              <div className="absolute right-4 top-4 bg-emerald-600 text-white font-mono text-[9px] uppercase font-bold tracking-wider px-2 py-0.5 rounded">
                DRAFT PROPOSAL
              </div>

              <div className="border-b border-emerald-500/25 pb-3">
                <h4 className="font-display font-extrabold text-sm text-slate-950 tracking-wider">
                  ACME SERVICE FOCUS SCHEMATIC
                </h4>
                <p className="text-[11px] font-mono text-emerald-800 mt-1">
                  Draft Date: {generatedBrief.dateString} | Focus Unit: {generatedBrief.divName}
                </p>
              </div>

              <div className="my-5">
                <p className="text-xs font-semibold text-slate-800 mb-3">
                  This document serves as an initial functional outline of corporate/student services requested from ACME EduWorld Services:
                </p>
                <ul className="space-y-2 pl-2">
                  {generatedBrief.services.map((item, id) => (
                    <li key={id} className="text-xs text-slate-700 flex items-start gap-2.5">
                      <span className="text-emerald-700 shrink-0 select-none mt-0.5">●</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-emerald-500/10 pt-4 flex flex-col sm:flex-row gap-3 sm:items-center justify-between">
                <p className="text-[11px] text-slate-500 italic max-w-sm">
                  Ready to proceed? Import this draft directly into our proposal portal to review and register interest.
                </p>
                <button
                  onClick={sendToInquiryPortal}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs tracking-wide px-5 py-2.5 rounded-lg flex items-center gap-2 justify-center transition-all shadow-sm cursor-pointer"
                >
                  <span>Sync & Launch Proposal Desk</span>
                  <LucideIcons.ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}

        </div>

      </div>

    </div>
  );
}
