/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * StudentDashboard.tsx - A secure, highly interactive Student Workspace
 * loaded inside the Client Portal tab. Includes progress bars, session calendars,
 * and a custom resources download directory.
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShieldCheck, 
  BookOpen, 
  Calendar, 
  Download, 
  CheckCircle2, 
  FileDown, 
  Lock, 
  Plus, 
  Clock, 
  ExternalLink,
  ChevronRight,
  FileText,
  BadgeAlert,
  Search,
  Upload,
  RefreshCw,
  Sparkles
} from 'lucide-react';

interface StudentDashboardProps {
  currentUser: string;
  triggerGlobalToast?: (msg: string) => void;
}

interface EnrolledProgram {
  id: string;
  name: string;
  progress: number;
  code: string;
  tutor: string;
  room: string;
  modules: { name: string; done: boolean }[];
}

interface SessionDate {
  id: string;
  title: string;
  date: string;
  time: string;
  tutor: string;
  type: 'Lecture' | 'Seminar' | 'Audit' | 'Review';
  isRegistered: boolean;
}

interface CourseMaterial {
  id: string;
  name: string;
  size: string;
  type: string;
  downloadCount: number;
  uploadedDate: string;
  isDownloading?: boolean;
}

export default function StudentDashboard({ currentUser, triggerGlobalToast }: StudentDashboardProps) {
  // Enrolled Programs state
  const [programs, setPrograms] = useState<EnrolledProgram[]>([
    {
      id: 'prog-1',
      name: 'Academic Research Methodology & Thesis Development Support',
      code: 'ACME-RES-901',
      progress: 78,
      tutor: 'Dr. Sarah Thompson',
      room: 'Abuja Boardroom & Virtual Live Stream',
      modules: [
        { name: 'Introduction to Scientific Rigor', done: true },
        { name: 'Empirical Metrics & Diagnostic Audits', done: true },
        { name: 'Hypothesis Modelling & Variables Mapping', done: true },
        { name: 'Thesis Formulation & Drafting Reviews', done: false },
        { name: 'Final Advisory Board Presentation', done: false }
      ]
    },
    {
      id: 'prog-2',
      name: 'Advanced Level Prep: WAEC / JAMB Dual Curriculum Review',
      code: 'ACME-PREP-104',
      progress: 92,
      tutor: 'Prof. Chinedu Okafor',
      room: 'Virtual Zoom Hall 3',
      modules: [
        { name: 'Quantitative Calculus Fundamentals', done: true },
        { name: 'Mathematical Limits & Analytical Geometry', done: true },
        { name: 'English Complex Syntax Syntax Guides', done: true },
        { name: 'WAEC Past Papers Cross-Examinations', done: true },
        { name: 'JAMB CBT Performance Simulated Tests', done: false }
      ]
    },
    {
      id: 'prog-3',
      name: 'Corporate Executive Operational Modeling and Excel Advanced Training',
      code: 'ACME-CORP-402',
      progress: 40,
      tutor: 'Ibrahim Lawal (Finance Associate)',
      room: 'Abuja Training Hub 1',
      modules: [
        { name: 'Data Formatting & Logic Statements', done: true },
        { name: 'Advanced VLookup, Index & Match Formulas', done: true },
        { name: 'Financial Forecasting & Macro Auditing', done: false },
        { name: 'Operational Capacity Reporting Sheets', done: false },
        { name: 'Final Portfolio Review', done: false }
      ]
    }
  ]);

  // Upcoming sessions state
  const [upcomingSessions, setUpcomingSessions] = useState<SessionDate[]>([
    {
      id: 'sess-1',
      title: 'Advanced Limits and Mathematical Continuity Session',
      date: 'Friday, June 19, 2026',
      time: '09:00 AM - 11:30 AM WAT',
      tutor: 'Prof. Chinedu Okafor',
      type: 'Lecture',
      isRegistered: true
    },
    {
      id: 'sess-2',
      title: 'Postgraduate Thesis Drafting & Empirical Formula Review',
      date: 'Monday, June 22, 2026',
      time: '02:00 PM - 04:30 PM WAT',
      tutor: 'Dr. Sarah Thompson',
      type: 'Review',
      isRegistered: false
    },
    {
      id: 'sess-3',
      title: 'JAMB CBT Simulated Readiness Methodology Discussion',
      date: 'Thursday, June 25, 2026',
      time: '11:00 AM - 01:00 PM WAT',
      tutor: 'Admin Board Counselors',
      type: 'Seminar',
      isRegistered: false
    },
    {
      id: 'sess-4',
      title: 'Corporate Excel Macro Modeling & Operational Audits',
      date: 'Saturday, June 27, 2026',
      time: '10:00 AM - 01:00 PM WAT',
      tutor: 'Ibrahim Lawal',
      type: 'Audit',
      isRegistered: true
    }
  ]);

  // Course Materials State
  const [materials, setMaterials] = useState<CourseMaterial[]>([
    {
      id: 'mat-1',
      name: '2026 ACME Teacher Training Excellence Handbook.pdf',
      size: '4.8 MB',
      type: 'PDF Document',
      downloadCount: 142,
      uploadedDate: 'June 05, 2026'
    },
    {
      id: 'mat-2',
      name: 'Advanced Calculus Limits Worksheet & Theoretical Past Notes.docx',
      size: '2.1 MB',
      type: 'Word Document',
      downloadCount: 89,
      uploadedDate: 'June 10, 2026'
    },
    {
      id: 'mat-3',
      name: 'Postgraduate Thesis Formulation Master Methods Step-by-Step.pdf',
      size: '1.9 MB',
      type: 'PDF Document',
      downloadCount: 204,
      uploadedDate: 'June 12, 2026'
    },
    {
      id: 'mat-4',
      name: 'Empirical Academic Research Methodology Matrix Deck.pptx',
      size: '12.4 MB',
      type: 'PowerPoint Presentation',
      downloadCount: 61,
      uploadedDate: 'June 14, 2026'
    }
  ]);

  // Local state for actions
  const [materialSearchQuery, setMaterialSearchQuery] = useState('');
  const [uploadedFiles, setUploadedFiles] = useState<string[]>([]);
  const [isSimulatingUpload, setIsSimulatingUpload] = useState(false);
  const [customFileTitle, setCustomFileTitle] = useState('');

  // Handle local or global alerts
  const [localToast, setLocalToast] = useState<string | null>(null);

  const notify = (msg: string) => {
    if (triggerGlobalToast) {
      triggerGlobalToast(msg);
    } else {
      setLocalToast(msg);
      setTimeout(() => setLocalToast(null), 3000);
    }
  };

  // Toggle checklist sub-module which live updates progress-bar
  const toggleSubModule = (pId: string, modName: string) => {
    setPrograms(prev => prev.map(p => {
      if (p.id === pId) {
        const updatedModules = p.modules.map(m => m.name === modName ? { ...m, done: !m.done } : m);
        const doneCount = updatedModules.filter(m => m.done).length;
        const newProg = Math.round((doneCount / updatedModules.length) * 100);
        return {
          ...p,
          modules: updatedModules,
          progress: newProg
        };
      }
      return p;
    }));
    notify('Academic module updated successfully. Re-evaluating metrics.');
  };

  // Register seat toggle
  const toggleSeminarRegistration = (sessId: string) => {
    setUpcomingSessions(prev => prev.map(s => {
      if (s.id === sessId) {
        const nextState = !s.isRegistered;
        notify(nextState ? `Seat reserved successfully for: ${s.title}` : `Cancelled seat reservation for: ${s.title}`);
        return { ...s, isRegistered: nextState };
      }
      return s;
    }));
  };

  // Download simulation timer
  const handleDownloadSimulation = (item: CourseMaterial) => {
    setMaterials(prev => prev.map(m => m.id === item.id ? { ...m, isDownloading: true } : m));
    
    setTimeout(() => {
      setMaterials(prev => prev.map(m => {
        if (m.id === item.id) {
          notify(`Download Complete: '${m.name}' saved to your local storage.`);
          return { ...m, isDownloading: false, downloadCount: m.downloadCount + 1 };
        }
        return m;
      }));
    }, 1200);
  };

  // Simulated uploads for course exercises
  const handleCustomFileUpload = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customFileTitle.trim()) {
      notify('Please specify a proper name for your syllabus exercise.');
      return;
    }
    setIsSimulatingUpload(true);
    setTimeout(() => {
      const newFile: CourseMaterial = {
        id: `custom-mat-${Date.now()}`,
        name: `${customFileTitle.replace(/\.[^/.]+$/, "")}.pdf`,
        size: '1.4 MB',
        type: 'Submitted Homework Worksheets',
        downloadCount: 0,
        uploadedDate: 'Just now'
      };
      setMaterials(prev => [newFile, ...prev]);
      setCustomFileTitle('');
      setIsSimulatingUpload(false);
      notify('Homework sheet uploaded and virus-scanned. Stored in Personal Files.');
    }, 1000);
  };

  // Filter materials based on search
  const filteredMaterials = materials.filter(m => 
    m.name.toLowerCase().includes(materialSearchQuery.toLowerCase()) ||
    m.type.toLowerCase().includes(materialSearchQuery.toLowerCase())
  );

  return (
    <div id="secure-student-dashboard" className="space-y-6 text-slate-100">
      
      {/* Local Toast Alert fallback */}
      <AnimatePresence>
        {localToast && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-6 left-1/2 -translate-x-1/2 bg-yellow-405 bg-yellow-400 text-slate-950 font-mono font-bold text-xs px-5 py-3 rounded-full shadow-2xl z-50 flex items-center gap-2 border border-slate-900"
          >
            <Sparkles className="w-4 h-4 text-slate-950" />
            <span>{localToast}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* SSL SECURE HEADER ROW */}
      <div className="bg-slate-900/90 border border-[#11b981]/30 rounded-2xl p-5 relative overflow-hidden shadow-md">
        <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-emerald-500/10 rounded-xl border border-emerald-500/25 shrink-0 flex items-center justify-center">
              <ShieldCheck className="w-6 h-6 text-emerald-400 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-[9px]/tight font-bold text-emerald-400 tracking-wider bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded uppercase">
                  SSL Encrypted Link
                </span>
                <span className="font-mono text-[9px]/tight font-semibold text-slate-400">
                  AES-256 Bit State Active
                </span>
              </div>
              <h4 className="font-display font-black text-slate-100 text-lg tracking-tight mt-1">
                Secure Candidate Desk: {currentUser || 'Adeola Akinyemi Junior'}
              </h4>
              <p className="text-[11px] text-slate-440 text-slate-400">
                LMS Authority Center Level 3 Access Granted. candidate credentials: ST-4402
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 text-[10.5px] font-mono text-slate-400 self-end sm:self-auto bg-slate-950/80 px-4 py-2.5 rounded-xl border border-slate-850">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
            <span>ACTIVE SECURITY TIMEOUT: 54m</span>
          </div>
        </div>
      </div>

      {/* SECTION 1: PROGRAMS PROGRESS METRICS */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-display font-black text-white text-base tracking-tight uppercase flex items-center gap-2">
              <BookOpen className="w-4.5 h-4.5 text-emerald-400" />
              <span>Syllabus Program Progress Tracker</span>
            </h3>
            <p className="text-slate-400 text-xs mt-0.5">Click curriculum checkmarks to simulate live performance index updates.</p>
          </div>
          <span className="text-[10px] bg-slate-900 border border-slate-800 text-slate-400 font-mono px-2.5 py-1 rounded">
            Average Progress: {Math.round(programs.reduce((acc, p) => acc + p.progress, 0) / programs.length)}%
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {programs.map((prog) => (
            <div 
              key={prog.id} 
              className="bg-slate-900/65 border border-slate-850 rounded-2xl p-5 hover:border-emerald-500/30 transition-all space-y-4"
            >
              <div className="flex justify-between items-start">
                <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/15 text-[10px] font-mono font-black px-2 py-0.5 rounded uppercase">
                  {prog.code}
                </span>
                <span className="text-[#10b981] font-mono font-bold text-xs">{prog.progress}%</span>
              </div>

              <div>
                <h4 className="font-display font-black text-slate-100 text-xs sm:text-[13px] leading-snug min-h-[36px] line-clamp-2">
                  {prog.name}
                </h4>
                <p className="text-[10.5px] text-slate-500 mt-1">Instructor: {prog.tutor}</p>
              </div>

              {/* Progress bar container */}
              <div className="space-y-1.5">
                <div className="w-full bg-slate-950 rounded-full h-2.5 overflow-hidden border border-slate-850">
                  <div 
                    className="bg-gradient-to-r from-emerald-500 to-emerald-400 h-2.5 transition-all duration-500 rounded-full" 
                    style={{ width: `${prog.progress}%` }} 
                  />
                </div>
                <div className="flex justify-between items-center text-[9.5px] font-mono text-slate-500">
                  <span>Modules Completed:</span>
                  <span>{prog.modules.filter(m => m.done).length}/{prog.modules.length}</span>
                </div>
              </div>

              {/* Modular checklist selector tool */}
              <div className="pt-3 border-t border-slate-850/85">
                <p className="text-[9.5px] font-mono text-slate-440 text-slate-400 uppercase tracking-widest font-black mb-2">
                  Interactive Syllabus Items:
                </p>
                <div className="space-y-1.5 max-h-36 overflow-y-auto pr-1">
                  {prog.modules.map((m, idx) => (
                    <button
                      key={idx}
                      onClick={() => toggleSubModule(prog.id, m.name)}
                      className={`w-full text-left p-2 rounded-lg border text-[11px] font-mono flex items-center justify-between gap-2 transition-all cursor-pointer ${
                        m.done 
                          ? 'bg-slate-950 text-slate-300 border-emerald-500/20' 
                          : 'bg-slate-950/20 text-slate-500 border-slate-900 hover:bg-slate-950 hover:text-slate-400'
                      }`}
                    >
                      <span className={m.done ? 'line-through text-slate-450 text-[10.5px]' : 'font-bold'}>{m.name}</span>
                      <div className={`w-3.5 h-3.5 rounded border shrink-0 flex items-center justify-center ${
                        m.done ? 'bg-emerald-600 border-emerald-600 text-slate-950' : 'border-slate-700'
                      }`}>
                        {m.done && <CheckCircle2 className="w-3 h-3 text-slate-950" />}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

            </div>
          ))}
        </div>
      </div>

      {/* SECTION 2 & 3 SPLIT LAYOUT */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COLUMN: UPCOMING SESSION TIMETABLE (7/12 width) */}
        <div className="lg:col-span-7 space-y-4">
          <div>
            <h3 className="font-display font-black text-white text-base tracking-tight uppercase flex items-center gap-2">
              <Calendar className="w-4.5 h-4.5 text-emerald-400" />
              <span>Upcoming Seminar Dates & Session Scheduler</span>
            </h3>
            <p className="text-slate-400 text-xs mt-0.5">Reserve your seat credentials to automatically sync to the advisory server ledger.</p>
          </div>

          <div className="space-y-3 pt-1">
            {upcomingSessions.map((sess) => (
              <div 
                key={sess.id}
                className={`p-4.5 rounded-2xl border transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs ${
                  sess.isRegistered 
                    ? 'bg-gradient-to-r from-slate-900 to-emerald-950/40 border-emerald-500/30' 
                    : 'bg-slate-900/70 border-slate-850 hover:border-slate-800'
                }`}
              >
                <div className="flex gap-4 items-start">
                  {/* Date Card Badge */}
                  <div className="w-14 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-center flex flex-col justify-center items-center shrink-0">
                    <span className="block text-[8px] font-mono uppercase tracking-wider text-slate-500 font-bold">JUNE</span>
                    <span className="block font-display font-black text-white text-base leading-none my-0.5">
                      {sess.date.match(/\d+/)?.[0] || '17'}
                    </span>
                    <span className="block text-[7.5px] font-mono uppercase text-[#10b981] font-bold">2026</span>
                  </div>

                  <div className="space-y-1">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className={`text-[8.5px] font-mono font-extrabold px-1.5 py-0.5 rounded border ${
                        sess.type === 'Lecture' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' :
                        sess.type === 'Review' ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' :
                        sess.type === 'Audit' ? 'bg-sky-500/10 text-sky-400 border-sky-500/20' :
                        'bg-purple-500/10 text-purple-400 border-purple-500/20'
                      }`}>
                        {sess.type.toUpperCase()}
                      </span>
                      <span className="text-[10px] text-slate-400 font-mono">{sess.time}</span>
                    </div>
                    <p className="font-display font-bold text-slate-100 text-sm leading-snug">
                      {sess.title}
                    </p>
                    <p className="text-[10.5px] text-slate-450 text-slate-400">Taught by: <span className="font-mono text-slate-300">{sess.tutor}</span></p>
                  </div>
                </div>

                {/* Registration State action button */}
                <button
                  onClick={() => toggleSeminarRegistration(sess.id)}
                  className={`w-full sm:w-auto font-mono text-[10px] font-black uppercase tracking-wider px-4 py-2.5 rounded-xl cursor-pointer transition-all shrink-0 border text-center ${
                    sess.isRegistered 
                      ? 'bg-emerald-600 border-emerald-600 hover:bg-emerald-700 text-slate-950' 
                      : 'bg-slate-950 border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white'
                  }`}
                >
                  {sess.isRegistered ? '✓ Registered' : 'Reserve Seat'}
                </button>
              </div>
            ))}
          </div>

          <div className="p-4 bg-slate-900/30 border border-slate-850 rounded-2xl flex items-start gap-3">
            <BadgeAlert className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
            <div className="text-[11.5px] text-slate-400 leading-relaxed">
              <span className="font-bold text-slate-200">Regulatory Session Attendance Mandate:</span> Candidates must join at least 92% of scheduled live streams to validate their empirical certificate templates automatically. Ensure your webcam status is active inside virtual rooms.
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: REVENUE & STUDY GUIDE ACTIONS (5/12 width) */}
        <div className="lg:col-span-5 space-y-4">
          <div>
            <h3 className="font-display font-black text-white text-base tracking-tight uppercase flex items-center gap-2">
              <Download className="w-4.5 h-4.5 text-emerald-400" />
              <span>Syllabus Material Download Vault</span>
            </h3>
            <p className="text-slate-400 text-xs mt-0.5">Secured academic guidelines compiled by ACME corporate boards.</p>
          </div>

          <div className="bg-slate-900 border border-slate-850 rounded-2xl p-5 space-y-4 shadow-sm">
            
            {/* Search filtering box */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input
                type="text"
                placeholder="Search handouts, workbooks, thesis aids..."
                value={materialSearchQuery}
                onChange={(e) => setMaterialSearchQuery(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 focus:border-emerald-500 rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder-slate-550 focus:outline-none focus:ring-1 focus:ring-emerald-500/30 font-mono"
              />
            </div>

            {/* Readily downloadable files list */}
            <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
              {filteredMaterials.length > 0 ? (
                filteredMaterials.map((item) => (
                  <div 
                    key={item.id}
                    className="p-3 bg-slate-950 border border-slate-850 rounded-xl flex items-center justify-between gap-3 text-xs"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <FileText className="w-4.5 h-4.5 text-emerald-400 shrink-0" />
                      <div className="min-w-0">
                        <p className="font-bold text-slate-200 truncate pr-2 font-sans" title={item.name}>
                          {item.name}
                        </p>
                        <p className="text-[9.5px] text-slate-500 font-mono mt-0.5">
                          {item.size} | {item.type}
                        </p>
                      </div>
                    </div>

                    <button
                      disabled={item.isDownloading}
                      onClick={() => handleDownloadSimulation(item)}
                      className={`p-2 rounded-lg border flex items-center justify-center shrink-0 transition-all ${
                        item.isDownloading 
                          ? 'bg-emerald-950 border-emerald-800 text-emerald-400 animate-pulse'
                          : 'bg-slate-900 hover:bg-slate-850 border-slate-800 text-slate-300 hover:text-[#10b981]'
                      }`}
                      title={`Download ${item.name}`}
                    >
                      {item.isDownloading ? (
                        <RefreshCw className="w-4 h-4 animate-spin" />
                      ) : (
                        <Download className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                ))
              ) : (
                <div className="text-center py-6 text-slate-500 text-xs">
                  No syllabus resources matched your query.
                </div>
              )}
            </div>

            {/* Custom File Submissions for Homework */}
            <div className="pt-4 border-t border-slate-850">
              <p className="text-[9.5px] font-mono text-slate-500 uppercase tracking-widest font-bold mb-3">
                Drag-and-Drop Mock Upload (Works and Handouts)
              </p>
              
              <form onSubmit={handleCustomFileUpload} className="space-y-3">
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Submit homework / mock files..."
                    value={customFileTitle}
                    onChange={(e) => setCustomFileTitle(e.target.value)}
                    className="flex-grow bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white"
                  />
                  <button
                    type="submit"
                    disabled={isSimulatingUpload}
                    className="bg-emerald-600 hover:bg-emerald-700 text-slate-950 font-black text-xs px-3.5 rounded-xl cursor-pointer flex items-center justify-center gap-1 shrink-0"
                  >
                    {isSimulatingUpload ? (
                      <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <>
                        <Upload className="w-3.5 h-3.5" />
                        <span>Upload</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>

          </div>
        </div>

      </div>

    </div>
  );
}
