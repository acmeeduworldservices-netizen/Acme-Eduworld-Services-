/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import * as LucideIcons from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { FLAGSHIP_PROGRAMS } from '../data';
import { FlagshipProgram } from '../types';
import PrintableBrochure from './PrintableBrochure';
import VideoPlayer from './VideoPlayer';

const METRIC_EXPLANATIONS: Record<string, string> = {
  'future-leaders': "Total unique secondary and tertiary students who completed our structured leadership tracks and went on to fill active civic or head-prefect positions within 12 months.",
  'teachers-excellence': "Educators successfully finishing the continuous development TEP curriculum and validated by participating public/private district administrators.",
  'graduate-employability': "Verified percentage of GEP cohort participants securing formal employment, startup funding, or accredited internships within 6 months post-graduation.",
  'stem-innovation': "Individual robot/code, science fabrication, and sustainable technology projects engineered, compiled, and presented by our student cohorts during the annual STEM Exhibition.",
  'online-exam-tutoring': "Average success rate of candidates passing their specified board examinations (GRE, GMAT, ACCA, CITN, Cambridge, WAEC) on their primary post-coaching sitting."
};

interface ProgramsProps {
  selectedProgramId: string | null;
  setSelectedProgramId: (id: string | null) => void;
  onNavigate: (tabId: string) => void;
  setCompiledQueryData: (data: any) => void;
  persona: { goal: string; stage: string; format: string } | null;
  setPersona: (persona: { goal: string; stage: string; format: string } | null) => void;
  onOpenSurvey: () => void;
}

export default function Programs({ 
  selectedProgramId, 
  setSelectedProgramId, 
  onNavigate, 
  setCompiledQueryData,
  persona,
  setPersona,
  onOpenSurvey
}: ProgramsProps) {
  const [activeProgId, setActiveProgId] = useState(FLAGSHIP_PROGRAMS[0].id);
  const [isBrochureOpen, setIsBrochureOpen] = useState(false);
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const [isSyncSuccess, setIsSyncSuccess] = useState(false);

  const getRecommendedProgramDetails = () => {
    if (!persona) return null;
    const { goal, stage } = persona;
    if (goal === 'exams') {
      return { id: 'online-exam-tutoring', reason: 'Tailored specifically for international and national certification prep.' };
    } else if (goal === 'research') {
      return { id: 'online-exam-tutoring', reason: 'Fits your target for advanced postgraduate data/methodology masterclass prep.' };
    } else { // goal === 'career'
      if (stage === 'student') {
        return { id: 'stem-innovation', reason: 'Ignites software, logical reasoning, and creative engineering capacities.' };
      } else if (stage === 'graduate') {
        return { id: 'graduate-employability', reason: 'Prepares university graduates for seamless corporate placements.' };
      } else { // professional
        return { id: 'teachers-excellence', reason: 'Up-skills educators in 21st-century pedgagogic classroom practices.' };
      }
    }
  };

  // Capacity Estimator States
  const [cohortSize, setCohortSize] = useState(1);
  const [participantType, setParticipantType] = useState<'individual' | 'corporate-group' | 'academic-cohort'>('individual');
  const [trackIntensity, setTrackIntensity] = useState<'standard' | 'accelerated' | 'mastery'>('standard');
  const [estimatorVisible, setEstimatorVisible] = useState(false);

  // Filter States
  const [filterCareerGoal, setFilterCareerGoal] = useState<string>('all');
  const [filterDifficulty, setFilterDifficulty] = useState<string>('all');
  const [filterTime, setFilterTime] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Quick Scheduler State
  const [bookingActiveFor, setBookingActiveFor] = useState<string | null>(null);
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [bookingConfirmedFor, setBookingConfirmedFor] = useState<string | null>(null);
  const [bookedDate, setBookedDate] = useState<string>('');
  const [bookedTime, setBookedTime] = useState<string>('');

  const generateICS = (prog: any) => {
    const eventTitle = `Zoom Tutoring Session: ${prog.name}`;
    const eventDesc = `Your 1-on-1 Zoom tutoring session has been scheduled.\\n\\nProgram: ${prog.name}\\nDetails: ${prog.tagline}`;
    
    const now = new Date();
    let addDays = 0;
    if(bookedDate === 'tomorrow') addDays = 1;
    else if(bookedDate === 'next-week') addDays = 7;
    
    const targetDate = new Date(now);
    targetDate.setDate(targetDate.getDate() + addDays);
    
    if (bookedTime) {
      const [hh, mm] = bookedTime.split(':').map(Number);
      targetDate.setHours(hh, mm, 0, 0);
    }
    
    const endDate = new Date(targetDate);
    endDate.setHours(endDate.getHours() + 1);

    const formatDate = (date: Date) => {
      return date.toISOString().replace(/-|:|\.\d+/g, '');
    };

    const icsContent = `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//ACME Educational//Zoom Session//EN
BEGIN:VEVENT
DTSTART:${formatDate(targetDate)}
DTEND:${formatDate(endDate)}
SUMMARY:${eventTitle}
DESCRIPTION:${eventDesc}
URL:https://zoom.us/j/1234567895
BEGIN:VALARM
TRIGGER:-PT15M
ACTION:DISPLAY
DESCRIPTION:Reminder
END:VALARM
END:VEVENT
END:VCALENDAR`;

    const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "zoom_session.ics";
    anchor.click();
    URL.revokeObjectURL(url);
  };

  // Derive filter options
  const careerGoals = Array.from(new Set(FLAGSHIP_PROGRAMS.map(p => p.careerGoal).filter(Boolean)));
  const difficulties = Array.from(new Set(FLAGSHIP_PROGRAMS.map(p => p.difficulty).filter(Boolean)));
  const timeCommitments = Array.from(new Set(FLAGSHIP_PROGRAMS.map(p => p.timeCommitment).filter(Boolean)));

  // Filter the programs
  const filteredPrograms = FLAGSHIP_PROGRAMS.filter(prog => 
    (filterCareerGoal === 'all' || prog.careerGoal === filterCareerGoal) &&
    (filterDifficulty === 'all' || prog.difficulty === filterDifficulty) &&
    (filterTime === 'all' || prog.timeCommitment === filterTime) &&
    (searchQuery.trim() === '' || prog.name.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  // Sync selectedId from external navigation search
  useEffect(() => {
    if (selectedProgramId) {
      setActiveProgId(selectedProgramId);
      setSelectedProgramId(null);
    }
  }, [selectedProgramId, setSelectedProgramId]);

  // Load and auto-select based on Learning Persona on mount
  useEffect(() => {
    if (persona && !selectedProgramId) {
      const rec = getRecommendedProgramDetails();
      if (rec) {
        setActiveProgId(rec.id);
      }
    }
  }, [persona, selectedProgramId]);

  // Ensure active Program exists within filtered List or defaults
  const activeProgram = FLAGSHIP_PROGRAMS.find(p => p.id === activeProgId) || FLAGSHIP_PROGRAMS[0];

  const programTeaserMap: Record<string, { src: string; title: string; subtitle: string; transcript: {time: number; text: string}[] }> = {
    'future-leaders': {
      src: "https://assets.mixkit.co/videos/preview/mixkit-student-studying-with-headphones-40510-large.mp4",
      title: "Future Leaders Coaching Initiative Trailer",
      subtitle: "Empowering Secondary & Elite University Scholars",
      transcript: [
        { time: 0, text: "[Narrator] At ACME, the Future Leaders Initiative cultivates executive capacities early." },
        { time: 5, text: "Through individual academic coaching and intensive university entries coaching..." },
        { time: 11, text: "Scholars unlock pathways to Africa's and the world's finest universities." },
        { time: 16, text: "Join the next leaders cohort and shape the future of African industry." }
      ]
    },
    'teachers-excellence': {
      src: "https://assets.mixkit.co/videos/preview/mixkit-teacher-writing-formulas-on-a-chalkboard-41618-large.mp4",
      title: "Teacher's Excellence Program Overview",
      subtitle: "Bespoke Pedagogical Coaching & STEM License Training",
      transcript: [
        { time: 0, text: "[Instructor] Welcome to the TEP workshop. Pedagogic innovation starts here." },
        { time: 5, text: "We structure advanced classroom paradigms, scientific inquiries methods..." },
        { time: 11, text: "And empower secondary teachers with comprehensive digital mastery templates." },
        { time: 17, text: "Elevate your educational impact and drive scholastic outcomes across classrooms." }
      ]
    },
    'graduate-employability': {
      src: "https://assets.mixkit.co/videos/preview/mixkit-focused-woman-working-on-a-laptop-in-an-office-41589-large.mp4",
      title: "Graduate Employability Sprints Showcase",
      subtitle: "Vocational Placements & Corporate Bookkeeping Training",
      transcript: [
        { time: 0, text: "[Aland] Our employability sprints condense actual enterprise workflows." },
        { time: 4, text: "Focusing on enterprise accounting, digital literacy, and executive presentation." },
        { time: 10, text: "Through verified internships and direct placements with prime corporate partners..." },
        { time: 15, text: "We prepare African graduates to lead and excel instantly on day one." }
      ]
    },
    'stem-innovation': {
      src: "https://assets.mixkit.co/videos/preview/mixkit-children-during-a-coding-class-with-computers-41648-large.mp4",
      title: "STEM & Robotics Innovation Camp Teaser",
      subtitle: "Incubating Young African Scientific Talent",
      transcript: [
        { time: 0, text: "[Organizer] Welcome to the early STEM Innovation and Software robotics hub." },
        { time: 5, text: "Where students as young as eight design software logic, sensors blueprints, and algorithms." },
        { time: 12, text: "Cultivating critical logical problem solving and technical excellence early..." },
        { time: 17, text: "We are building the architects of tomorrow's technical global infrastructure." }
      ]
    },
    'online-exam-tutoring': {
      src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
      title: "Online Global Exams Zoom Tutoring Overview",
      subtitle: "GMAT | GRE | ACCA | WAEC | IGCSE",
      transcript: [
        { time: 0, text: "[Instructor] Our live, interactive Zoom classes bring world-class test prep to you." },
        { time: 5, text: "We review comprehensive past question analytics, formatting guidelines..." },
        { time: 10, text: "And guide your preparation for tests like GMAT, GRE, and ACCA." },
        { time: 15, text: "Get the score you need without leaving your desk with ACME." }
      ]
    }
  };

  // Resolve icons dynamically
  const renderIcon = (iconName: string, className: string = "w-6 h-6") => {
    const IconComponent = (LucideIcons as any)[iconName];
    if (IconComponent) {
      return <IconComponent className={className} />;
    }
    return <LucideIcons.Sparkles className={className} />;
  };

  // Estimator logic calculations
  const calculateSessionMetrics = () => {
    let baseWeeklyHours = 4;
    let factor = 1.0;

    if (trackIntensity === 'accelerated') {
      baseWeeklyHours = 8;
      factor = 1.3;
    } else if (trackIntensity === 'mastery') {
      baseWeeklyHours = 12;
      factor = 1.6;
    }

    const durationWeeks = activeProgram.id === 'future-leaders' ? 52 
       : activeProgram.id === 'teachers-excellence' ? 24 
       : activeProgram.id === 'graduate-employability' ? 12 
       : 16; // STEM

    const totalContactHours = baseWeeklyHours * durationWeeks;
    const estimatedAssessmentCount = Math.round(durationWeeks / 2.5);
    
    // Group support hours
    const mentorshipHours = participantType === 'corporate-group' 
      ? Math.round(durationWeeks * 2) 
      : participantType === 'academic-cohort' 
      ? Math.round(durationWeeks * 1.5) 
      : Math.round(durationWeeks * 0.5);

    return {
      totalHours: totalContactHours,
      assessments: estimatedAssessmentCount,
      mentorship: mentorshipHours,
      cohortSizeText: cohortSize === 1 ? 'Single Candidate' : `${cohortSize} Candidates Group`
    };
  };

  const metrics = calculateSessionMetrics();

  // Export calculated training structure as a quote brief
  const exportCalculationToInquiry = (e: React.MouseEvent) => {
    e.preventDefault();
    const data = {
      programId: activeProgram.id,
      message: `Interactive Capacity Estimate Summary:\n- Initiative: ${activeProgram.name}\n- Group Setting: ${participantType.toUpperCase()} (${cohortSize} candidate[s])\n- Tracks: ${trackIntensity.toUpperCase()}\n- Recommended Structure:\n  • Approx ${metrics.totalHours} Total Instructive contact hours\n  • ${metrics.mentorship} Strategic mentorship hours\n  • ${metrics.assessments} Dynamic diagnostics/assessments`
    };
    setCompiledQueryData(data);
    
    // Fire confetti at the button's location
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const x = (rect.left + rect.width / 2) / window.innerWidth;
    const y = (rect.top + rect.height / 2) / window.innerHeight;
    
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { x, y },
      colors: ['#10b981', '#34d399', '#ffffff'] // Emerald palette
    });

    setIsSyncSuccess(true);
    
    setTimeout(() => {
      setIsSyncSuccess(false);
      onNavigate('inquiries');
    }, 1200);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16">
      
      {/* Editorial Header */}
      <div className="text-center max-w-3xl mx-auto mb-10">
        <h2 className="font-display font-extrabold text-3xl text-slate-950 tracking-tight">Initiative Accelerator: Flagship Programs</h2>
        <div className="w-20 h-1.5 bg-emerald-600 mx-auto mt-3 rounded-full" />
        <p className="text-slate-600 mt-4 leading-relaxed font-sans text-md">
          Our specialized high-impact flagship programs deliver certified, targeted professional development and mentoring parameters to schools, postgraduates, youth, and executives across Africa.
        </p>
      </div>

      {/* Offline capability notice inside Programs Catalog */}
      <div className="mb-10 bg-slate-100/80 border border-slate-200/80 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs shadow-xs max-w-5xl mx-auto">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-emerald-550/10 flex items-center justify-center text-emerald-600 shrink-0">
            <LucideIcons.Wifi className="w-4 h-4 animate-pulse" />
          </div>
          <div>
            <p className="font-bold text-slate-900">Offline Access Activated</p>
            <p className="text-slate-500 text-[11px] leading-relaxed">
              This flagship Program Catalog, course requirements list, and tuition calculator are cached and available anytime, even when disconnected.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 bg-emerald-100 text-emerald-800 text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
            Service Worker Synced
          </span>
        </div>
      </div>

      {/* Main showcase area */}
      <div className="space-y-12">
        
        {/* Spotlight Zoom Tutoring Banner */}
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-slate-900 to-slate-800 border border-slate-800 shadow-xl p-6 sm:p-10 text-white">
          <div className="absolute top-0 right-0 p-8 opacity-10 transform translate-x-4 -translate-y-10">
            <LucideIcons.Globe2 className="w-64 h-64 text-slate-300" />
          </div>
          
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-1.5 bg-emerald-500/20 text-emerald-400 text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full border border-emerald-500/30">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                Featured Global Service
              </div>
              <h3 className="text-2xl sm:text-3xl font-display font-extrabold tracking-tight">
                Online Tutoring for Global Examinations via Zoom
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed max-w-xl">
                Affordable, interactive, and professional online preparation for <strong>GMAT, GRE, ACCA, CITN, Cambridge IGCSE, Cambridge AS/A Levels, WAEC, and NECO</strong>. Connect with certified pedagogical experts and industry specialists from the comfort of your home.
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                {['GMAT', 'GRE', 'ACCA', 'CITN', 'Cambridge', 'WAEC', 'NECO'].map(exam => (
                  <span key={exam} className="text-xs font-mono font-semibold bg-slate-800 text-slate-200 px-3 py-1 rounded-md border border-slate-700/50">
                    {exam}
                  </span>
                ))}
              </div>
            </div>
            
            <div className="md:col-span-5 flex flex-col items-start md:items-end justify-center">
              <div className="bg-white/10 backdrop-blur-md border border-white/10 rounded-xl p-5 mb-4 text-center md:text-left w-full max-w-sm">
                <div className="flex items-center gap-3 mb-2">
                  <div className="bg-emerald-500/20 p-2 rounded-lg">
                    <LucideIcons.Video className="w-5 h-5 text-emerald-300" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-white">Live Virtual Classes</div>
                    <div className="text-xs text-emerald-200">Interactive & Comprehensive</div>
                  </div>
                </div>
                <div className="w-full h-px bg-white/10 my-3" />
                <button 
                  onClick={() => {
                    setActiveProgId('online-exam-tutoring');
                    document.getElementById('program-detail-matrix')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                  className="w-full bg-emerald-500 hover:bg-emerald-400 text-white font-bold text-sm px-4 py-2.5 rounded-lg transition-colors flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20"
                >
                  <LucideIcons.MonitorPlay className="w-4 h-4" />
                  Enroll & View Details
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Learning Persona Quick Recommend Box */}
        {persona && (
          <div className="bg-slate-900 border border-emerald-500/20 rounded-2xl p-5 mb-8 flex flex-col md:flex-row items-center justify-between gap-4 shadow-xl shadow-slate-950/20 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />
            <div className="flex items-start gap-4 z-10">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center justify-center shrink-0 mt-0.5">
                <LucideIcons.Sparkles className="w-5 h-5 text-amber-400" />
              </div>
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-[9px] uppercase tracking-widest text-emerald-400 font-extrabold bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/20">Learning Persona Active</span>
                  <span className="text-[10px] text-slate-400 font-medium font-mono uppercase bg-slate-800 px-2 py-0.5 rounded">Goal: {persona.goal}</span>
                  <span className="text-[10px] text-slate-400 font-medium font-mono uppercase bg-slate-800 px-2 py-0.5 rounded">Stage: {persona.stage}</span>
                </div>
                <h4 className="text-sm font-display font-black text-white mt-1">
                  We highly recommend the <span className="text-emerald-400">"{FLAGSHIP_PROGRAMS.find(p => p.id === getRecommendedProgramDetails()?.id)?.name}"</span>
                </h4>
                <p className="text-xs text-slate-400 leading-relaxed font-light max-w-xl">
                  {getRecommendedProgramDetails()?.reason} Ideal delivery: {persona.format === 'live' ? 'Live interactive digital Zoom tutoring' : persona.format === 'bootcamp' ? 'Milestone-driven team study camp' : 'Strategic individual advisory Session'}.
                </p>
              </div>
            </div>
            <div className="flex gap-2.5 shrink-0 self-stretch md:self-auto justify-end z-10">
              <button 
                onClick={() => {
                  const rec = getRecommendedProgramDetails();
                  if (rec) {
                    setActiveProgId(rec.id);
                    setFilterCareerGoal('all');
                    setFilterDifficulty('all');
                    setFilterTime('all');
                    document.getElementById('program-detail-matrix')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }
                }}
                className="px-4 py-2 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white font-bold text-xs uppercase tracking-wider rounded-lg transition-colors cursor-pointer flex items-center gap-1.5 shadow-md shadow-slate-950/40 border border-emerald-400/20"
              >
                <span>Navigate to details</span>
              </button>
              <button 
                onClick={onOpenSurvey}
                className="px-4 py-2 bg-slate-850 hover:bg-slate-800 text-slate-300 hover:text-white font-semibold text-xs uppercase tracking-wider rounded-lg transition-colors border border-slate-700 cursor-pointer"
              >
                Retake Quiz
              </button>
            </div>
          </div>
        )}

        {/* Advanced Filters & Results Grid */}
        <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden mb-12">
          {/* Filter Bar */}
          <div className="bg-slate-50 p-4 sm:p-5 border-b border-slate-200 flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="flex items-center gap-2 text-slate-800">
              <LucideIcons.Search className="w-5 h-5 text-emerald-600" />
              <span className="font-bold text-sm">Program Discovery Engine</span>
            </div>
            <div className="flex flex-wrap gap-3 w-full md:w-auto items-center">
              {/* Text-based Search Bar */}
              <div className="relative min-w-[180px] w-full sm:w-auto">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <LucideIcons.Search className="h-3.5 w-3.5 text-slate-400" />
                </div>
                <input
                  type="text"
                  placeholder="Search by initiative name..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-white border border-slate-300 text-slate-700 text-xs rounded-lg pl-9 pr-8 py-2 outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute inset-y-0 right-0 pr-2.5 flex items-center text-slate-400 hover:text-slate-600"
                    title="Clear search query"
                  >
                    <LucideIcons.X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              {/* Career Goal Filter */}
              <select 
                value={filterCareerGoal} 
                onChange={(e) => setFilterCareerGoal(e.target.value)}
                className="bg-white border border-slate-300 text-slate-700 text-xs rounded-lg px-3 py-2 outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 min-w-[140px] w-full sm:w-auto"
              >
                <option value="all">Any Career Goal</option>
                {careerGoals.map((goal, idx) => (
                  <option key={idx} value={goal as string}>{goal}</option>
                ))}
              </select>
              
              {/* Difficulty Filter */}
              <select 
                value={filterDifficulty} 
                onChange={(e) => setFilterDifficulty(e.target.value)}
                className="bg-white border border-slate-300 text-slate-700 text-xs rounded-lg px-3 py-2 outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 min-w-[140px] w-full sm:w-auto"
              >
                <option value="all">Any Difficulty</option>
                {difficulties.map((diff, idx) => (
                  <option key={idx} value={diff as string}>{diff}</option>
                ))}
              </select>

              {/* Time Commitment Filter */}
              <select 
                value={filterTime} 
                onChange={(e) => setFilterTime(e.target.value)}
                className="bg-white border border-slate-300 text-slate-700 text-xs rounded-lg px-3 py-2 outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 min-w-[140px] w-full sm:w-auto"
              >
                <option value="all">Any Time Commitment</option>
                {timeCommitments.map((time, idx) => (
                  <option key={idx} value={time as string}>{time}</option>
                ))}
              </select>

              {(filterCareerGoal !== 'all' || filterDifficulty !== 'all' || filterTime !== 'all' || searchQuery.trim() !== '') && (
                <button 
                  onClick={() => { setFilterCareerGoal('all'); setFilterDifficulty('all'); setFilterTime('all'); setSearchQuery(''); }}
                  className="text-[11px] font-bold text-slate-500 hover:text-red-500 uppercase tracking-widest px-2"
                >
                  Clear Filters
                </button>
              )}
            </div>
          </div>

          {/* Results Grid */}
          <div className="p-5 sm:p-6 bg-slate-100/50">
            {filteredPrograms.length === 0 ? (
              <div className="text-center py-10">
                <LucideIcons.Inbox className="w-10 h-10 text-slate-300 mx-auto mb-3" />
                <p className="text-slate-500 font-medium">No programs match your current filters.</p>
                <button 
                  onClick={() => { setFilterCareerGoal('all'); setFilterDifficulty('all'); setFilterTime('all'); setSearchQuery(''); }}
                  className="mt-3 text-emerald-600 text-sm font-semibold hover:underline"
                >
                  Reset criteria
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {filteredPrograms.map((prog) => {
                  const isActive = prog.id === activeProgId;
                  const isTailored = getRecommendedProgramDetails()?.id === prog.id;
                  return (
                    <div
                      key={prog.id}
                      role="button"
                      tabIndex={0}
                      aria-selected={isActive}
                      aria-label={`Flagship Initiative: ${prog.name}. Click to view comprehensive details.`}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setActiveProgId(prog.id);
                          setEstimatorVisible(false);
                          document.getElementById('program-detail-matrix')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                        }
                      }}
                      onClick={() => {
                        setActiveProgId(prog.id);
                        setEstimatorVisible(false);
                        // Optional scroll to details smoothly
                        document.getElementById('program-detail-matrix')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      }}
                      className={`relative p-4 sm:p-5 rounded-xl border transition-all cursor-pointer flex flex-col justify-between group outline-none focus-visible:ring-4 focus-visible:ring-emerald-500/50 ${
                        isActive
                          ? 'bg-emerald-600 border-emerald-600 text-white shadow-md'
                          : 'bg-white border-slate-200 text-slate-800 hover:border-emerald-400 hover:shadow-sm'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-4">
                          <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${isActive ? 'bg-emerald-500 text-white' : 'bg-emerald-50 text-emerald-600'}`}>
                            {renderIcon(prog.iconName, "w-4 h-4")}
                          </div>
                          {isTailored && (
                            <span className={`inline-flex items-center gap-1 text-[9px] font-mono tracking-wider font-extrabold uppercase px-2 py-0.5 rounded-full ${
                              isActive ? 'bg-emerald-500/20 text-white border border-emerald-400/35' : 'bg-amber-500/10 text-amber-500 border border-amber-500/25'
                            }`}>
                              <LucideIcons.Sparkles className="w-2.5 h-2.5 text-amber-400 animate-pulse bg-transparent border-0 inline shrink-0" />
                              <span>Tailored</span>
                            </span>
                          )}
                        </div>
                        <h4 className="font-bold text-sm leading-tight mb-2 pr-4">{prog.name}</h4>
                        <div className="space-y-1.5 mt-4">
                          {prog.careerGoal && (
                            <span className={`block text-[10px] font-mono tracking-wider uppercase font-semibold ${isActive ? 'text-emerald-100' : 'text-slate-500'}`}>
                              • {prog.careerGoal}
                            </span>
                          )}
                          {prog.difficulty && (
                            <span className={`block text-[10px] font-mono tracking-wider uppercase font-semibold ${isActive ? 'text-emerald-100' : 'text-slate-500'}`}>
                              • {prog.difficulty}
                            </span>
                          )}
                          {prog.timeCommitment && (
                            <span className={`block text-[10px] font-mono tracking-wider uppercase font-semibold ${isActive ? 'text-emerald-100' : 'text-slate-500'}`}>
                              • {prog.timeCommitment}
                            </span>
                          )}
                        </div>
                      </div>
                      
                      {isActive && (
                        <div className="absolute top-4 right-4 animate-bounce pointer-events-none">
                          <LucideIcons.CheckCircle className="w-5 h-5 text-emerald-200" />
                        </div>
                      )}

                      {/* Quick Zoom Tool */}
                      <div className="mt-5 pt-4 border-t border-slate-200/50">
                        {bookingConfirmedFor === prog.id ? (
                          <div className="bg-emerald-50 text-emerald-700 rounded-lg p-3 text-center border border-emerald-100 shadow-sm" onClick={(e) => e.stopPropagation()}>
                            <LucideIcons.CheckCircle className="w-5 h-5 mx-auto mb-1 text-emerald-500" />
                            <p className="text-[10px] font-bold uppercase tracking-wider mb-2">Session Scheduled</p>
                            <div className="flex flex-col gap-2 justify-center">
                               <button onClick={(e) => { e.stopPropagation(); generateICS(prog); }} className="w-full text-[10px] uppercase tracking-wider font-bold bg-emerald-600 text-white px-2 py-1.5 rounded flex items-center justify-center gap-1.5 hover:bg-emerald-500 transition-colors">
                                 <LucideIcons.Calendar className="w-3.5 h-3.5" />
                                 Add to Calendar
                               </button>
                               <a onClick={(e) => e.stopPropagation()} href={`mailto:?subject=Zoom Session Confirmation: ${prog.name}&body=You are confirmed for a Zoom Session on ${bookedDate} at ${bookedTime}.`} className="w-full text-[10px] uppercase tracking-wider font-bold bg-emerald-100 text-emerald-800 px-2 py-1.5 rounded flex items-center justify-center gap-1.5 hover:bg-emerald-200 border border-emerald-200 transition-colors">
                                 <LucideIcons.Mail className="w-3.5 h-3.5" />
                                 Email Details
                               </a>
                            </div>
                          </div>
                        ) : bookingActiveFor === prog.id ? (
                          <div className="bg-slate-50 border border-slate-200 rounded-lg p-3" onClick={(e) => e.stopPropagation()}>
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1"><LucideIcons.Video className="w-3 h-3 text-emerald-500"/> Schedule Zoom</span>
                              <button onClick={() => setBookingActiveFor(null)} className="text-slate-400 hover:text-red-500">
                                <LucideIcons.X className="w-3.5 h-3.5" />
                              </button>
                            </div>
                            <div className="space-y-2">
                              <select 
                                value={selectedDate}
                                onChange={(e) => setSelectedDate(e.target.value)}
                                className="w-full bg-white border border-slate-300 text-slate-700 text-xs rounded-md px-2 py-1.5 outline-none focus:border-emerald-500"
                              >
                                <option value="" disabled>Select Date</option>
                                <option value="today">Today</option>
                                <option value="tomorrow">Tomorrow</option>
                                <option value="next-week">Next Week</option>
                              </select>
                              <select 
                                value={selectedTime}
                                onChange={(e) => setSelectedTime(e.target.value)}
                                className="w-full bg-white border border-slate-300 text-slate-700 text-xs rounded-md px-2 py-1.5 outline-none focus:border-emerald-500"
                              >
                                <option value="" disabled>Select Time</option>
                                <option value="09:00">09:00 AM (GMT)</option>
                                <option value="14:00">02:00 PM (GMT)</option>
                                <option value="18:00">06:00 PM (GMT)</option>
                              </select>
                              <button 
                                onClick={() => {
                                  if(selectedDate && selectedTime) {
                                    setBookedDate(selectedDate);
                                    setBookedTime(selectedTime);
                                    setBookingConfirmedFor(prog.id);
                                    setBookingActiveFor(null);
                                    setSelectedDate('');
                                    setSelectedTime('');
                                  }
                                }}
                                disabled={!selectedDate || !selectedTime}
                                className="w-full bg-emerald-600 disabled:opacity-50 hover:bg-emerald-500 text-white font-bold text-[10px] uppercase tracking-wider py-2 rounded-md transition-colors"
                              >
                                Confirm Slot
                              </button>
                            </div>
                          </div>
                        ) : (
                          <button 
                            onClick={(e) => {
                              e.stopPropagation();
                              setBookingActiveFor(prog.id);
                              setBookingConfirmedFor(null);
                            }}
                            className={`w-full flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-bold transition-colors border ${
                              isActive 
                                ? 'bg-emerald-500 text-white border-emerald-400 hover:bg-emerald-400' 
                                : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-emerald-50 hover:text-emerald-700 hover:border-emerald-200'
                            }`}
                          >
                            <LucideIcons.Video className="w-3.5 h-3.5" />
                            <span>Quick Zoom Session</span>
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Central detailed matrix */}
        <div id="program-detail-matrix" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch scroll-mt-24">
          
          {/* Main program description block */}
          <motion.div 
            key={activeProgram.id}
            initial={{ opacity: 0, scale: 0.985, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 120, damping: 18 }}
            className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xs flex flex-col justify-between"
          >
            <div className="space-y-6">
              
              {/* Program header info */}
              <div className="flex items-center gap-4 border-b border-slate-100 pb-4">
                <div className="w-12 h-12 bg-emerald-50 text-emerald-800 rounded-xl flex items-center justify-center shrink-0">
                  {renderIcon(activeProgram.iconName, "w-6 h-6 text-emerald-600")}
                </div>
                <div>
                  <h3 className="font-display font-extrabold text-xl text-slate-950">{activeProgram.name}</h3>
                  <p className="text-emerald-700 font-semibold text-xs mt-0.5 tracking-wide italic">{activeProgram.tagline}</p>
                </div>
              </div>

              {/* Core description */}
              <div className="space-y-4">
                <p className="text-slate-700 text-[13.5px] leading-relaxed">
                  {activeProgram.description}
                </p>

                {activeProgram.id === 'online-exam-tutoring' && (
                  <div className="mt-6 border border-slate-200 rounded-xl overflow-hidden shadow-sm bg-white">
                    <div className="flex items-center justify-center gap-2 bg-slate-900 text-emerald-400 text-[11px] font-bold font-mono tracking-widest uppercase p-3.5 border-b border-slate-700">
                      <LucideIcons.Video className="w-4 h-4 text-emerald-400" />
                      <span>Supported Global Examinations • Zoom Tutors Available</span>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-slate-200">
                      {[
                        { title: 'GMAT', imgSrc: 'https://logo.clearbit.com/mba.com', sub: 'Graduate Management Admission Test', desc: 'Focuses on critical thinking, business analytics, and executive reasoning. We provide tailored logic frameworks and mock simulators to achieve 700+ scores.', badgeColor: 'bg-black text-white', accentColor: 'border-b-4 border-lime-400' },
                        { title: 'ETS GRE', imgSrc: 'https://logo.clearbit.com/ets.org', sub: 'Graduate Record Examinations', desc: 'Master advanced quantitative reasoning and verbal metrics. Our pedagogic tutors drill specific ETS patterns for premium graduate admissions.', badgeColor: 'bg-white text-[#2a4e8d] border border-slate-300', accentColor: 'border-b-4 border-red-500' },
                        { title: 'ACCA', imgSrc: 'https://logo.clearbit.com/accaglobal.com', sub: 'Chartered Certified Accountants', desc: 'Step-by-step guidance through foundational and strategic professional level papers. Includes intense financial modeling and past-paper mastery.', badgeColor: 'bg-[#e5332c] text-white', accentColor: 'border-b-4 border-red-800' },
                        { title: 'CITN', imgSrc: 'https://citn.org/images/logo.png', sub: 'Chartered Institute of Taxation', desc: 'Detailed preparation for Nigerian taxation and fiscal policy exams. Led by certified industry practitioners with active regulatory insights.', badgeColor: 'bg-white text-[#298d36] border border-slate-300', accentColor: 'border-b-4 border-green-600' },
                        { title: 'Cambridge', imgSrc: 'https://logo.clearbit.com/cambridgeassessment.org.uk', sub: 'Assessment International Ed', desc: 'Advanced Level (AS/A-Level) coaching focusing on deep subject immersion, laboratory skills, and structured essay proficiency.', badgeColor: 'bg-white text-[#d52b1e] border border-slate-300', accentColor: 'border-b-4 border-orange-500' },
                        { title: 'IGCSE', imgSrc: '', fallbackText: 'IGCSE', sub: 'Secondary Education Certificate', desc: 'Globally recognized high school curriculum prep. Our interactive virtual classes make STEM and humanities accessible for fast learners.', badgeColor: 'bg-[#f47b20] text-white', accentColor: 'border-b-4 border-orange-700' },
                        { title: 'NECO', imgSrc: '', fallbackText: 'NECO', sub: 'National Examinations Council', desc: 'Comprehensive senior secondary coaching tailored to national syllabus parameters. Builds excellent results to guarantee domestic university admissions.', badgeColor: 'bg-white text-[#0a6c38] border border-slate-300', accentColor: 'border-b-4 border-[#e31b23]' },
                        { title: 'WAEC', imgSrc: '', fallbackText: 'WAEC', sub: 'West African Examinations Council', desc: 'Intensive standardized prep. We review historical trends and marking schemes to ensure students secure distinction grades across all core subjects.', badgeColor: 'bg-white text-[#022c68] border border-slate-300', accentColor: 'border-b-4 border-yellow-400' }
                      ].map((exam, i) => (
                        <div key={i} className="bg-slate-50 hover:bg-white transition-colors flex flex-col p-5 items-center text-center justify-between col-span-2 md:col-span-2 shadow-sm rounded-lg border border-slate-100">
                          <div className={`w-16 h-16 flex items-center justify-center font-extrabold text-[15px] tracking-tight py-2 uppercase shadow-sm ${exam.badgeColor} ${exam.accentColor} mb-4 rounded overflow-hidden`}>
                            {exam.imgSrc ? (
                              <img src={exam.imgSrc} alt={exam.title} className="w-full h-full object-contain bg-white" onError={(e) => { e.currentTarget.style.display='none'; e.currentTarget.nextElementSibling?.classList.remove('hidden'); }} />
                            ) : null}
                            <div className={exam.imgSrc ? "hidden" : "flex flex-col leading-[1] italic text-xs w-full h-full items-center justify-center"}>
                              {exam.fallbackText || exam.title}
                            </div>
                          </div>
                          <div>
                            <h5 className="font-bold text-slate-800 text-sm mb-1">{exam.title}</h5>
                            <p className="text-[10px] uppercase tracking-wider text-slate-500 font-bold mb-2">{exam.sub}</p>
                            <p className="text-xs text-slate-600 leading-relaxed max-w-xs mx-auto mb-4">{exam.desc}</p>
                          </div>
                          <div className="mt-auto pt-2 border-t border-emerald-100 w-full flex flex-col items-center gap-2">
                            <div className="flex items-center gap-1.5 text-emerald-700 px-2 py-1 rounded w-full justify-center">
                              <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                              <span className="text-[10px] font-bold font-mono tracking-wider uppercase">Zoom Tutor Available</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Micro operational specs */}
                <div className="grid grid-cols-2 gap-3 pt-2">
                  <div className="bg-slate-50 border border-slate-100 rounded-lg p-3">
                    <span className="text-[10px] uppercase font-bold tracking-wider text-slate-500 font-mono block">Estimated Cycle Duration</span>
                    <span className="font-semibold text-slate-800 text-xs mt-1 block">{activeProgram.duration}</span>
                  </div>
                  <div className="bg-slate-50 border border-slate-100 rounded-lg p-3">
                    <span className="text-[10px] uppercase font-bold tracking-wider text-slate-500 font-mono block">Target Core Audience</span>
                    <span className="font-semibold text-slate-855 text-xs mt-1 block truncate">{activeProgram.targetAudience}</span>
                  </div>
                </div>
              </div>

              {/* Curriculum pillars list */}
              <div className="space-y-3 pt-2">
                <h4 className="text-[10.5px] font-mono tracking-widest uppercase font-bold text-slate-400">Core Curriculum Areas</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {activeProgram.curriculumMajorPillars.map((pillar, index) => (
                    <div key={index} className="flex items-center gap-2 bg-slate-50/50 p-2 text-xs text-slate-800 rounded-md border border-slate-150-10">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                      <span className="font-medium">{pillar}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Benefits checklist */}
              <div className="space-y-3 pt-2">
                <h4 className="text-[10.5px] font-mono tracking-widest uppercase font-bold text-slate-400">Program Outcomes & Value</h4>
                <div className="space-y-2">
                  {activeProgram.keyBenefits.map((benefit, index) => (
                    <div key={index} className="flex items-start gap-2.5 text-xs text-slate-600">
                      <LucideIcons.CheckCircle className="w-4 h-4 text-emerald-650 shrink-0 mt-0.5" />
                      <span>{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Launch capacity estimator toggle */}
            <div className="border-t border-slate-100 mt-8 pt-5 flex flex-wrap gap-4 items-center justify-between">
              <div>
                <p className="text-[10.5px] font-mono text-slate-500 uppercase">Impact Metric Summary</p>
                <div className="flex items-baseline gap-1.5 mt-1 relative group/tooltip cursor-help z-10">
                  <span className="font-display font-black text-emerald-700 text-2xl">{activeProgram.impactMetric.value}</span>
                  <span className="text-xs text-slate-700 font-semibold border-b border-dashed border-slate-300 pb-0.5">{activeProgram.impactMetric.label}</span>
                  <LucideIcons.HelpCircle className="w-3.5 h-3.5 text-slate-400 self-center hover:text-emerald-600 transition-colors shrink-0" />
                  
                  {/* Metric calculation tooltip */}
                  <div className="absolute bottom-full left-0 mb-2 bg-slate-900 border border-slate-800 text-slate-200 text-[10.5px] font-normal leading-relaxed p-3 rounded-lg shadow-xl w-72 opacity-0 pointer-events-none group-hover/tooltip:opacity-100 group-hover/tooltip:pointer-events-auto transition-opacity duration-200 z-50">
                    <p className="font-bold text-emerald-400 text-[11px] mb-1 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-450" />
                      ACME Measurement Criteria
                    </p>
                    <p className="font-sans text-slate-350 leading-normal">{METRIC_EXPLANATIONS[activeProgram.id] || "Measured internally with direct quality monitoring and feedback verification."}</p>
                  </div>
                </div>
              </div>
              
              <div className="flex flex-wrap gap-2.5">
                <button
                  onClick={() => setIsVideoOpen(true)}
                  className="bg-emerald-650 bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs tracking-wider uppercase px-4.5 py-2.5 rounded-lg flex items-center gap-2 transition-all cursor-pointer shadow-md shadow-emerald-555 shadow-emerald-600/10 hover:shadow-emerald-600/25 active:translate-y-0.5 border border-emerald-500/20"
                >
                  <LucideIcons.Video className="w-4 h-4" />
                  <span>Watch Teaser Reel</span>
                </button>
                <button
                  onClick={() => setIsBrochureOpen(true)}
                  className="bg-amber-505 bg-amber-500 hover:bg-amber-600 text-slate-950 font-black text-xs tracking-wider uppercase px-4.5 py-2.5 id-btn-download-brochure rounded-lg flex items-center gap-2 transition-all cursor-pointer shadow-md shadow-amber-500/10 hover:shadow-amber-500/20 active:translate-y-0.5 border border-amber-400/20"
                >
                  <LucideIcons.FileText className="w-4 h-4" />
                  <span>Download PDF Brochure</span>
                </button>
                <button
                  onClick={() => setEstimatorVisible(!estimatorVisible)}
                  className="bg-slate-900 hover:bg-slate-850 text-white font-semibold text-xs tracking-wide px-4.5 py-2.5 rounded-lg flex items-center gap-2 transition-all cursor-pointer shadow-sm border border-slate-800"
                >
                  <LucideIcons.Cpu className="w-4 h-4 text-amber-500 animate-spin" />
                  <span>Cohort Optimizer</span>
                </button>
              </div>
            </div>

          </motion.div>

          {/* Interactive Capacity Estimator panel */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div className="bg-slate-900 text-white rounded-2xl p-6 sm:p-8 shadow-xl flex flex-col h-full justify-between relative overflow-hidden">
              {/* Graphic background */}
              <div className="absolute top-0 right-0 w-48 h-48 bg-emerald-500/5 rounded-full blur-2xl pointer-events-none" />

              <div>
                <div className="flex items-center gap-2 border-b border-slate-800 pb-3 mb-6">
                  <LucideIcons.Calendar className="w-5 h-5 text-emerald-400" />
                  <h4 className="font-display font-bold text-base text-slate-100">Interactive Cohort Optimizer</h4>
                </div>

                {/* Subtext info */}
                <p className="text-xs text-slate-400 mb-6 leading-relaxed">
                  Design a recommended instructional framework for your business or academic institution. Instantly calculate instructive contact periods, assessments, and mentorship support.
                </p>

                {/* Estimator inputs */}
                <div className="space-y-5">
                  
                  {/* Select Group parameters */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono tracking-wider uppercase text-slate-400 font-bold block">Participant Classification</label>
                    <div className="grid grid-cols-3 gap-2">
                      {(['individual', 'corporate-group', 'academic-cohort'] as const).map((type) => (
                        <button
                          key={type}
                          onClick={() => {
                            setParticipantType(type);
                            if (type === 'individual') setCohortSize(1);
                            else if (cohortSize === 1) setCohortSize(10);
                          }}
                          className={`px-1 py-2 rounded text-[10px] font-semibold uppercase tracking-wider text-center border transition-all cursor-pointer ${
                            participantType === type
                              ? 'bg-emerald-600/20 border-emerald-500 text-emerald-300'
                              : 'bg-slate-800 border-slate-700 text-slate-400 hover:text-white'
                          }`}
                        >
                          {type.split('-')[0]}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Cohort Size slider if standard group */}
                  {participantType !== 'individual' && (
                    <div className="space-y-1.5">
                      <div className="flex justify-between items-center text-[10px] font-mono tracking-wider uppercase text-slate-400">
                        <span>Cohort Group Size</span>
                        <span className="text-emerald-400 font-bold">{cohortSize} Candidate(s)</span>
                      </div>
                      <input
                        type="range"
                        min="2"
                        max="100"
                        value={cohortSize}
                        onChange={(e) => setCohortSize(Number(e.target.value))}
                        className="w-full h-1 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                      />
                    </div>
                  )}

                  {/* Study Speed Option */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono tracking-wider uppercase text-slate-400 font-bold block">Training Track Intensity</label>
                    <div className="grid grid-cols-3 gap-2">
                      {(['standard', 'accelerated', 'mastery'] as const).map((track) => (
                        <button
                          key={track}
                          onClick={() => setTrackIntensity(track)}
                          className={`px-1 py-1.5 rounded text-[10px] font-semibold uppercase tracking-wider text-center border transition-all cursor-pointer ${
                            trackIntensity === track
                              ? 'bg-emerald-600/20 border-emerald-500 text-emerald-300'
                              : 'bg-slate-800 border-slate-700 text-slate-400 hover:text-white'
                          }`}
                        >
                          {track}
                        </button>
                      ))}
                    </div>
                  </div>

                </div>
              </div>

              {/* Dynamic calculated Outputs section */}
              <div className="mt-8 border-t border-slate-800 pt-6 space-y-4">
                
                {/* Result metrics card */}
                <div className="bg-slate-850 p-4 rounded-xl border border-slate-800 grid grid-cols-3 gap-2 text-center">
                  <div>
                    <span className="block font-mono text-emerald-450 text-sm font-bold">{metrics.totalHours} hrs</span>
                    <span className="text-[8.5px] uppercase tracking-widest text-slate-500 font-mono">Instruction</span>
                  </div>
                  <div className="border-x border-slate-800">
                    <span className="block font-mono text-teal-400 text-sm font-bold">{metrics.mentorship} hrs</span>
                    <span className="text-[8.5px] uppercase tracking-widest text-slate-500 font-mono">Mentoring</span>
                  </div>
                  <div>
                    <span className="block font-mono text-amber-400 text-sm font-bold">{metrics.assessments} tests</span>
                    <span className="text-[8.5px] uppercase tracking-widest text-slate-500 font-mono">Diagnostics</span>
                  </div>
                </div>

                <div className="space-y-1">
                  <p className="text-[10.5px] italic text-slate-450">
                    Calculated for: <span className="text-white font-bold">{activeProgram.name}</span>
                  </p>
                  <p className="text-[9.5px] text-slate-500">
                    *Our Operations team uses these calculations to customize corporate proposals and study curricula templates.
                  </p>
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={exportCalculationToInquiry}
                  className={`w-full font-bold text-xs uppercase tracking-wider py-3 rounded-lg flex items-center justify-center gap-2.5 transition-all shadow-md cursor-pointer ${
                    isSyncSuccess
                      ? 'bg-emerald-400 text-emerald-950 shadow-emerald-400/50 scale-[1.02]'
                      : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-emerald-600/20 hover:shadow-emerald-500/30'
                  }`}
                >
                  {isSyncSuccess ? (
                    <>
                      <LucideIcons.CheckCircle className="w-4 h-4 text-emerald-900" />
                      <span>Pre-Registration Initialized...</span>
                    </>
                  ) : (
                    <>
                      <LucideIcons.Send className="w-3.5 h-3.5" />
                      <span>Pre-Register & Sync to Portal</span>
                    </>
                  )}
                </motion.button>
              </div>

            </div>
          </div>

        </div>

      </div>

      {/* Flagship Detailed PDF Brochure Modal Overlay */}
      <PrintableBrochure 
        programId={activeProgram.id} 
        isOpen={isBrochureOpen} 
        onClose={() => setIsBrochureOpen(false)} 
      />

      {/* Cinematic Program Teaser Trailer Modal Overlay */}
      <AnimatePresence>
        {isVideoOpen && (
          <div className="fixed inset-0 z-55 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsVideoOpen(false)}
              className="fixed inset-0 bg-slate-950/90 backdrop-blur-md cursor-pointer"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 30 }}
              className="relative w-full max-w-3xl bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl z-20 p-5 space-y-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-center border-b border-slate-850 pb-3">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="font-mono text-[9px] text-emerald-400 font-extrabold tracking-widest uppercase">ACME PROGRAM IN-DEPTH REEL</span>
                </div>
                <button
                  onClick={() => setIsVideoOpen(false)}
                  className="text-slate-400 hover:text-white bg-slate-800/80 hover:bg-slate-800 px-3 py-1.5 rounded-lg text-[10.5px] font-semibold border border-slate-700/50 transition-colors cursor-pointer"
                >
                  Close Theater
                </button>
              </div>

              {(programTeaserMap[activeProgram.id] || programTeaserMap['future-leaders']) && (
                <VideoPlayer
                  id={`teaser-player-${activeProgram.id}`}
                  src={(programTeaserMap[activeProgram.id] || programTeaserMap['future-leaders']).src}
                  title={(programTeaserMap[activeProgram.id] || programTeaserMap['future-leaders']).title}
                  subtitle={(programTeaserMap[activeProgram.id] || programTeaserMap['future-leaders']).subtitle}
                  autoplay={true}
                  loop={true}
                  transcript={(programTeaserMap[activeProgram.id] || programTeaserMap['future-leaders']).transcript}
                />
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
