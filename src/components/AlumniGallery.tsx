/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Award, 
  Search, 
  MapPin, 
  Briefcase, 
  TrendingUp, 
  Sparkles, 
  CheckCircle2, 
  ExternalLink, 
  FileText, 
  ShieldCheck, 
  BookOpen, 
  ArrowUpRight, 
  Clock, 
  Users, 
  SearchCode,
  Check,
  ChevronRight,
  Filter,
  ArrowRight
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend
} from 'recharts';

import { CaseStudy, PRESET_CASE_STUDIES } from './alumniData';
import AlumniGlobalDestinationMap from './AlumniGlobalDestinationMap';

// Recharts trajectory of program graduation excellence (yearly score improvements)
const PROGRESSION_DATA = [
  { year: '2022', UTME_Avg: 235, GMAT_Avg: 610, Pass_Rate: 74 },
  { year: '2023', UTME_Avg: 260, GMAT_Avg: 650, Pass_Rate: 82 },
  { year: '2024', UTME_Avg: 282, GMAT_Avg: 690, Pass_Rate: 89 },
  { year: '2025', UTME_Avg: 304, GMAT_Avg: 720, Pass_Rate: 95 },
];

export default function AlumniGallery() {
  const [selectedCase, setSelectedCase] = useState<CaseStudy | null>(PRESET_CASE_STUDIES[0]);
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  
  // Interactive Verification states
  const [verificationInput, setVerificationInput] = useState<string>('');
  const [isVerifying, setIsVerifying] = useState<boolean>(false);
  const [verificationResult, setVerificationResult] = useState<any | null>(null);
  const [verificationError, setVerificationError] = useState<string>('');

  // Handle live query checking with the backend route
  const handleVerifyCredential = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!verificationInput.trim()) return;

    try {
      setIsVerifying(true);
      setVerificationError('');
      setVerificationResult(null);

      const res = await fetch('/api/verify-credential', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code: verificationInput.trim() })
      });

      if (!res.ok) {
        throw new Error('Credential not matched in the ACME digital directory registry.');
      }

      const data = await res.json();
      setVerificationResult(data);
    } catch (err: any) {
      setVerificationError(err.message || 'Verification system lookup failed.');
    } finally {
      setIsVerifying(false);
    }
  };

  const filteredCaseStudies = useMemo(() => {
    return PRESET_CASE_STUDIES.filter(study => {
      const matchesFilter = activeFilter === 'all' || study.examType === activeFilter;
      const matchesSearch = study.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            study.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            study.program.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            study.verificationCode.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesFilter && matchesSearch;
    });
  }, [activeFilter, searchQuery]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      
      {/* HEADER HERO PANEL */}
      <div className="bg-slate-900 rounded-3xl p-8 sm:p-12 relative overflow-hidden border border-slate-800 shadow-xl text-center sm:text-left">
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl -z-10" />
        <div className="absolute -bottom-10 -left-10 w-72 h-72 bg-emerald-500/5 rounded-full blur-2xl -z-10" />
        <div className="absolute top-6 right-8 opacity-10 pointer-events-none select-none">
          <ShieldCheck className="w-56 h-56 text-white animate-pulse" />
        </div>

        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-500/10 text-emerald-400 text-xs font-bold uppercase tracking-wider rounded-lg border border-emerald-500/15 font-mono">
            <Award className="w-3.5 h-3.5 animate-[spin_4s_linear_infinite]" />
            <span>ACME Verified Alumni &amp; Case Studies</span>
          </div>
          <h1 className="font-display font-black text-3xl sm:text-5xl text-white tracking-tight leading-[1.1]">
            Celebrating Real Success.<br className="hidden sm:inline"/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-brand-500 to-emerald-300">
              Verified Academic Chronicles.
            </span>
          </h1>
          <p className="text-slate-355 text-sm sm:text-base font-medium leading-relaxed text-slate-300">
            Inspect vetted success milestones, scan real learning strategy blueprints from preceding student cohorts, or verify individual graduation credentials via our digital blockchain audit interface.
          </p>
        </div>
      </div>

      {/* Alumni Global Destination Map Segment */}
      <AlumniGlobalDestinationMap />

      {/* THREE SECTOR BENTO SECTION: VERIFICATION ENGINE, PERFORMANCE STATISTICAL INCREMENTS */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* BLOCK 1: DIGITAL CREDENTIAL VERIFICATION PANEL (5 COLS WIDTH) */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
          <div>
            <div className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-emerald-50 text-emerald-800 text-[10px] font-bold uppercase tracking-wider rounded-md border border-emerald-100 font-mono">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
              <span>Cryptographic Registry</span>
            </div>
            <h2 className="font-display font-black text-slate-900 text-lg sm:text-xl uppercase mt-1">Verified Audit Portal</h2>
            <p className="text-xs text-slate-500 font-medium">Verify credentials by inputting any registered alumni validation reference ID.</p>
          </div>

          <form onSubmit={handleVerifyCredential} className="space-y-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={verificationInput}
                onChange={(e) => setVerificationInput(e.target.value)}
                placeholder="e.g. ACME-2025-UTME-104"
                className="w-full bg-white border border-slate-200 pl-9 pr-3 py-2.5 text-xs font-mono font-bold rounded-xl placeholder:text-slate-400 text-slate-800 transition-colors focus:outline-none focus:border-emerald-500 uppercase"
                required
              />
            </div>

            <button
              type="submit"
              disabled={isVerifying}
              className="w-full py-3 bg-slate-900 hover:bg-emerald-600 font-mono font-black text-xs tracking-wider uppercase rounded-xl text-white transition-colors cursor-pointer select-none flex items-center justify-center gap-1.5"
            >
              {isVerifying ? (
                <>
                  <span className="w-3.5 h-3.5 rounded-full border-2 border-white/20 border-t-white animate-spin shrink-0" />
                  <span>COMMUNICATING WITH LEDGER...</span>
                </>
              ) : (
                <>
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>AUDIT ALUMNI CREDENTIAL</span>
                </>
              )}
            </button>
          </form>

          {/* Quick shortcuts to verify */}
          <div className="bg-slate-50/50 p-3.5 border border-slate-150 rounded-2xl space-y-2">
            <span className="text-[9.5px] font-mono font-bold uppercase text-slate-500 block">Available Registry Codes:</span>
            <div className="flex flex-wrap gap-1.5">
              {['ACME-2025-UTME-104', 'ACME-2025-ACCA-072', 'ACME-2026-GMAT-041'].map((code) => (
                <button
                  key={code}
                  onClick={() => {
                    setVerificationInput(code);
                    // trigger click
                  }}
                  className="px-2 py-1 bg-white hover:bg-slate-100 border border-slate-200 text-[10px] font-mono text-slate-650 rounded-md transition-colors cursor-pointer"
                >
                  {code}
                </button>
              ))}
            </div>
          </div>

          {/* Dynamic Verification Output display */}
          <AnimatePresence mode="wait">
            {verificationResult && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="bg-emerald-50/40 border border-emerald-250 rounded-2xl p-4.5 space-y-4"
              >
                <div className="flex items-center gap-1.5 pb-2.5 border-b border-emerald-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span className="text-xs font-mono font-black text-emerald-900 uppercase">OFFICIAL TRANSCRIPT VERIFIED</span>
                </div>

                <div className="space-y-2 text-xs font-sans">
                  <div className="flex justify-between items-center bg-white p-2 rounded-lg border border-emerald-100">
                    <span className="font-mono text-[9px] text-slate-450 uppercase font-black">Candidate Name</span>
                    <span className="font-bold text-slate-800">{verificationResult.candidateName}</span>
                  </div>
                  <div className="flex justify-between items-center bg-white p-2 rounded-lg border border-emerald-100">
                    <span className="font-mono text-[9px] text-slate-450 uppercase font-black">Exam Framework</span>
                    <span className="font-bold text-emerald-800 font-mono font-black">{verificationResult.examCategory}</span>
                  </div>
                  <div className="flex justify-between items-center bg-white p-2 rounded-lg border border-emerald-100">
                    <span className="font-mono text-[9px] text-slate-450 uppercase font-black">Final Metric Score</span>
                    <span className="font-bold text-emerald-600 font-mono font-black">{verificationResult.verifiedScore}</span>
                  </div>
                  <div className="flex justify-between items-center bg-white p-2 rounded-lg border border-emerald-100">
                    <span className="font-mono text-[9px] text-slate-450 uppercase font-black">Certificate Hash</span>
                    <span className="font-mono text-[9.5px] font-black text-slate-600 truncate max-w-[150px]">{verificationResult.cryptographicStamp}</span>
                  </div>
                </div>

                <div className="text-[10px] text-slate-450 font-mono leading-tight text-center font-semibold pt-1 border-t border-emerald-200">
                  Secured &amp; certified ledger managed strictly under compliance authority ACME Board &copy; 2026.
                </div>
              </motion.div>
            )}

            {verificationError && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="bg-rose-50 border border-rose-200 text-rose-800 p-4 rounded-2xl text-xs space-y-1"
              >
                <span className="font-bold font-mono text-[10px] uppercase block">⚠️ ALUMNI SEARCH FAIL</span>
                <p className="font-semibold">{verificationError}</p>
              </motion.div>
            )}
          </AnimatePresence>

        </div>

        {/* BLOCK 2: STATISTICAL METRICS COMPARISON CHART (7 COLS WIDTH) */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col justify-between min-h-[460px]">
          <div className="space-y-1 mb-4">
            <h3 className="font-display font-extrabold text-[#111827] text-base uppercase flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-emerald-600" />
              <span>Trajectory of Program Success Indexes</span>
            </h3>
            <p className="text-xs text-slate-500 font-medium leading-relaxed">Yearly median assessment scores and syllabus outcomes across flagship academic divisions.</p>
          </div>

          <div className="w-full h-72 pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={PROGRESSION_DATA}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="year" stroke="#94a3b8" fontSize={10} fontFamily='JetBrains Mono' />
                <YAxis yAxisId="left" stroke="#4f46e5" fontSize={9} fontFamily='JetBrains Mono' domain={[150, 350]} />
                <YAxis yAxisId="right" orientation="right" stroke="#10b981" fontSize={9} fontFamily='JetBrains Mono' domain={[50, 100]} />
                <Tooltip 
                  contentStyle={{ fontSize: 11, fontFamily: 'JetBrains Mono', borderRadius: 12, border: '1px solid #e2e8f0' }} 
                />
                <Legend verticalAlign="top" height={36} iconSize={8} wrapperStyle={{ fontSize: 10, fontFamily: 'JetBrains Mono' }} />
                <Bar yAxisId="left" name="Avg JAMB Score" dataKey="UTME_Avg" fill="#4f46e5" radius={[4, 4, 0, 0]} barSize={20} />
                <Bar yAxisId="left" name="Avg GMAT Index" dataKey="GMAT_Avg" fill="#f59e0b" radius={[4, 4, 0, 0]} barSize={12} />
                <Bar yAxisId="right" name="Qualified rate %" dataKey="Pass_Rate" fill="#10b981" radius={[4, 4, 0, 0]} barSize={10} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="border-t border-slate-100 pt-4 mt-4 lg:mt-0 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-[11px] text-slate-500 font-semibold leading-relaxed">
              *Data compiled from historical graduates across 8 integrated corporate campuses.
            </p>
            <div className="flex gap-2">
              <span className="flex items-center gap-1 text-[11px] font-mono text-emerald-600 font-bold">
                <Check className="w-3.5 h-3.5" /> 95% Pass Rate Avg
              </span>
              <span className="flex items-center gap-1 text-[11px] font-mono text-brand-600 font-bold">
                <Check className="w-3.5 h-3.5" /> 15,000+ Graduated
              </span>
            </div>
          </div>

        </div>

      </div>

      {/* SECTION 3: TWO SHIFT SELECTABLE INTERACTIVE GALLERY OF THE DETAILED CASE STUDIES */}
      <div className="bg-slate-50 border border-slate-200 rounded-3xl p-6 sm:p-10 space-y-8">
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-200">
          <div>
            <span className="text-[10px] font-mono tracking-widest uppercase font-bold text-slate-500">In-Depth Chronicles</span>
            <h3 className="font-display font-black text-slate-950 text-xl mt-0.5 uppercase">Verified Alumni Case Studies</h3>
            <p className="text-xs text-slate-500">Dive into documented strategies, structural challenges, and milestones used by successful candidates.</p>
          </div>

          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter case studies by examination format">
            <button
              onClick={() => setActiveFilter('all')}
              aria-pressed={activeFilter === 'all'}
              aria-label="Display all examination categories"
              className={`px-3 py-1.5 rounded-lg text-xs font-bold font-mono uppercase tracking-wider transition-all cursor-pointer ${
                activeFilter === 'all'
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100'
              }`}
            >
              All EXAMS
            </button>
            {['JAMB', 'WAEC', 'NECO', 'ACCA', 'GMAT', 'IELTS'].map((type) => (
              <button
                key={type}
                onClick={() => setActiveFilter(type)}
                aria-pressed={activeFilter === type}
                aria-label={`Filter success stories by: ${type}`}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold font-mono uppercase tracking-wider transition-all cursor-pointer ${
                  activeFilter === type
                    ? 'bg-emerald-600 text-white shadow-xs'
                    : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        {/* RESULTS GRID LAYOUT */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT LIST PANEL: 5 COLS FOR THE ACCORDION SELECTOR */}
          <div className="lg:col-span-5 space-y-3 max-h-[600px] overflow-y-auto pr-1">
            {filteredCaseStudies.length === 0 ? (
              <div className="text-center py-10 bg-white border border-dashed border-slate-200 rounded-2xl">
                <span className="text-xs text-slate-500 block font-semibold">No profiles found matching search criteria.</span>
              </div>
            ) : (
              filteredCaseStudies.map((study) => {
                const isActive = selectedCase?.id === study.id;
                return (
                  <button
                    key={study.id}
                    onClick={() => setSelectedCase(study)}
                    aria-selected={isActive}
                    aria-label={`Success story of ${study.name}, showing score progression from ${study.initialScore} to ${study.finalScore}. Click to view details.`}
                    className={`w-full text-left p-4.5 rounded-2xl border transition-all cursor-pointer select-none flex gap-4 ${
                      isActive 
                        ? 'bg-white border-emerald-300 shadow-md ring-1 ring-emerald-100' 
                        : 'bg-white hover:bg-slate-50 border-slate-200'
                    }`}
                  >
                    <img 
                      src={study.avatar} 
                      alt={study.name} 
                      className="w-12 h-12 rounded-xl object-cover shrink-0 border border-slate-100 shadow-inner" 
                    />
                    <div className="space-y-1.5 min-w-0 flex-1">
                      <div className="flex justify-between items-center gap-2">
                        <span className="text-[10px] font-mono font-bold uppercase text-emerald-800 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-100">
                          {study.examType} Outcome
                        </span>
                        <span className="text-[10px] text-emerald-600 font-mono font-black">
                          {study.initialScore} &rarr; {study.finalScore}
                        </span>
                      </div>

                      <div className="space-y-0.5">
                        <h4 className="font-display font-black text-[#111827] text-sm uppercase truncate">
                          {study.name}
                        </h4>
                        <div className="flex items-center gap-1.5 text-[10.5px] text-slate-500 font-medium">
                          <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                          <span>{study.location}</span>
                        </div>
                      </div>

                      <p className="text-[11px] text-slate-500 line-clamp-1 leading-snug font-semibold">
                        "{study.storySummary}"
                      </p>
                    </div>
                  </button>
                );
              })
            )}
          </div>

          {/* RIGHT VIEW PANEL: 7 COLS SHOWING THE FULL TIMELINE & SPECIFICATION PLAN */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              {selectedCase ? (
                <motion.div
                  key={selectedCase.id}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6"
                >
                  
                  {/* Detailed profile headers */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
                    <div className="flex gap-4 items-center">
                      <img 
                        src={selectedCase.avatar} 
                        alt={selectedCase.name} 
                        className="w-14 h-14 rounded-2xl object-cover border border-slate-200 shadow-md shrink-0" 
                      />
                      <div className="space-y-0.5">
                        <h3 className="font-display font-black text-[#111827] text-base sm:text-lg uppercase">
                          {selectedCase.name}
                        </h3>
                        <div className="flex flex-wrap items-center gap-x-2 text-xs text-slate-500 font-medium">
                          <span>{selectedCase.location}</span>
                          <span className="text-slate-300">&bull;</span>
                          <span className="text-emerald-700 font-bold">{selectedCase.program}</span>
                        </div>
                      </div>
                    </div>

                    <div className="text-left sm:text-right shrink-0">
                      <span className="text-[9.5px] font-mono uppercase text-slate-450 block font-bold leading-none select-none">Uplift Achieved</span>
                      <div className="font-mono pt-1 text-slate-900 leading-none">
                        <span className="text-xs text-rose-500 line-through pr-1 font-bold">{selectedCase.initialScore.split(' ')[0]}</span>
                        <span className="text-lg text-emerald-600 font-black">&rarr; {selectedCase.finalScore}</span>
                      </div>
                    </div>
                  </div>

                  {/* Summary Block */}
                  <p className="text-xs text-slate-700 italic leading-relaxed font-semibold bg-slate-50 p-4 border border-slate-150 rounded-2xl">
                    "{selectedCase.storySummary}"
                  </p>

                  {/* Department & Detailed Subject-by-Subject Grades if applicable (WAEC/NECO) */}
                  {selectedCase.subjectGrades && selectedCase.subjectGrades.length > 0 && (
                    <div className="bg-gradient-to-br from-emerald-50/90 to-slate-50 border border-emerald-200 rounded-2xl p-5 space-y-4 shadow-xs">
                      <div className="flex flex-col sm:flex-row justify-between sm:items-center pb-2.5 border-b border-emerald-100/85 gap-2">
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-mono font-bold uppercase text-emerald-800 bg-emerald-100 px-2.5 py-1 rounded-md border border-emerald-200">
                            {selectedCase.department} Department
                          </span>
                        </div>
                        <span className="text-xs font-mono font-extrabold text-slate-700 flex items-center gap-1.5 self-start sm:self-auto">
                          <Award className="w-4.5 h-4.5 text-emerald-500 shrink-0" />
                          <span>Official Examination Transcripts</span>
                        </span>
                      </div>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
                        {selectedCase.subjectGrades.map((sub, idx) => (
                           <div key={idx} className="flex justify-between items-center text-xs border-b border-dashed border-slate-100 pb-2 last:border-b-0">
                             <span className="text-slate-700 font-bold font-sans">{sub.subject}</span>
                             <span className={`font-mono text-[11px] font-black px-2.5 py-0.5 rounded-md shadow-2xs ${
                               sub.grade === 'A1' 
                                 ? 'bg-emerald-100 text-emerald-800 border border-emerald-200' 
                                 : 'bg-amber-150 text-amber-900 bg-amber-100 border border-amber-200'
                             }`}>
                               {sub.grade}
                             </span>
                           </div>
                        ))}
                      </div>
                      
                      <div className="pt-2 text-center border-t border-emerald-555 border-emerald-50/60 leading-none">
                        <span className="inline-flex items-center gap-1 text-[10px] font-mono text-emerald-700 font-bold bg-emerald-50 px-3 py-1 rounded-full border border-emerald-100 uppercase tracking-wider">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                          Target benchmark: 7 A1s &amp; 1 B2 Distinctions Achieved
                        </span>
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
                    
                    {/* Subblock: Challenges encountered */}
                    <div className="space-y-3">
                      <h4 className="text-xs font-mono font-black text-rose-800 uppercase tracking-wider flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-rose-500 shrink-0" />
                        <span>Identified Obstacles</span>
                      </h4>
                      <ul className="space-y-2 text-[11px] text-slate-600 font-semibold leading-relaxed">
                        {selectedCase.challenges.map((c, i) => (
                          <li key={i} className="flex gap-2 items-start">
                            <span className="text-rose-500 mt-0.5 shrink-0">&bull;</span>
                            <span>{c}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Subblock: Strategy Applied */}
                    <div className="space-y-3">
                      <h4 className="text-xs font-mono font-black text-emerald-800 uppercase tracking-wider flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
                        <span>Syllabus Remediation Strategy</span>
                      </h4>
                      <ul className="space-y-2 text-[11px] text-slate-600 font-semibold leading-relaxed">
                        {selectedCase.strategyImplemented.map((s, i) => (
                          <li key={i} className="flex gap-2 items-start">
                            <span className="text-emerald-500 mt-0.5 shrink-0">&bull;</span>
                            <span>{s}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                  </div>

                  {/* Progressive Roadmap timeline */}
                  <div className="pt-4 border-t border-slate-100 space-y-4">
                    <h4 className="text-xs font-mono font-black text-emerald-800 uppercase tracking-wider flex items-center gap-2">
                      <BookOpen className="w-4 h-4 text-emerald-600" />
                      <span>Chronological Preparation Timeline</span>
                    </h4>

                    <div className="space-y-4 relative before:absolute before:left-3.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-100">
                      {selectedCase.timeline.map((step, idx) => (
                        <div key={idx} className="flex gap-4 items-start relative">
                          <div className="w-7.5 h-7.5 rounded-full bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-xs font-bold font-mono border border-emerald-200 flex items-center justify-center shrink-0 z-10 transition-colors">
                            {idx + 1}
                          </div>
                          <div className="space-y-0.5 pt-0.5">
                            <h5 className="text-[11.5px] font-display font-extrabold text-[#111827] uppercase leading-none">
                              {step.title}
                            </h5>
                            <p className="text-[10.5px] text-slate-500 font-semibold leading-relaxed">
                              {step.desc}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Verification Ledger codes block */}
                  <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 bg-slate-50/50 p-3 rounded-2xl border border-slate-150">
                    <div className="flex items-center gap-1.5 text-[10.5px] text-slate-500 font-mono font-bold leading-none">
                      <ShieldCheck className="w-4 h-4 text-emerald-500" />
                      <span>Ledger Validated : {selectedCase.verificationCode}</span>
                    </div>

                    <button
                      onClick={() => {
                        setVerificationInput(selectedCase.verificationCode);
                        // Trigger lookups automatically to show details
                        const formElem = document.querySelector('form');
                        if (formElem) formElem.requestSubmit();
                      }}
                      className="px-3.5 py-1.5 bg-slate-900 hover:bg-emerald-600 text-white font-mono text-[9px] font-black tracking-widest uppercase rounded-lg transition-colors cursor-pointer select-none"
                    >
                      Audit Details
                    </button>
                  </div>

                </motion.div>
              ) : (
                <div className="bg-white border border-slate-200 rounded-3xl p-8 text-center space-y-4">
                  <span className="text-xs text-slate-400 block font-semibold uppercase font-mono">No Profile Picked</span>
                  <p className="text-xs text-slate-550 max-w-sm mx-auto leading-relaxed">Select any alumni case file folder on the left accordion to review detailed diagnostic preparation strategies.</p>
                </div>
              )}
            </AnimatePresence>
          </div>

        </div>

      </div>

    </div>
  );
}
