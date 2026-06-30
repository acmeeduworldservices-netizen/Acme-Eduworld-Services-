/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  LineChart as LucideLineChart, 
  Calendar, 
  Clock, 
  Target, 
  Sparkles, 
  TrendingUp, 
  Plus, 
  X, 
  Download, 
  CheckSquare, 
  Square,
  BookmarkCheck, 
  FileText, 
  ChevronRight, 
  RotateCcw,
  BookOpen,
  Settings,
  Flame,
  Award,
  PlusCircle,
  HelpCircle,
  Trash2,
  ListTodo
} from 'lucide-react';
import {
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  Cell
} from 'recharts';

interface CbtPerformanceAnalyticsProps {
  overallHistory: Record<string, { totalPassed: number; totalAttempted: number; lastScore: number }>;
  onBack?: () => void;
  studentId?: string;
}

interface StudyWeek {
  week: string;
  focus: string;
  milestones: string[];
  estimatedHours: number;
}

interface StudyPlanResponse {
  advice: string;
  timeline: StudyWeek[];
}

export default function CbtPerformanceAnalytics({ 
  overallHistory, 
  onBack,
  studentId = 'Admin' 
}: CbtPerformanceAnalyticsProps) {
  
  const [activeTab, setActiveTab] = useState<'analytics' | 'study_plan'>('analytics');
  
  // Study Planner input states
  const [targetExam, setTargetExam] = useState<string>('JAMB');
  const [targetScore, setTargetScore] = useState<string>('320/400');
  const [availableHours, setAvailableHours] = useState<number>(15);
  const [weeksRemaining, setWeeksRemaining] = useState<number>(6);
  const [weakSubjectGroup, setWeakSubjectGroup] = useState<string>('Mathematics');

  // Study plan retrieval/loading states
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [studyPlan, setStudyPlan] = useState<StudyPlanResponse | null>(() => {
    const savedPlan = localStorage.getItem(`acme_study_plan_${studentId}`);
    return savedPlan ? JSON.parse(savedPlan) : null;
  });
  const [checkedMilestones, setCheckedMilestones] = useState<Record<string, boolean>>(() => {
    const savedChecked = localStorage.getItem(`acme_checked_milestones_${studentId}`);
    return savedChecked ? JSON.parse(savedChecked) : {};
  });
  
  // Custom checklist items added by the user
  const [customTasks, setCustomTasks] = useState<{ id: string; text: string; completed: boolean }[]>(() => {
    const savedCustom = localStorage.getItem(`acme_custom_tasks_${studentId}`);
    return savedCustom ? JSON.parse(savedCustom) : [];
  });
  const [newCustomTaskText, setNewCustomTaskText] = useState<string>('');

  // Persist checked milestones whenever they change
  useEffect(() => {
    localStorage.setItem(`acme_checked_milestones_${studentId}`, JSON.stringify(checkedMilestones));
  }, [checkedMilestones, studentId]);

  // Persist custom tasks
  useEffect(() => {
    localStorage.setItem(`acme_custom_tasks_${studentId}`, JSON.stringify(customTasks));
  }, [customTasks, studentId]);

  // Calculate diagnostic summaries based on the overallHistory passed from CBT Test
  const calculateOverviewStats = () => {
    let totalQuestionsAttempted = 0;
    let totalQuestionsPassed = 0;
    let attemptedSubjectsCount = 0;
    const scoresArray: { name: string; score: number }[] = [];

    Object.entries(overallHistory).forEach(([subject, stats]) => {
      totalQuestionsAttempted += stats.totalAttempted;
      totalQuestionsPassed += stats.totalPassed;
      if (stats.totalAttempted > 0) {
        attemptedSubjectsCount++;
        const avg = Math.round((stats.totalPassed / stats.totalAttempted) * 100);
        scoresArray.push({ name: subject, score: avg });
      } else if (stats.lastScore > 0) {
        attemptedSubjectsCount++;
        scoresArray.push({ name: subject, score: stats.lastScore });
      }
    });

    // Default mock additions for nice visual experience if student hasn't completed many tests
    const finalAttemptedQuestions = totalQuestionsAttempted || 400;
    const finalPassedQuestions = totalQuestionsPassed || 306;
    const accuracy = Math.round((finalPassedQuestions / finalAttemptedQuestions) * 100);

    // Isolate strengths vs weaknesses
    let weakestSubject = 'Biology';
    let weakestScore = 100;
    let strongestSubject = 'ICT';
    let strongestScore = 0;

    if (scoresArray.length > 0) {
      scoresArray.forEach(s => {
        if (s.score < weakestScore) {
          weakestScore = s.score;
          weakestSubject = s.name;
        }
        if (s.score > strongestScore) {
          strongestScore = s.score;
          strongestSubject = s.name;
        }
      });
    } else {
      // Fallback defaults from the initial state
      weakestSubject = 'Physics';
      strongestSubject = 'ICT';
    }

    return {
      totalAttempted: finalAttemptedQuestions,
      totalPassed: finalPassedQuestions,
      accuracy,
      weakestSubject,
      strongestSubject,
      streak: 5 // Default practice streak
    };
  };

  const overviewStats = calculateOverviewStats();

  // Radar chart formatting
  const getRadarData = () => {
    return Object.entries(overallHistory).map(([subject, stats]) => {
      const averagePercent = stats.totalAttempted > 0 
        ? Math.round((stats.totalPassed / stats.totalAttempted) * 100) 
        : stats.lastScore || 45; // default fallback for clean rendering
      return {
        subject: subject.slice(0, 15), // slice to keep labels compact
        Mastery: averagePercent,
        fullMark: 100
      };
    });
  };

  // Static mock data for session history (practice scores trajectory over time)
  const sessionHistoryData = [
    { session: 'Session 1', score: 55, target: 80 },
    { session: 'Session 2', score: 62, target: 80 },
    { session: 'Session 3', score: 68, target: 80 },
    { session: 'Session 4', score: 65, target: 80 },
    { session: 'Session 5', score: 74, target: 80 },
    { session: 'Session 6', score: 71, target: 80 },
    { session: 'Session 7', score: 78, target: 80 },
  ];

  // Specific subtopic breakdowns for display
  const subtopicData: Record<string, { name: string; score: number }[]> = {
    'Mathematics': [
      { name: 'Algebra & Sequences', score: 78 },
      { name: 'Geometry & Trigonometry', score: 60 },
      { name: 'Calculus & Analysis', score: 52 },
      { name: 'Probability & Stats', score: 84 }
    ],
    'Use of English': [
      { name: 'Grammar & Concord', score: 85 },
      { name: 'Lexis & Idioms', score: 72 },
      { name: 'Comprehension & Syntax', score: 90 }
    ],
    'Economics': [
      { name: 'Microeconomics', score: 80 },
      { name: 'Macroeconomics', score: 74 },
      { name: 'International Trade', score: 62 }
    ],
    'Financial Accounting': [
      { name: 'Financial Statements', score: 68 },
      { name: 'Valuations & Adjustments', score: 58 },
      { name: 'Double Entry & Theory', score: 82 }
    ]
  };

  // Handle generation of the personalized AI Study plan
  const handleGenerateStudyPlan = async () => {
    try {
      setIsGenerating(true);
      const res = await fetch('/api/generate-study-plan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          targetExam,
          targetScore,
          weakSubjects: weakSubjectGroup,
          availableHours,
          weeksRemaining
        })
      });

      if (!res.ok) {
        throw new Error('Failed to reach Gemini planner engine.');
      }

      const data = await res.json() as StudyPlanResponse;
      setStudyPlan(data);
      // Save it
      localStorage.setItem(`acme_study_plan_${studentId}`, JSON.stringify(data));
      // Reset checklist state for new assignments
      setCheckedMilestones({});
      localStorage.removeItem(`acme_checked_milestones_${studentId}`);
    } catch (error) {
      console.error(error);
      alert('Error formulating study blueprint. Please verify your internet connection or Gemini credentials.');
    } finally {
      setIsGenerating(false);
    }
  };

  // Toggle checklist milestones
  const toggleMilestone = (key: string) => {
    setCheckedMilestones(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  // Custom Tasks Handlers
  const handleAddCustomTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCustomTaskText.trim()) return;
    const newTask = {
      id: `task-${Date.now()}`,
      text: newCustomTaskText.trim(),
      completed: false
    };
    setCustomTasks(prev => [...prev, newTask]);
    setNewCustomTaskText('');
  };

  const toggleCustomTask = (id: string) => {
    setCustomTasks(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteCustomTask = (id: string) => {
    setCustomTasks(prev => prev.filter(t => t.id !== id));
  };

  // Trigger print view or export plan
  const handleExportPlan = () => {
    if (!studyPlan) return;
    const output = `ACME STUDY PLAN PLANNER REPORT - ${studentId.toUpperCase()}\n` +
                   `Target Exam: ${targetExam} / Target Score Goal: ${targetScore}\n` +
                   `Preparation Horizon: ${weeksRemaining} Weeks (${availableHours} hrs/week)\n` +
                   `Core Weakness Group: ${weakSubjectGroup}\n\n` +
                   `=======================================================\n` +
                   `STUDY ADVICE:\n${studyPlan.advice}\n` +
                   `=======================================================\n\n` +
                   studyPlan.timeline.map((item, wIdx) => {
                     return `[${item.week}]\n` +
                            `Focus Area: ${item.focus}\n` +
                            `Recommended Intensity: ${item.estimatedHours} Hours\n` +
                            `Milestones To Accomplish:\n` +
                            item.milestones.map((m, mIdx) => {
                              const checked = checkedMilestones[`${wIdx}-${mIdx}`] ? '[X]' : '[ ]';
                              return `  ${checked} ${m}`;
                            }).join('\n') + `\n`;
                   }).join('\n');
    
    const element = document.createElement("a");
    const file = new Blob([output], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = `ACME_CBT_StudyPlan_${studentId}.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm relatve overflow-hidden">
      
      {/* Decorative colored glow bar */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-teal-500 via-emerald-500 to-emerald-600" />

      {/* HEADER SECTION */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-100 mb-8">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-50 text-emerald-800 text-xs font-bold uppercase tracking-wider rounded-lg border border-emerald-100 font-mono">
            <TrendingUp className="w-3.5 h-3.5 text-emerald-600" />
            <span>Academic Performance Studio</span>
          </div>
          <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-900 tracking-tight leading-none">
            CBT Analytics &amp; Adaptive Study Planner
          </h1>
          <p className="text-slate-500 text-sm font-medium">
            Diagnose syllabus mastery, isolate weak subject units, and construct intelligent studying milestones.
          </p>
        </div>

        {onBack && (
          <button
            onClick={onBack}
            className="self-start md:self-auto px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs font-mono tracking-wider uppercase rounded-xl transition-colors cursor-pointer flex items-center gap-1.5 border border-slate-200"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>BACK TO ASSESSMENT</span>
          </button>
        )}
      </div>

      {/* METRICS OVERVIEW BAR */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
        {[
          { label: "Questions Solved", value: overviewStats.totalAttempted, color: "text-slate-900" },
          { label: "CBT Accuracy", value: `${overviewStats.accuracy}%`, color: "text-emerald-600" },
          { label: "Practice Streak", value: `${overviewStats.streak} Days`, color: "text-amber-600", icon: Flame },
          { label: "Strong Subject", value: overviewStats.strongestSubject, color: "text-blue-600", size: "text-[11.5px] font-black" },
          { label: "Weak Subtopic Gap", value: overviewStats.weakestSubject, color: "text-rose-600", size: "text-[11.5px] font-black" },
        ].map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div key={i} className="bg-slate-50 border border-slate-200 rounded-2xl p-4 flex flex-col justify-between">
              <span className="text-[10px] text-slate-450 uppercase font-mono tracking-widest block font-bold">{stat.label}</span>
              <div className="flex items-center gap-1.5 mt-2">
                {Icon && <Icon className="w-4 h-4 text-amber-500 shrink-0" />}
                <p className={`${stat.size || 'text-xl font-black'} tracking-tight leading-none ${stat.color} truncate max-w-full`}>
                  {stat.value}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* TAB SWITCHES */}
      <div className="flex border-b border-slate-200 mb-8 p-1 bg-slate-50 rounded-xl max-w-md">
        <button
          onClick={() => setActiveTab('analytics')}
          className={`flex-1 py-2.5 text-xs font-bold font-mono tracking-wider uppercase rounded-lg transition-all ${
            activeTab === 'analytics'
              ? 'bg-white text-slate-900 shadow-sm border border-slate-200/50'
              : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          Performance Dashboard
        </button>
        <button
          onClick={() => setActiveTab('study_plan')}
          className={`flex-1 py-2.5 text-xs font-bold font-mono tracking-wider uppercase rounded-lg transition-all flex items-center justify-center gap-1.5 ${
            activeTab === 'study_plan'
              ? 'bg-white text-slate-900 shadow-sm border border-slate-200/50'
              : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5 text-emerald-500 animate-pulse" />
          <span>AI Study Planner</span>
        </button>
      </div>

      {/* CONTENT SECTIONS */}
      <AnimatePresence mode="wait">
        
        {/* TAB 1: VISUAL ANALYTICS DASHBOARD */}
        {activeTab === 'analytics' && (
          <motion.div
            key="analytics-tab"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-8"
          >
            {/* Visual Charts Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              
              {/* Radar Mastery Map */}
              <div className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex flex-col justify-between min-h-[380px]">
                <div className="mb-4">
                  <h3 className="font-display font-extrabold text-sm uppercase tracking-wide text-slate-900 flex items-center gap-2">
                    <Award className="w-4 h-4 text-emerald-500" />
                    <span>Syllabus Subject Mastery Index</span>
                  </h3>
                  <p className="text-[11px] text-slate-500 mt-0.5">Comprehensive diagnostic comparison across core ACME exam departments.</p>
                </div>

                <div className="w-full h-72">
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart cx="50%" cy="50%" outerRadius="75%" data={getRadarData()}>
                      <PolarGrid stroke="#f1f5f9" />
                      <PolarAngleAxis dataKey="subject" stroke="#64748b" fontSize={10} fontFamily='JetBrains Mono' />
                      <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="#cbd5e1" fontSize={9} />
                      <Radar name="Mastery %" dataKey="Mastery" stroke="#10b981" fill="#10b981" fillOpacity={0.15} />
                      <Tooltip 
                        contentStyle={{ fontSize: 11, fontFamily: 'JetBrains Mono', borderRadius: 8, border: '1px solid #e2e8f0' }}
                      />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Practice Progression Trajectory */}
              <div className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex flex-col justify-between min-h-[380px]">
                <div className="mb-4">
                  <h3 className="font-display font-extrabold text-sm uppercase tracking-wide text-slate-900 flex items-center gap-2">
                    <LucideLineChart className="w-4 h-4 text-emerald-500" />
                    <span>CBT Target Trajectory</span>
                  </h3>
                  <p className="text-[11px] text-slate-500 mt-0.5 font-medium">Trajectory of practice marks against ideal benchmark index (80%).</p>
                </div>

                <div className="w-full h-72">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={sessionHistoryData}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                      <XAxis dataKey="session" stroke="#94a3b8" fontSize={9} fontFamily='JetBrains Mono' />
                      <YAxis stroke="#94a3b8" fontSize={9} domain={[0, 100]} fontFamily='JetBrains Mono' />
                      <Tooltip 
                        contentStyle={{ fontSize: 11, fontFamily: 'JetBrains Mono', borderRadius: 8, border: '1px solid #e2e8f0' }} 
                      />
                      <Legend verticalAlign="top" height={36} iconSize={8} wrapperStyle={{ fontSize: 10, fontFamily: 'JetBrains Mono' }} />
                      <Bar name="Your Score" dataKey="score" fill="#4f46e5" radius={[4, 4, 0, 0]} barSize={26}>
                        {sessionHistoryData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.score >= 70 ? '#10b981' : entry.score >= 50 ? '#4f46e5' : '#f43f5e'} />
                        ))}
                      </Bar>
                      <Bar name="Target Goal" dataKey="target" fill="#94a3b8" strokeDasharray="3 3" fillOpacity={0.1} barSize={10} radius={[2, 2, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

            </div>

            {/* Isolated Academic Gaps & Weakness Diagnosis */}
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6">
              <div className="mb-5">
                <span className="text-[10px] font-mono tracking-widest uppercase font-bold text-slate-500">Syllabus Breakdown Tracker</span>
                <h3 className="font-display font-black text-slate-950 text-base mt-0.5">Isolate Academic Subtopic Gaps</h3>
                <p className="text-xs text-slate-500">Review detailed diagnostic breakdown across fundamental target topics based on mock responses.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {Object.entries(subtopicData).map(([majorSubject, topics]) => {
                  return (
                    <div key={majorSubject} className="bg-white border border-slate-150 rounded-xl p-4.5 space-y-3 shadow-inner">
                      <span className="text-[10px] font-mono font-bold text-slate-500 block uppercase border-b border-slate-100 pb-1">{majorSubject}</span>
                      <div className="space-y-3 pt-1">
                        {topics.map((t, idx) => {
                          const getsWarning = t.score < 65;
                          return (
                            <div key={idx} className="space-y-1">
                              <div className="flex justify-between items-center text-[11px] font-medium text-slate-700">
                                <span className="truncate pr-1 font-semibold">{t.name}</span>
                                <span className={`font-mono font-bold ${getsWarning ? 'text-rose-600' : 'text-emerald-600'}`}>{t.score}%</span>
                              </div>
                              <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                                <div 
                                  className={`h-full rounded-full transition-all duration-500 ${getsWarning ? 'bg-rose-500' : 'bg-emerald-500'}`} 
                                  style={{ width: `${t.score}%` }} 
                                />
                              </div>
                              {getsWarning && (
                                <span className="text-[9px] font-mono text-rose-500 block font-semibold leading-none pt-0.5">⚠️ Requires Priority Revision</span>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Action Card Call to plan study */}
            <div className="p-6 bg-gradient-to-r from-emerald-50 to-emerald-50/40 border border-emerald-150 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="space-y-1 text-center sm:text-left">
                <h4 className="font-display font-extrabold text-sm text-emerald-900 uppercase">Ready to formulate a systematic study plan?</h4>
                <p className="text-xs text-emerald-800 max-w-xl font-medium">Use our built-in AI Planner to create a personalized multi-week timeline. It takes into account your diagnostic gaps, target exams, and available time automatically.</p>
              </div>
              <button
                onClick={() => setActiveTab('study_plan')}
                className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-750 text-white text-xs font-mono font-black tracking-widest uppercase rounded-xl shadow-md transition-all cursor-pointer select-none shrink-0"
              >
                Launch AI Planner NOW
              </button>
            </div>

          </motion.div>
        )}

        {/* TAB 2: PERSONALIZED STUDY PLANNER */}
        {activeTab === 'study_plan' && (
          <motion.div
            key="study-plan-tab"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8"
          >
            
            {/* COLUMN 1: PLAN CONFIGURATION BLOCK */}
            <div className="lg:col-span-4 bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-5">
              <div>
                <span className="text-[9.5px] font-mono font-bold tracking-widest uppercase text-slate-500">Parameters Setup</span>
                <h3 className="font-display font-extrabold text-slate-900 text-sm uppercase">Optimize Revision Matrix</h3>
                <p className="text-[10.5px] text-slate-450 mt-0.5">Parameters configured here tailor your week-by-week calendar checklist.</p>
              </div>

              {/* Target Exam */}
              <div className="space-y-1">
                <label className="block text-[9.5px] font-mono font-bold text-slate-650 uppercase tracking-widest font-black">Target Examination</label>
                <select
                  value={targetExam}
                  onChange={(e) => setTargetExam(e.target.value)}
                  className="w-full bg-white border border-slate-200 rounded-lg py-1.5 px-2.5 text-xs text-slate-800 focus:outline-none focus:border-emerald-500 font-bold"
                >
                  <option value="JAMB">JAMB (UTME) exam</option>
                  <option value="WAEC">WAEC West African Senior School Cert</option>
                  <option value="ACCA">ACCA Professional Accountancy board</option>
                  <option value="GMAT">GMAT Graduate business admission</option>
                  <option value="GRE">GRE Graduate admission testing</option>
                  <option value="NECO">NECO Examination Board</option>
                  <option value="ICT-Cert">ICT Digital Skills certification</option>
                </select>
              </div>

              {/* Target Goals Score */}
              <div className="space-y-1">
                <label className="block text-[9.5px] font-mono font-bold text-slate-650 uppercase tracking-widest font-black">Target Goal Score</label>
                <input
                  type="text"
                  value={targetScore}
                  onChange={(e) => setTargetScore(e.target.value)}
                  placeholder="e.g. 320/400, or 80%"
                  className="w-full bg-white border border-slate-200 rounded-lg py-1.5 px-3 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-emerald-500 font-mono"
                />
              </div>

              {/* Focus Weakness Subject */}
              <div className="space-y-1">
                <label className="block text-[9.5px] font-mono font-bold text-slate-655 uppercase tracking-widest">Focus / Focus Subject Area</label>
                <select
                  value={weakSubjectGroup}
                  onChange={(e) => setWeakSubjectGroup(e.target.value)}
                  className="w-full bg-white border border-slate-200 rounded-lg py-1.5 px-2.5 text-xs text-slate-800 focus:outline-none focus:border-emerald-500 font-bold"
                >
                  <option value="Mathematics">Mathematics (Calculus/Algebra/Statistics)</option>
                  <option value="Use of English">Use of English (Grammar/Lexis/Comprehension)</option>
                  <option value="Economics">Economics (Micro/Macroeconomics)</option>
                  <option value="Financial Accounting">Financial Accounting (Statements/Double entry)</option>
                  <option value="Physics">Physics (Mechanics/Optics/Electronics)</option>
                  <option value="Chemistry">Chemistry (Organic/Stoichiometry)</option>
                  <option value="Biology">Biology (Genetics/Ecology)</option>
                </select>
              </div>

              {/* Study Hours/Week */}
              <div className="space-y-1">
                <div className="flex justify-between items-center text-[9.5px] font-mono font-bold text-slate-650 uppercase tracking-widest select-none">
                  <span>Weekly Study Allowance</span>
                  <span className="text-emerald-600 font-bold">{availableHours} Hrs/Week</span>
                </div>
                <input
                  type="range"
                  min="4"
                  max="40"
                  value={availableHours}
                  onChange={(e) => setAvailableHours(parseInt(e.target.value))}
                  className="w-full h-1 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-505"
                />
                <span className="text-[9px] text-slate-400 block font-semibold leading-relaxed">Allocate study bandwidth for mock trials + theory review.</span>
              </div>

              {/* Prep Weeks Left */}
              <div className="space-y-1">
                <div className="flex justify-between items-center text-[9.5px] font-mono font-bold text-slate-650 uppercase tracking-widest select-none">
                  <span>Time-To-Test Horizon</span>
                  <span className="text-emerald-600 font-bold">{weeksRemaining} Weeks Left</span>
                </div>
                <input
                  type="range"
                  min="2"
                  max="12"
                  value={weeksRemaining}
                  onChange={(e) => setWeeksRemaining(parseInt(e.target.value))}
                  className="w-full h-1 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                />
              </div>

              {/* Submit trigger button */}
              <button
                onClick={handleGenerateStudyPlan}
                disabled={isGenerating}
                className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-mono font-black text-xs tracking-wider uppercase rounded-xl transition-all shadow-md cursor-pointer flex items-center justify-center gap-2 select-none"
              >
                {isGenerating ? (
                  <>
                    <span className="w-3.5 h-3.5 rounded-full border-2 border-white/20 border-t-white animate-spin shrink-0" />
                    <span>FORMULATING STUDY MAP...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 text-amber-300 animate-pulse" />
                    <span>CONSTRUCT STUDY TIMELINE</span>
                  </>
                )}
              </button>

              <div className="border-t border-slate-200/60 pt-4">
                <h4 className="text-[10px] font-mono font-bold text-slate-450 uppercase tracking-widest block mb-2.5">
                  Local Personalized Calendar
                </h4>
                {/* Custom task adding layout */}
                <form onSubmit={handleAddCustomTask} className="flex gap-2">
                  <input
                    type="text"
                    value={newCustomTaskText}
                    onChange={(e) => setNewCustomTaskText(e.target.value)}
                    placeholder="Add personal study focus card..."
                    className="flex-1 bg-white border border-slate-200 rounded-lg py-1.5 px-2.5 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-emerald-500"
                  />
                  <button
                    type="submit"
                    className="p-1 px-2.5 bg-slate-900 border border-slate-900 hover:bg-slate-800 text-white text-xs rounded-lg transition-colors cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </form>

                {/* List custom tasks */}
                <div className="space-y-1.5 mt-3 max-h-36 overflow-y-auto pr-1">
                  {customTasks.length === 0 ? (
                    <span className="text-[10px] text-slate-400 block font-medium">No custom tasks added. Mark daily targets!</span>
                  ) : (
                    customTasks.map((t) => (
                      <div key={t.id} className="flex justify-between items-center bg-white p-2 rounded-lg border border-slate-150 gap-2">
                        <button
                          type="button"
                          onClick={() => toggleCustomTask(t.id)}
                          className="flex items-start gap-1.5 text-left text-[11px] font-medium leading-relaxed"
                        >
                          {t.completed ? (
                            <CheckSquare className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                          ) : (
                            <Square className="w-3.5 h-3.5 text-slate-300 shrink-0 mt-0.5" />
                          )}
                          <span className={t.completed ? 'line-through text-slate-400' : 'text-slate-700 font-semibold'}>
                            {t.text}
                          </span>
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteCustomTask(t.id)}
                          className="text-slate-400 hover:text-rose-500 transition-colors"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>

            {/* COLUMN 2: DRAW THE RESULTING STUDY PLAN ROADMAP */}
            <div className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex flex-col justify-between min-h-[500px]">
              
              <AnimatePresence mode="wait">
                {studyPlan ? (
                  <motion.div
                    key="study-plan-details"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-6"
                  >
                    
                    {/* Top action details */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
                      <div>
                        <span className="text-[9.5px] font-mono tracking-widest text-[#6c7482] uppercase font-bold">Generated Academic Guideline</span>
                        <h3 className="font-display font-extrabold text-[#111827] text-base">Customized Syllabus Timeline</h3>
                      </div>
                      
                      <div className="flex gap-2">
                        <button
                          onClick={handleExportPlan}
                          className="px-4 py-2 bg-slate-900 border border-slate-900 hover:bg-slate-800 text-white rounded-lg text-xs font-mono font-bold tracking-wider uppercase transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          <Download className="w-3.5 h-3.5 text-emerald-400" />
                          <span>Export Blueprint</span>
                        </button>
                        <button
                          onClick={() => {
                            if (confirm('Are you sure you want to delete and reset your generated study plan?')) {
                              setStudyPlan(null);
                              localStorage.removeItem(`acme_study_plan_${studentId}`);
                              setCheckedMilestones({});
                              localStorage.removeItem(`acme_checked_milestones_${studentId}`);
                            }
                          }}
                          className="p-2 border border-slate-200 text-slate-405 hover:border-slate-350 hover:text-rose-500 rounded-lg transition-colors cursor-pointer"
                          title="Reset study plan"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    {/* AI Advisory Coach Zone */}
                    <div className="p-4 bg-emerald-50/50 border border-emerald-150 rounded-2xl space-y-2 relative overflow-hidden">
                      <div className="absolute top-0 right-0 p-1 px-2.5 bg-emerald-100 text-[8.5px] font-mono tracking-widest text-emerald-700 uppercase font-black rounded-bl-xl border-l border-b border-emerald-150">
                        Advisor Desk
                      </div>

                      <div className="flex gap-2.5 items-start">
                        <div className="w-7 h-7 rounded-lg bg-emerald-100 flex items-center justify-center text-emerald-600 shrink-0">
                          <Sparkles className="w-4 h-4 text-emerald-600" />
                        </div>
                        <div className="space-y-1">
                          <h4 className="text-xs font-black text-emerald-950 uppercase tracking-wide">AI Counselor Diagnostic Advice</h4>
                          <p className="text-xs text-slate-700 leading-relaxed font-semibold">
                            "{studyPlan.advice}"
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* STUDY TIMELINE WEEKS ACCORDION STACK */}
                    <div className="space-y-4">
                      {studyPlan.timeline.map((weekItem, wIdx) => {
                        return (
                          <div 
                            key={wIdx} 
                            className="bg-slate-50 border border-slate-200/80 rounded-xl p-4.5 space-y-3.5 hover:border-emerald-200 transition-colors duration-150"
                          >
                            <div className="flex justify-between items-start gap-4">
                              <div className="space-y-0.5">
                                <span className="text-[10px] text-emerald-600 font-mono font-extrabold uppercase bg-emerald-50 border border-emerald-100 px-2 py-0.5 rounded">
                                  {weekItem.week.split(":")[0] || `Week ${wIdx + 1}`}
                                </span>
                                <h4 className="font-display font-extrabold text-[#111827] text-sm pt-1 uppercase">
                                  {weekItem.week.slice(weekItem.week.indexOf(":") + 1).trim() || weekItem.week}
                                </h4>
                              </div>

                              <div className="text-right shrink-0">
                                <span className="text-[9.5px] font-mono font-bold text-slate-450 uppercase tracking-widest block font-bold leading-none">Intensity</span>
                                <span className="text-xs font-mono font-black text-slate-800">{weekItem.estimatedHours} Hours</span>
                              </div>
                            </div>

                            <p className="text-xs text-slate-600 font-semibold bg-white p-2.5 rounded-lg border border-slate-100">
                              <span className="text-[9.5px] font-mono uppercase text-slate-450 block font-bold mb-1">Weekly Topic Target Focus:</span>
                              {weekItem.focus}
                            </p>

                            {/* Milestone Tasks */}
                            <div className="space-y-2.5">
                              <span className="text-[9.5px] font-mono uppercase text-slate-450 block font-bold leading-none">Required Action Milestones:</span>
                              
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                                {weekItem.milestones.map((milestone, mIdx) => {
                                  const key = `${wIdx}-${mIdx}`;
                                  const isDone = !!checkedMilestones[key];
                                  return (
                                    <button
                                      key={mIdx}
                                      onClick={() => toggleMilestone(key)}
                                      className={`text-left p-3 rounded-lg border text-xs flex gap-2.5 items-start transition-all cursor-pointer select-none group ${
                                        isDone 
                                          ? 'bg-emerald-50/40 border-emerald-250 text-slate-400' 
                                          : 'bg-white hover:bg-slate-50 border-slate-200 text-slate-650'
                                      }`}
                                    >
                                      <div className="mt-0.5 shrink-0">
                                        {isDone ? (
                                          <CheckSquare className="w-4 h-4 text-emerald-500" />
                                        ) : (
                                          <Square className="w-4 h-4 text-slate-300 group-hover:text-emerald-500" />
                                        )}
                                      </div>
                                      <span className={`font-semibold leading-relaxed ${isDone ? 'line-through' : ''}`}>
                                        {milestone}
                                      </span>
                                    </button>
                                  );
                                })}
                              </div>
                            </div>

                          </div>
                        );
                      })}
                    </div>

                    <div className="text-center pt-2 text-[10px] font-mono text-slate-450 font-medium">
                      Study blueprint automatically calibrated to help bypass bottlenecks under system supervision &copy; 2026 ACME.
                    </div>

                  </motion.div>
                ) : (
                  <motion.div
                    key="study-plan-blank"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex-1 flex flex-col items-center justify-center p-8 text-center space-y-6"
                  >
                    <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center border border-emerald-100 shadow-inner">
                      <ListTodo className="w-8 h-8 text-emerald-500 animate-[bounce_2s_infinite]" />
                    </div>

                    <div className="space-y-2 max-w-sm">
                      <h3 className="font-display font-extrabold text-[#111827] text-base uppercase">Formulate Your AI Study Blueprints</h3>
                      <p className="text-xs text-slate-500 leading-relaxed font-medium">
                        Input your examination specifics, weekly target hours, and remaining study duration in the configuration panel, then click "Construct Study Timeline" to build your detailed week-by-week guide.
                      </p>
                    </div>

                    {/* Pre-populated templates click shortcuts */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-md pt-2">
                      <button
                        onClick={() => {
                          setTargetExam('JAMB');
                          setTargetScore('330/400');
                          setWeakSubjectGroup('Mathematics');
                          setAvailableHours(18);
                          setWeeksRemaining(8);
                          triggerToastAlert();
                        }}
                        className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-left space-y-1 hover:border-emerald-400 transition-colors pointer-cursor cursor-pointer"
                      >
                        <h4 className="text-[10px] font-mono font-bold text-slate-900 flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                          <span>JAMB Science Priority</span>
                        </h4>
                        <p className="text-[10px] text-slate-500 leading-relaxed font-medium">Auto-populates to 8 weeks, 18 hrs revision prioritizing Mathematics diagnostic gaps.</p>
                      </button>

                      <button
                        onClick={() => {
                          setTargetExam('ACCA');
                          setTargetScore('Pass Certificate');
                          setWeakSubjectGroup('Financial Accounting');
                          setAvailableHours(20);
                          setWeeksRemaining(10);
                          triggerToastAlert();
                        }}
                        className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-left space-y-1 hover:border-emerald-400 transition-colors pointer-cursor cursor-pointer"
                      >
                        <h4 className="text-[10px] font-mono font-bold text-slate-900 flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 bg-emerald-600" />
                          <span>ACCA Finance Roadmap</span>
                        </h4>
                        <p className="text-[10px] text-slate-500 leading-relaxed font-medium">Auto-populates to 10 weeks of intense bookkeeping and ledgers practice.</p>
                      </button>
                    </div>

                  </motion.div>
                )}
              </AnimatePresence>

            </div>

          </motion.div>
        )}

      </AnimatePresence>

    </div>
  );

  function triggerToastAlert() {
    // Dynamic temporary feedback alert
    const parentNode = document.getElementById('cbt-online-prep-suite');
    if (parentNode) {
      const banner = document.createElement('div');
      banner.className = "fixed bottom-10 right-10 z-50 bg-slate-900 text-white text-xs py-2 px-4 rounded-xl border border-emerald-500 shadow-md font-mono";
      banner.innerText = "Configured template! Click Construct Study Timeline now.";
      document.body.appendChild(banner);
      setTimeout(() => banner.style.opacity = '0', 2500);
      setTimeout(() => document.body.removeChild(banner), 3000);
    }
  }
}
