/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import * as LucideIcons from 'lucide-react';
import { EXECUTIVE_ORGANIZATION } from '../data';
import { ExecutiveLeader } from '../types';

interface OrgChartProps {
  onNavigate: (tabId: string) => void;
  setCompiledQueryData: (data: any) => void;
}

export default function OrgChart({ onNavigate, setCompiledQueryData }: OrgChartProps) {
  const [activeLeaderId, setActiveLeaderId] = useState<string>(EXECUTIVE_ORGANIZATION[0].id);

  const activeLeader = EXECUTIVE_ORGANIZATION.find(l => l.id === activeLeaderId) || EXECUTIVE_ORGANIZATION[0];

  // Map icons to departments
  const getDeptIconName = (leaderId: string): string => {
    switch (leaderId) {
      case 'ceo': return 'Network';
      case 'academic-director': return 'GraduationCap';
      case 'training-director': return 'Award';
      case 'research-director': return 'LineChart';
      case 'operations-director': return 'Settings';
      case 'finance-director': return 'Coins';
      case 'partnerships-director': return 'Handshake';
      default: return 'User';
    }
  };

  const renderIcon = (iconName: string, className: string = "w-6 h-6") => {
    const IconComponent = (LucideIcons as any)[iconName];
    if (IconComponent) {
      return <IconComponent className={className} />;
    }
    return <LucideIcons.User className={className} />;
  };

  // Pre-route an inquiry directly to this director's desk
  const handleDirectDeskRequest = () => {
    const data = {
      message: `Direct Liaison Request targeted for the attention of the Director's Office:\n- Attn Officer: ${activeLeader.name}\n- Chair: ${activeLeader.title}\n- Directorate Area: ${activeLeader.department}\n\nPlease specify inquiry particulars below:`,
      divisionId: activeLeaderId === 'academic-director' ? 'academic-academy' 
                : activeLeaderId === 'training-director' ? 'professional-institute'
                : activeLeaderId === 'research-director' ? 'research-dev'
                : activeLeaderId === 'operations-director' ? 'digital-skills'
                : activeLeaderId === 'partnerships-director' ? 'international-education'
                : 'academic-academy'
    };
    setCompiledQueryData(data);
    onNavigate('inquiries');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16">
      
      {/* Editorial Header */}
      <div className="text-center max-w-3xl mx-auto mb-12">
        <h2 className="font-display font-extrabold text-3xl text-slate-950 tracking-tight">Executive Directorate</h2>
        <div className="w-20 h-1.5 bg-emerald-600 mx-auto mt-3 rounded-full" />
        <p className="text-slate-600 mt-4 leading-relaxed font-sans text-md">
          Explore the administrative structure driving policy, research methodology, academic governance, and institutional licensing across the sub-continent.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* Left Side: Dynamic Org Tree Visualizer */}
        <div className="lg:col-span-8 bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col justify-between shadow-xs">
          
          <div className="space-y-8">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <span className="text-[10px] font-mono tracking-widest text-slate-500 uppercase font-bold">Interactive Corporate Hierarchy</span>
              <span className="text-xs text-emerald-800 font-semibold bg-emerald-50 px-2.5 py-0.5 rounded border border-emerald-100">Click individual node to explore mandate</span>
            </div>

            {/* Tree nodes hierarchy */}
            <div className="space-y-6 max-w-2xl mx-auto py-4">
              
              {/* Level 1: CEO Root node */}
              <div className="flex justify-center">
                <button
                  onClick={() => setActiveLeaderId('ceo')}
                  className={`px-6 py-4 rounded-xl border transition-all text-center relative cursor-pointer min-w-[240px] ${
                    activeLeaderId === 'ceo'
                      ? 'bg-emerald-900 text-white border-emerald-950 shadow-md ring-4 ring-emerald-950/10'
                      : 'bg-white text-slate-800 border-slate-200 hover:border-slate-350 shadow-2xs'
                  }`}
                >
                  <span className="text-[9px] uppercase font-bold tracking-widest block opacity-75 font-mono">Governing Board Chair</span>
                  <span className="font-display font-extrabold text-sm block mt-1">
                    {EXECUTIVE_ORGANIZATION.find(l => l.id === 'ceo')?.name || 'Mr Aromire Temitope. A.'}
                  </span>
                  <span className="text-[10.5px] font-semibold text-emerald-400 block mt-0.5 font-mono">
                    {EXECUTIVE_ORGANIZATION.find(l => l.id === 'ceo')?.title || 'Executive Director / CEO'}
                  </span>
                </button>
              </div>

              {/* Connector lines visual mock */}
              <div className="flex justify-center h-4">
                <div className="w-0.5 h-full bg-slate-200 relative">
                  <div className="absolute top-full -translate-x-1/2 left-1/2 w-48 sm:w-80 h-0.5 bg-slate-200" />
                </div>
              </div>

              {/* Level 2: Division Directors branch */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4 justify-items-center">
                
                {/* Academic & Training Node */}
                <button
                  onClick={() => setActiveLeaderId('academic-director')}
                  className={`px-4 py-3.5 rounded-xl border transition-all text-center w-full max-w-[200px] cursor-pointer ${
                    activeLeaderId === 'academic-director'
                      ? 'bg-emerald-800 text-white border-emerald-900 shadow-md ring-4 ring-emerald-900/10'
                      : 'bg-white text-slate-800 border-slate-200 hover:border-slate-350 shadow-2xs'
                  }`}
                >
                  <span className="text-[8px] uppercase tracking-widest font-mono font-bold opacity-75 block">Academy Systems</span>
                  <span className="font-display font-bold text-xs block mt-1 truncate">Dr. Evelyn Amadi</span>
                  <span className="text-[10px] font-semibold text-emerald-400 mt-0.5 block font-mono">Academic Director</span>
                </button>

                {/* Training & Development Node */}
                <button
                  onClick={() => setActiveLeaderId('training-director')}
                  className={`px-4 py-3.5 rounded-xl border transition-all text-center w-full max-w-[200px] cursor-pointer ${
                    activeLeaderId === 'training-director'
                      ? 'bg-emerald-800 text-white border-emerald-900 shadow-md ring-4 ring-emerald-900/10'
                      : 'bg-white text-slate-800 border-slate-200 hover:border-slate-350 shadow-2xs'
                  }`}
                >
                  <span className="text-[8px] uppercase tracking-widest font-mono font-bold opacity-75 block">Executive Capacity</span>
                  <span className="font-display font-bold text-xs block mt-1 truncate">Prof. Ibrahim Danjuma</span>
                  <span className="text-[10px] font-semibold text-emerald-400 mt-0.5 block font-mono">Dir. Training & Dev</span>
                </button>

                {/* Research & Consultancy Node */}
                <button
                  onClick={() => setActiveLeaderId('research-director')}
                  className={`px-4 py-3.5 rounded-xl border transition-all text-center w-full max-w-[200px] col-span-2 md:col-span-1 cursor-pointer ${
                    activeLeaderId === 'research-director'
                      ? 'bg-emerald-800 text-white border-emerald-900 shadow-md ring-4 ring-emerald-900/10'
                      : 'bg-white text-slate-800 border-slate-200 hover:border-slate-350 shadow-2xs'
                  }`}
                >
                  <span className="text-[8px] uppercase tracking-widest font-mono font-bold opacity-75 block">Empirical & Advisory</span>
                  <span className="font-display font-bold text-xs block mt-1 truncate">Dr. Chioma Nwachukwu</span>
                  <span className="text-[10px] font-semibold text-emerald-400 mt-0.5 block font-mono">Dir. Research & Consult</span>
                </button>

              </div>

              {/* Sub-branch Connector line */}
              <div className="flex justify-center h-4">
                <div className="w-0.5 h-full bg-slate-200 relative">
                  <div className="absolute top-full -translate-x-1/2 left-1/2 w-48 sm:w-80 h-0.5 bg-slate-200" />
                </div>
              </div>

              {/* Level 3: Auxiliary Support Directorships */}
              <div className="grid grid-cols-3 gap-2 sm:gap-4 justify-items-center">
                
                {/* Operations */}
                <button
                  onClick={() => setActiveLeaderId('operations-director')}
                  className={`px-3 py-3 rounded-xl border transition-all text-center w-full max-w-[170px] cursor-pointer ${
                    activeLeaderId === 'operations-director'
                      ? 'bg-emerald-700 text-white border-emerald-800 shadow-sm ring-4 ring-emerald-800/10'
                      : 'bg-white text-slate-850 border-slate-200 hover:border-slate-350 shadow-2xs'
                  }`}
                >
                  <span className="text-[8px] uppercase tracking-widest font-mono font-bold opacity-75 block">Logistics</span>
                  <span className="font-display font-bold text-[11px] block mt-1 truncate">Mr. Seyi Faloseyi</span>
                  <span className="text-[9.5px] font-semibold text-emerald-400 mt-0.5 block font-mono truncate">Dir. Operations</span>
                </button>

                {/* Finance */}
                <button
                  onClick={() => setActiveLeaderId('finance-director')}
                  className={`px-3 py-3 rounded-xl border transition-all text-center w-full max-w-[170px] cursor-pointer ${
                    activeLeaderId === 'finance-director'
                      ? 'bg-emerald-700 text-white border-emerald-800 shadow-sm ring-4 ring-emerald-800/10'
                      : 'bg-white text-slate-850 border-slate-200 hover:border-slate-350 shadow-2xs'
                  }`}
                >
                  <span className="text-[8px] uppercase tracking-widest font-mono font-bold opacity-75 block">Fiduciary Audit</span>
                  <span className="font-display font-bold text-[11px] block mt-1 truncate">Mrs. Fatima Umar</span>
                  <span className="text-[9.5px] font-semibold text-emerald-400 mt-0.5 block font-mono truncate">Dir. Finance</span>
                </button>

                {/* Partnerships */}
                <button
                  onClick={() => setActiveLeaderId('partnerships-director')}
                  className={`px-3 py-3 rounded-xl border transition-all text-center w-full max-w-[170px] cursor-pointer ${
                    activeLeaderId === 'partnerships-director'
                      ? 'bg-emerald-700 text-white border-emerald-800 shadow-sm ring-4 ring-emerald-800/10'
                      : 'bg-white text-slate-850 border-slate-200 hover:border-slate-350 shadow-2xs'
                  }`}
                >
                  <span className="text-[8px] uppercase tracking-widest font-mono font-bold opacity-75 block">Global Paths</span>
                  <span className="font-display font-bold text-[11px] block mt-1 truncate">Mr. Chinedu Okafor</span>
                  <span className="text-[9.5px] font-semibold text-emerald-400 mt-0.5 block font-mono truncate">Dir. Partnerships</span>
                </button>

              </div>

            </div>

          </div>

          <div className="mt-8 border-t border-slate-250 pt-4 flex flex-col sm:flex-row gap-4 items-center justify-between text-xs text-slate-550">
            <span className="flex items-center gap-1.5 font-bold font-mono text-[10.5px]">
              <LucideIcons.ShieldAlert className="w-4 h-4 text-emerald-600" />
              <span>ACME EDUCATION ADVISORY ACCREDITATION VETTED</span>
            </span>
            <span>Direct Reporting lines aligned to statutory laws for business development.</span>
          </div>

        </div>

        {/* Right Side: Clicked Director Detail Board Panel */}
        <div className="lg:col-span-4 select-none">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex flex-col justify-between h-full">
            
            <div className="space-y-6">
              
              <div className="border-b border-slate-100 pb-4">
                <div className="inline-flex items-center gap-1.5 bg-slate-100 text-slate-800 text-[10px] uppercase font-bold tracking-widest font-mono px-3 py-1 rounded-sm border border-slate-200 mb-4">
                  {renderIcon(getDeptIconName(activeLeader.id), "w-3.5 h-3.5 text-emerald-700")}
                  <span>{activeLeader.id === 'ceo' ? 'EXECUTIVE BOARD chair' : 'Departmental seat'}</span>
                </div>

                {activeLeader.avatar ? (
                  <div className="mb-4">
                    <img 
                      src={activeLeader.avatar} 
                      alt={activeLeader.name}
                      referrerPolicy="no-referrer"
                      className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl object-cover border-2 border-emerald-600 shadow-md transform hover:scale-102 transition-transform duration-300"
                    />
                  </div>
                ) : (
                  <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center text-slate-400 border border-slate-200 text-sm font-bold font-mono mb-4 shadow-sm">
                    {activeLeader.name.split(' ').map(n => n[0]).filter(Boolean).slice(0, 2).join('')}
                  </div>
                )}

                <h3 className="font-display font-extrabold text-xl text-slate-950 leading-tight">{activeLeader.name}</h3>
                {activeLeader.credentials && (
                  <p className="text-slate-600 text-[11px] font-sans font-medium mt-2 leading-relaxed bg-slate-50 border border-slate-100 p-2.5 rounded-lg shadow-2xs">
                    <span className="font-bold text-[9.5px] text-slate-400 block tracking-wider uppercase font-mono mb-0.5">Qualifications</span>
                    {activeLeader.credentials}
                  </p>
                )}
                <p className="text-emerald-700 font-bold text-xs mt-3 tracking-wide font-mono uppercase">{activeLeader.title}</p>
                <p className="text-slate-500 text-[11.5px] mt-0.5 font-sans font-semibold italic">{activeLeader.department}</p>
              </div>

              {/* Mandate description paragraph */}
              <div className="space-y-2">
                <span className="text-[9.5px] font-mono tracking-widest text-[#5e6677] uppercase font-black block">DIRECTORATE MANDATE</span>
                <p className="text-xs text-slate-700 leading-relaxed font-sans font-medium italic">
                  "{activeLeader.mandate}"
                </p>
              </div>

              {/* Responsibilities list of 4 elements */}
              <div className="space-y-3 pt-2">
                <span className="text-[9.5px] font-mono tracking-widest text-[#5e6677] uppercase font-black block">Operational Responsibilities</span>
                <div className="space-y-2.5">
                  {activeLeader.responsibilities.map((resp, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-slate-600">
                      <LucideIcons.ChevronRight className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{resp}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Simulated Consultation Request to Director */}
            <div className="border-t border-slate-100 mt-8 pt-5 text-center">
              <button
                onClick={handleDirectDeskRequest}
                className="w-full bg-slate-900 hover:bg-slate-850 text-white font-bold text-xs uppercase tracking-wider py-3 rounded-lg flex items-center justify-center gap-2 transition-all cursor-pointer shadow-sm"
              >
                <LucideIcons.Mail className="w-4 h-4 text-emerald-400" />
                <span>Contact Officer Desk</span>
              </button>
            </div>

          </div>
        </div>

      </div>

    </div>
  );
}
