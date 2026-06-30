/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ChevronRight, Home } from 'lucide-react';
import { BUSINESS_DIVISIONS, FLAGSHIP_PROGRAMS } from '../data';

interface BreadcrumbProps {
  activeTab: string;
  setActiveTab: (tabId: string) => void;
  selectedDivisionId: string | null;
  setSelectedDivisionId: (id: string | null) => void;
  selectedProgramId: string | null;
  setSelectedProgramId: (id: string | null) => void;
}

// Map of tab IDs to dynamic, professional page names
const TAB_LABEL_MAP: Record<string, string> = {
  home: 'Academy Home',
  divisions: 'Business Divisions',
  programs: 'Programs & Initiatives',
  cbt: 'CBT Practice Center',
  orgchart: 'Governance & Structure',
  roadmap: 'Strategic Roadmap',
  search: 'Services Directory',
  portal: 'Secure Client Portal',
  inquiries: 'Inquiries & Proposals'
};

export default function Breadcrumb({
  activeTab,
  setActiveTab,
  selectedDivisionId,
  setSelectedDivisionId,
  selectedProgramId,
  setSelectedProgramId
}: BreadcrumbProps) {
  
  // Return the friendly name of the active tab
  const activeTabLabel = TAB_LABEL_MAP[activeTab] || 'Overview';

  // Find active division or program metadata if they are selected
  const activeDivision = selectedDivisionId 
    ? BUSINESS_DIVISIONS.find(d => d.id === selectedDivisionId) 
    : null;

  const activeProgram = selectedProgramId 
    ? FLAGSHIP_PROGRAMS.find(p => p.id === selectedProgramId) 
    : null;

  // Navigation handlers
  const handleHomeClick = () => {
    setSelectedDivisionId(null);
    setSelectedProgramId(null);
    setActiveTab('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleTabClick = () => {
    setSelectedDivisionId(null);
    setSelectedProgramId(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav 
      aria-label="Breadcrumb" 
      className="bg-slate-100 border-b border-slate-200/80 my-0 py-3.5 px-4 sm:px-6 lg:px-8 shadow-inner"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <ol className="flex items-center flex-wrap gap-1.5 md:gap-2 text-[11px] md:text-xs font-mono font-medium text-slate-500">
          
          {/* Base: Home Node */}
          <li className="flex items-center">
            {activeTab === 'home' ? (
              <span className="flex items-center gap-1.5 text-slate-800 font-bold bg-white border border-slate-205 py-1 px-2.5 rounded-lg shadow-xs select-none">
                <Home className="w-3.5 h-3.5 text-slate-500" />
                <span>Home</span>
              </span>
            ) : (
              <button 
                onClick={handleHomeClick}
                className="flex items-center gap-1.5 hover:text-emerald-600 hover:bg-white border border-transparent hover:border-slate-200 py-1 px-2.5 rounded-lg transition-all cursor-pointer select-none"
              >
                <Home className="w-3.5 h-3.5" />
                <span>Home</span>
              </button>
            )}
          </li>

          {/* Level 1: Active Tab Node */}
          {activeTab !== 'home' && (
            <>
              <li className="flex items-center text-slate-350" aria-hidden="true">
                <ChevronRight className="w-3 h-3 shrink-0" />
              </li>
              <li className="flex items-center">
                {(!activeDivision && !activeProgram) ? (
                  <span className="font-bold text-slate-800 bg-white border border-slate-200/80 py-1 px-2.5 rounded-lg shadow-xs select-none">
                    {activeTabLabel}
                  </span>
                ) : (
                  <button 
                    onClick={handleTabClick}
                    className="hover:text-emerald-600 hover:bg-white border border-transparent hover:border-slate-200 py-1 px-2.5 rounded-lg transition-all cursor-pointer font-medium select-none"
                  >
                    {activeTabLabel}
                  </button>
                )}
              </li>
            </>
          )}

          {/* Level 2: Division Detail Node */}
          {activeTab === 'divisions' && activeDivision && (
            <>
              <li className="flex items-center text-slate-350" aria-hidden="true">
                <ChevronRight className="w-3 h-3 shrink-0" />
              </li>
              <li className="flex items-center">
                <span className="font-bold text-emerald-700 bg-emerald-50 border border-emerald-200/80 py-1 px-2.5 rounded-lg shadow-sm select-none truncate max-w-[180px] sm:max-w-[280px]">
                  {activeDivision.name}
                </span>
              </li>
            </>
          )}

          {/* Level 2: Program Detail Node */}
          {activeTab === 'programs' && activeProgram && (
            <>
              <li className="flex items-center text-slate-350" aria-hidden="true">
                <ChevronRight className="w-3 h-3 shrink-0" />
              </li>
              <li className="flex items-center">
                <span className="font-bold text-emerald-700 bg-emerald-50 border border-emerald-200/80 py-1 px-2.5 rounded-lg shadow-sm select-none truncate max-w-[180px] sm:max-w-[280px]">
                  {activeProgram.name}
                </span>
              </li>
            </>
          )}

        </ol>

        {/* Dynamic metadata helper summary */}
        <div className="hidden sm:block text-[10px] sm:text-[11px] font-mono text-slate-400 bg-slate-200/40 border border-slate-200/50 py-0.5 px-2.5 rounded-md">
          {activeTab === 'home' && (
            <span>Welcome to ACME Portal</span>
          )}
          {activeTab !== 'home' && !activeDivision && !activeProgram && (
            <span>Browsing: {activeTabLabel}</span>
          )}
          {activeDivision && (
            <span className="text-emerald-600 font-semibold">{activeDivision.tagline}</span>
          )}
          {activeProgram && (
            <span className="text-emerald-600 font-semibold">Cohort focus: {activeProgram.duration}</span>
          )}
        </div>

      </div>
    </nav>
  );
}
