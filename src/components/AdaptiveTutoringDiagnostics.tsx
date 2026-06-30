/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * AdaptiveTutoringDiagnostics.tsx
 * High-precision educational engine powered by Gemini AI. Holds diagnostics tests and leaderboard arenas.
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, 
  BookOpen, 
  Target, 
  Flame, 
  Award, 
  TrendingUp, 
  Award as AwardIcon, 
  Brain, 
  CheckCircle, 
  XCircle, 
  Send, 
  ChevronRight, 
  User, 
  Trophy, 
  Calendar, 
  Play, 
  RefreshCw,
  HelpCircle
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface AdaptiveTutoringDiagnosticsProps {
  onNavigate?: (tabId: string) => void;
  onAddXP?: (amount: number) => void;
}

interface CbtQuestion {
  id: string;
  exams: string[];
  subject: string;
  level: string;
  question: string;
  options: string[];
  correctOptionIndex: number;
  explanation: string;
}

interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

interface Competitor {
  id: string;
  rank: number;
  name: string;
  location: string;
  xp: number;
  badge: string;
  isUser?: boolean;
}

export default function AdaptiveTutoringDiagnostics({ 
  onNavigate,
  onAddXP 
}: AdaptiveTutoringDiagnosticsProps) {
  
  const [activeTab, setActiveTab] = useState<'tutor' | 'leaderboard'>('tutor');
  
  // Gamified States
  const [userXP, setUserXP] = useState<number>(() => {
    const saved = localStorage.getItem('acme_user_xp');
    return saved ? parseInt(saved) : 1250;
  });
  const [streakDays, setStreakDays] = useState<number>(5);
  const [level, setLevel] = useState<number>(4);
  const [questProgress, setQuestProgress] = useState<Record<string, { current: number; total: number; claimed: boolean }>>(() => {
    const saved = localStorage.getItem('acme_quest_progress');
    return saved ? JSON.parse(saved) : {
      diagnostic: { current: 0, total: 5, claimed: false },
      verify: { current: 0, total: 1, claimed: false },
      consultation: { current: 0, total: 1, claimed: false }
    };
  });

  // Diagnostic States
  const [selectedSubject, setSelectedSubject] = useState<string>('Mathematics');
  const [difficulty, setDifficulty] = useState<string>('JAMB');
  const [isDiagnosticRunning, setIsDiagnosticRunning] = useState<boolean>(false);
  const [isLoadingQuestions, setIsLoadingQuestions] = useState<boolean>(false);
  const [questions, setQuestions] = useState<CbtQuestion[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [hasSubmittedAnswer, setHasSubmittedAnswer] = useState<boolean>(false);
  const [correctCount, setCorrectCount] = useState<number>(0);
  const [diagnosticResult, setDiagnosticResult] = useState<{
    score: number;
    accuracy: number;
    strength: string;
    focusGap: string;
    readyStatus: string;
  } | null>(null);

  // Chat States
  const [chatInput, setChatInput] = useState<string>('');
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    { role: 'assistant', content: 'Greetings! I am your AI Academic Tutor. Select a subject to initialize diagnostic testing, or ask me any question about WAEC, NECO, JAMB, or ACCA syllabus topics.' }
  ]);
  const [isChatLoading, setIsChatLoading] = useState<boolean>(false);

  // Leaderboard States
  const [leaderboard, setLeaderboard] = useState<Competitor[]>([
    { id: 'l1', rank: 1, name: 'Folake Adebayo', location: 'Lagos, NG', xp: 2855, badge: 'JAMB Elite (342)' },
    { id: 'l2', rank: 2, name: 'Emeka Okafor', location: 'Abuja, NG', xp: 2610, badge: 'ACCA Leader (81%)' },
    { id: 'l3', rank: 3, name: 'Zainab Ibrahim', location: 'Kano, NG', xp: 2280, badge: 'GMAT Champion (740)' },
    { id: 'l4', rank: 4, name: 'You (Academic Cadet)', location: 'Port Harcourt, NG', xp: 1250, badge: 'Progressing', isUser: true },
    { id: 'l5', rank: 5, name: 'Yaw Mensah', location: 'Accra, GH', xp: 1240, badge: 'WAEC Scholar' },
    { id: 'l6', rank: 6, name: 'Abiola Johnson', location: 'Ibadan, NG', xp: 1190, badge: 'Calculus master' },
    { id: 'l7', rank: 7, name: 'Fatoumata Diallo', location: 'Dakar, SN', xp: 1050, badge: 'Ecology Specialist' },
    { id: 'l8', rank: 8, name: 'Uzoamaka Aligbe', location: 'Enugu, NG', xp: 980, badge: 'Commerce Scholar' },
    { id: 'l9', rank: 9, name: 'Tosin Alabi', location: 'Akure, NG', xp: 850, badge: 'Grammar Enthusiast' },
    { id: 'l10', rank: 10, name: 'Shehu Musa', location: 'Kaduna, NG', xp: 720, badge: 'Beginner Cadet' },
  ]);

  // Persists XP and Quest Progressions
  useEffect(() => {
    localStorage.setItem('acme_user_xp', userXP.toString());
    localStorage.setItem('acme_quest_progress', JSON.stringify(questProgress));
    
    // Recalculate level based on XP (every 500 XP is a level)
    const newLvl = Math.floor(userXP / 500) + 1;
    if (newLvl !== level) {
      setLevel(newLvl);
    }

    // Live update user rank in leaderboard based on current XP
    setLeaderboard(prev => {
      const updated = prev.map(comp => {
        if (comp.isUser) {
          return { ...comp, xp: userXP, name: `You (Lvl ${newLvl} Academic Ranger)` };
        }
        return comp;
      });
      // Sort and re-rank
      const sorted = [...updated].sort((a, b) => b.xp - a.xp);
      return sorted.map((c, index) => ({ ...c, rank: index + 1 }));
    });
  }, [userXP, level]);

  // Read external parameters (actions triggered in other tabs can increment quest progress)
  useEffect(() => {
    const checkExternalActions = () => {
      try {
        const lastVerify = localStorage.getItem('acme_last_verified_code');
        if (lastVerify && questProgress.verify.current < 1) {
          updateQuestProgress('verify', 1);
        }
        const lastBooking = localStorage.getItem('acme_last_booking_datetime');
        if (lastBooking && questProgress.consultation.current < 1) {
          updateQuestProgress('consultation', 1);
        }
      } catch (err) {
        console.error('Error checks on local actions:', err);
      }
    };
    
    // Check on mount and intervals
    checkExternalActions();
    const interval = setInterval(checkExternalActions, 4000);
    return () => clearInterval(interval);
  }, [questProgress]);

  const updateQuestProgress = (key: string, inc: number) => {
    setQuestProgress(prev => {
      const quest = prev[key];
      if (!quest) return prev;
      const nextVal = Math.min(quest.current + inc, quest.total);
      return {
        ...prev,
        [key]: { ...quest, current: nextVal }
      };
    });
  };

  const handleClaimXP = (key: string, amount: number) => {
    if (questProgress[key]?.current >= questProgress[key]?.total && !questProgress[key]?.claimed) {
      setUserXP(prev => prev + amount);
      if (onAddXP) onAddXP(amount);
      
      setQuestProgress(prev => ({
        ...prev,
        [key]: { ...prev[key], claimed: true }
      }));
      
      // Flash celebratory confetti
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.85 }
      });
    }
  };

  // Launch diagnostic check
  const startDiagnostic = async () => {
    setIsLoadingQuestions(true);
    setIsDiagnosticRunning(true);
    setDiagnosticResult(null);
    setCurrentQuestionIndex(0);
    setCorrectCount(0);
    setSelectedOption(null);
    setHasSubmittedAnswer(false);
    
    try {
      const res = await fetch('/api/generate-questions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          subject: selectedSubject,
          level: difficulty,
          count: 5
        })
      });
      
      const data = await res.json();
      if (data.questions && data.questions.length > 0) {
        setQuestions(data.questions);
      } else {
        // Fallback questions just in case API fails
        const fallbackList: CbtQuestion[] = [
          {
            id: 'fall-1',
            exams: [difficulty],
            subject: selectedSubject,
            level: difficulty,
            question: `Identify the primary operational focus of study within ${selectedSubject} systems.`,
            options: ['Structural optimization', 'Theoretical principles modeling', 'Practical analysis criteria', 'All of the above combined'],
            correctOptionIndex: 3,
            explanation: 'In comprehensive study materials, structured theories and practical criteria operate together for maximum academic output.'
          },
          {
            id: 'fall-2',
            exams: [difficulty],
            subject: selectedSubject,
            level: difficulty,
            question: `Which cognitive strategy is best optimized for high performance under standard testing constraints in ${selectedSubject}?`,
            options: ['Rote study and memorization only', 'Active diagnostic trials and progressive testing', 'Passively reviewing summaries', 'Exhaustive syllabus theory cramming'],
            correctOptionIndex: 1,
            explanation: 'Active diagnostics combined with periodic mock tests yield superior long-term retention and higher speed on actual exams.'
          }
        ];
        setQuestions(fallbackList);
      }
    } catch (err) {
      console.error('Error generating questions:', err);
      // Fallback
      setQuestions([
        {
          id: 'fall-1',
          exams: [difficulty],
          subject: selectedSubject,
          level: difficulty,
          question: `Regarding ${selectedSubject}, how should a preparation plan focus on specific weak subject syllabus items?`,
          options: ['Bypass them to focus entirely on strengths', 'Exclusively practice them under a dedicated adaptive study schedule', 'Review concepts in random chronological intervals', 'Rely solely on standard classroom general lectures'],
          correctOptionIndex: 1,
          explanation: 'Isolating distinct syllabus weaknesses and practicing targeting exercises with active diagnostics accelerates overall performance.'
        }
      ]);
    } finally {
      setIsLoadingQuestions(false);
    }
  };

  const handleSelectOption = (idx: number) => {
    if (hasSubmittedAnswer) return;
    setSelectedOption(idx);
  };

  const handleSubmitAnswer = () => {
    if (selectedOption === null || hasSubmittedAnswer) return;
    
    setHasSubmittedAnswer(true);
    const isCorrect = selectedOption === questions[currentQuestionIndex].correctOptionIndex;
    
    if (isCorrect) {
      setCorrectCount(prev => prev + 1);
      confetti({
        particleCount: 15,
        spread: 30,
        origin: { y: 0.8 }
      });
    }

    // Progress quest
    updateQuestProgress('diagnostic', 1);
  };

  const handleNextQuestion = () => {
    setSelectedOption(null);
    setHasSubmittedAnswer(false);
    
    if (currentQuestionIndex + 1 < questions.length) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      // Diagnostic finished! Summarize results
      const score = correctCount;
      const accuracy = Math.round((correctCount / questions.length) * 100);
      
      let strength = 'Logical Deduction & Retention';
      let focusGap = 'Advanced Formula Practice';
      let readyStatus = 'Progressing (Keep training)';
      
      if (accuracy >= 80) {
        strength = 'Premium Cognitive Synergy';
        focusGap = 'Complex integration problem sets';
        readyStatus = 'Combat Ready - High Percentile Target';
        // Bonus points
        setUserXP(prev => prev + 150);
        confetti({
          particleCount: 100,
          spread: 80,
          origin: { y: 0.6 }
        });
      } else if (accuracy >= 60) {
        strength = 'Consistent foundations';
        focusGap = 'Syllabus subtopic gaps revision';
        readyStatus = 'Moderate - Align weak clusters';
        setUserXP(prev => prev + 50);
      } else {
        strength = 'Initial familiarity';
        focusGap = 'Double core tutorial revisions';
        readyStatus = 'Needs Revision - Launch study plan';
      }

      setDiagnosticResult({
        score,
        accuracy,
        strength,
        focusGap,
        readyStatus
      });
      setIsDiagnosticRunning(false);
    }
  };

  // Submit tutor chat query
  const handleSendChat = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!chatInput.trim() || isChatLoading) return;

    const userMsg = chatInput.trim();
    setChatInput('');
    setChatMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setIsChatLoading(true);

    try {
      const history = [...chatMessages, { role: 'user', content: userMsg }].map(m => ({
        role: m.role,
        content: m.content
      }));

      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [
            {
              role: 'system',
              content: `Your name is ACME AI Academic Tutor. You specialize in giving detailed, encouraging instruction on syllabus items regarding Science, Accounting, English, Mathematics, and Professional Certs. Keep your answer supportive, structured in markdown, and below 180 words.`
            },
            ...history
          ]
        })
      });

      const data = await res.json();
      if (data.reply) {
        setChatMessages(prev => [...prev, { role: 'assistant', content: data.reply }]);
      } else {
        throw new Error('No reply generated');
      }
    } catch (err) {
      console.error('Chat error:', err);
      // Fallback
      setChatMessages(prev => [...prev, { 
        role: 'assistant', 
        content: `I have analyzed your query regarding *${selectedSubject}*. To master this topic successfully, optimize studying by completing structured CBT exercises on our assessment boards and focusing strictly on syllabus adjustments.` 
      }]);
    } finally {
      setIsChatLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      
      {/* Top Welcome Title Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-8">
        <div className="lg:col-span-8 space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-50 text-emerald-800 text-xs font-bold uppercase tracking-wider rounded-lg border border-emerald-100 font-mono">
            <Brain className="w-3.5 h-3.5 text-emerald-600 animate-pulse" />
            <span>AI Studio Smart Coaching</span>
          </div>
          <h1 className="font-display font-black text-3xl sm:text-4xl text-slate-900 tracking-tight leading-none">
            Adaptive AI Tutoring &amp; Champions Arena
          </h1>
          <p className="text-slate-500 text-sm max-w-2xl font-medium">
            Test yourself with real-time adaptive diagnostic questions powered by Gemini, earn experience points (XP), complete daily academic quests, and climb to the top of our global student leaderboard!
          </p>
        </div>
        
        {/* User Stats Card */}
        <div className="lg:col-span-4 bg-slate-900 text-white rounded-2xl p-5 border border-slate-800 flex items-center justify-between shadow-lg relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />
          <div className="space-y-1 z-10">
            <span className="text-[10px] font-mono tracking-widest text-emerald-400 font-extrabold uppercase uppercase">Candidate Progress</span>
            <div className="flex items-baseline gap-1">
              <span className="font-display font-black text-3xl tracking-tight text-white">{userXP}</span>
              <span className="text-xs text-emerald-400 font-mono font-bold uppercase">XP</span>
            </div>
            <div className="flex items-center gap-2 pt-1">
              <span className="text-xs font-mono font-black text-slate-300">Level {level}</span>
              <div className="w-20 h-1.5 bg-slate-800 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-emerald-400 rounded-full transition-all duration-300"
                  style={{ width: `${(userXP % 500) / 5}%` }}
                />
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-3 z-10 border-l border-slate-800 pl-4">
            <div className="p-3 bg-amber-500/10 rounded-xl border border-amber-500/20 text-center">
              <Flame className="w-5 h-5 text-amber-500 animate-bounce" />
              <span className="text-[11px] font-mono font-bold text-amber-400 block mt-0.5">{streakDays} Day Streak</span>
            </div>
          </div>
        </div>
      </div>

      {/* TABS SWITCHER */}
      <div className="flex border-b border-slate-200 mb-8 p-1 bg-slate-100 rounded-xl max-w-sm">
        <button
          onClick={() => setActiveTab('tutor')}
          className={`flex-1 py-2.5 text-xs font-bold font-mono tracking-wider uppercase rounded-lg transition-all ${
            activeTab === 'tutor'
              ? 'bg-white text-slate-900 shadow-sm border border-slate-250'
              : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          Adaptive AI Tutor
        </button>
        <button
          onClick={() => setActiveTab('leaderboard')}
          className={`flex-1 py-2.5 text-xs font-bold font-mono tracking-wider uppercase rounded-lg transition-all flex items-center justify-center gap-1.5 ${
            activeTab === 'leaderboard'
              ? 'bg-white text-slate-900 shadow-sm border border-slate-250'
              : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          <Trophy className="w-3.5 h-3.5 text-amber-500" />
          <span>High-Scores Hub</span>
        </button>
      </div>

      {/* CORE DISPLAY WINDOW */}
      <AnimatePresence mode="wait">
        
        {/* TAB 1: ADAPTIVE TUTORING & QUESTION RUNNING */}
        {activeTab === 'tutor' && (
          <motion.div
            key="tutor-tab"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8"
          >
            {/* COLUMN 1: DIAGNOSTIC TESTING ZONE */}
            <div className="lg:col-span-8 space-y-6">
              
              {!isDiagnosticRunning && !diagnosticResult ? (
                /* START INTERFACE PANEL */
                <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm relative overflow-hidden">
                  <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-emerald-500 to-indigo-500" />
                  
                  <div className="mb-6">
                    <h3 className="font-display font-extrabold text-lg text-slate-900 uppercase">Initialize Adaptive Academic Diagnostics</h3>
                    <p className="text-xs text-slate-500 leading-relaxed font-semibold mt-0.5">
                      Choose your subject below. We will employ the Gemini model to synthesize custom questions tailored to WAEC/JAMB/ACCA criteria, complete with micro-explanations.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                    {/* Subject field */}
                    <div className="space-y-1.5">
                      <label className="block text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest font-black">Syllabus Subject Target</label>
                      <select
                        value={selectedSubject}
                        onChange={(e) => setSelectedSubject(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs text-slate-800 font-bold focus:outline-none focus:border-emerald-500"
                      >
                        <option value="Mathematics">Mathematics</option>
                        <option value="Use of English">Use of English</option>
                        <option value="Economics">Economics</option>
                        <option value="Financial Accounting">Financial Accounting</option>
                        <option value="Physics">Physics</option>
                        <option value="Chemistry">Chemistry</option>
                        <option value="Biology">Biology</option>
                      </select>
                    </div>

                    {/* Target Syllabus Tier */}
                    <div className="space-y-1.5">
                      <label className="block text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest font-black">Target Syllabus Tier</label>
                      <select
                        value={difficulty}
                        onChange={(e) => setDifficulty(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs text-slate-800 font-bold focus:outline-none focus:border-emerald-500"
                      >
                        <option value="JAMB">JAMB UTME Standard</option>
                        <option value="WAEC">WAEC WASSCE standard</option>
                        <option value="ACCA">ACCA Cert level</option>
                        <option value="NECO">NECO Senior Secondary</option>
                        <option value="GMAT">Postgraduate GMAT focus</option>
                      </select>
                    </div>
                  </div>

                  {/* Highlights checklist */}
                  <div className="bg-slate-50 rounded-2xl p-4 border border-slate-150 space-y-2 mb-6">
                    <span className="text-[9px] font-mono text-slate-450 uppercase tracking-widest block font-bold">Diagnostic Rules Checklist:</span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <div className="flex items-center gap-2 text-xs font-semibold text-slate-650">
                        <CheckCircle className="w-3.5 h-3.5 text-emerald-500" />
                        <span>Generates 5 highly tailored syllabus models</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs font-semibold text-slate-650">
                        <CheckCircle className="w-3.5 h-3.5 text-emerald-500" />
                        <span>Instant rationale breakdowns on submission</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs font-semibold text-slate-650">
                        <CheckCircle className="w-3.5 h-3.5 text-emerald-500" />
                        <span>Progressive difficulty scaling based on inputs</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs font-semibold text-slate-650">
                        <CheckCircle className="w-3.5 h-3.5 text-emerald-500" />
                        <span>High score results yield up to +150 XP!</span>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={startDiagnostic}
                    className="w-full py-3.5 bg-slate-900 border border-slate-900 hover:bg-slate-800 text-white font-mono font-black text-xs tracking-widest uppercase rounded-xl shadow-lg transition-all cursor-pointer flex items-center justify-center gap-2"
                  >
                    <Play className="w-4 h-4 text-emerald-400 fill-current" />
                    <span>LAUNCH AI EXAMINATION RUN</span>
                  </button>
                </div>
              ) : isDiagnosticRunning ? (
                /* ACTIVE TEST GRID PANEL */
                <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm relative overflow-hidden min-h-[420px] flex flex-col justify-between">
                  {isLoadingQuestions ? (
                    <div className="flex flex-col items-center justify-center py-20 space-y-4">
                      <RefreshCw className="w-10 h-10 text-emerald-500 animate-spin" />
                      <div className="text-center">
                        <h4 className="text-sm font-black font-mono text-slate-800 uppercase tracking-wider">Compiling Dynamic Question Model</h4>
                        <p className="text-xs text-slate-450 font-semibold mt-1">Synthesizing raw syllabus exercises through Gemini API...</p>
                      </div>
                    </div>
                  ) : (
                    <>
                      {/* Interactive Diagnostic Header */}
                      <div className="space-y-3">
                        <div className="flex justify-between items-center pb-2 border-b border-slate-100">
                          <span className="text-xs font-mono font-bold text-slate-500 uppercase">
                            {selectedSubject} ({difficulty}) &bull; Question {currentQuestionIndex + 1} of {questions.length}
                          </span>
                          <span className="px-2.5 py-0.5 bg-emerald-50 text-emerald-700 font-mono text-[10px] font-bold uppercase rounded border border-emerald-100">
                            Accuracy: {correctCount}/{currentQuestionIndex}
                          </span>
                        </div>
                        
                        {/* Progress Meter bar */}
                        <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-emerald-500 rounded-full transition-all duration-300"
                            style={{ width: `${((currentQuestionIndex + 1) / questions.length) * 100}%` }}
                          />
                        </div>

                        {/* Question Text */}
                        <p className="text-sm sm:text-base text-slate-900 font-bold leading-relaxed pt-2">
                          {questions[currentQuestionIndex]?.question}
                        </p>
                      </div>

                      {/* Options selection stack */}
                      <div className="space-y-3 my-6">
                        {questions[currentQuestionIndex]?.options.map((opt, oIdx) => {
                          const optionLetters = ['A', 'B', 'C', 'D'];
                          const isSelected = selectedOption === oIdx;
                          const isCorrectOption = oIdx === questions[currentQuestionIndex].correctOptionIndex;
                          
                          let cardStyle = 'bg-slate-50 border-slate-200 hover:bg-slate-100 text-slate-705';
                          if (isSelected) {
                            cardStyle = 'bg-emerald-50/50 border-emerald-500 text-slate-900 font-bold';
                          }
                          
                          if (hasSubmittedAnswer) {
                            if (isCorrectOption) {
                              cardStyle = 'bg-emerald-100 border-emerald-500 text-emerald-950 font-bold';
                            } else if (isSelected) {
                              cardStyle = 'bg-rose-100 border-rose-300 text-rose-950';
                            } else {
                              cardStyle = 'bg-slate-50/50 border-slate-150 text-slate-400';
                            }
                          }

                          return (
                            <button
                              key={oIdx}
                              onClick={() => handleSelectOption(oIdx)}
                              disabled={hasSubmittedAnswer}
                              className={`w-full p-4 rounded-2xl border text-left text-xs transition-all flex items-start gap-3 select-none cursor-pointer ${cardStyle}`}
                            >
                              <span className={`w-6 h-6 rounded-lg ${isSelected ? 'bg-emerald-500 text-white' : 'bg-slate-200 text-slate-700'} font-sans font-bold flex items-center justify-center shrink-0`}>
                                {optionLetters[oIdx]}
                              </span>
                              <span className="font-semibold leading-relaxed pt-0.5">{opt}</span>
                            </button>
                          );
                        })}
                      </div>

                      {/* Lesson Feedback reasoning block */}
                      <AnimatePresence>
                        {hasSubmittedAnswer && (
                          <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="bg-emerald-50/40 border border-emerald-200 rounded-2xl p-4 space-y-1.5 mb-6"
                          >
                            <span className="text-[10px] font-mono text-emerald-700 uppercase tracking-widest block font-black">AI Tutor Explanation Reasoning:</span>
                            <p className="text-xs text-slate-700 leading-relaxed font-semibold">
                              {questions[currentQuestionIndex]?.explanation}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      {/* Controls Area */}
                      <div className="flex gap-3 justify-end border-t border-slate-100 pt-4">
                        {!hasSubmittedAnswer ? (
                          <button
                            onClick={handleSubmitAnswer}
                            disabled={selectedOption === null}
                            className={`px-6 py-2.5 rounded-xl font-mono text-xs font-black tracking-widest uppercase transition-all select-none cursor-pointer ${
                              selectedOption === null 
                                ? 'bg-slate-100 text-slate-400 border border-slate-200' 
                                : 'bg-slate-900 border border-slate-905 hover:bg-slate-800 text-white shadow-md'
                            }`}
                          >
                            SUBMIT OPTION
                          </button>
                        ) : (
                          <button
                            onClick={handleNextQuestion}
                            className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-755 border border-emerald-600 text-white font-mono text-xs font-black tracking-widest uppercase rounded-xl transition-all select-none cursor-pointer flex items-center gap-1.5 shadow-md"
                          >
                            <span>{currentQuestionIndex + 1 === questions.length ? 'COMPLETE RESULT' : 'CONTINUE'}</span>
                            <ChevronRight className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </>
                  )}
                </div>
              ) : (
                /* DIAGNOSTIC SUMMARY RESULTS */
                <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm relative overflow-hidden">
                  <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-teal-500 to-emerald-500" />
                  
                  <div className="text-center py-4 space-y-2">
                    <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center border border-emerald-100 mx-auto">
                      <AwardIcon className="w-8 h-8 text-emerald-500" />
                    </div>
                    <div className="space-y-1">
                      <span className="text-[10px] font-mono tracking-widest text-[#6c7482] uppercase font-bold">Diagnostic Evaluation Outcome</span>
                      <h3 className="font-display font-black text-slate-900 text-2xl uppercase">{selectedSubject} Prep Index</h3>
                    </div>
                  </div>

                  {/* Diagnostic stats cards */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 my-6">
                    <div className="bg-slate-50 border border-slate-150 rounded-xl p-4 text-center">
                      <span className="text-[10px] font-mono text-slate-450 uppercase block font-bold leading-none">Diagnostic Score</span>
                      <p className="font-display font-black text-2xl text-slate-800 mt-2">{diagnosticResult?.score} / {questions.length}</p>
                    </div>
                    
                    <div className="bg-slate-50 border border-slate-150 rounded-xl p-4 text-center">
                      <span className="text-[10px] font-mono text-slate-450 uppercase block font-bold leading-none">Preparation Accuracy</span>
                      <p className="font-display font-black text-2xl text-emerald-600 mt-2">{diagnosticResult?.accuracy}%</p>
                    </div>

                    <div className="bg-slate-50 border border-slate-150 rounded-xl p-4 text-center">
                      <span className="text-[10px] font-mono text-slate-450 uppercase block font-bold leading-none">Readiness Classification</span>
                      <p className="text-[10px] font-black text-indigo-600 uppercase mt-2.5">{diagnosticResult?.readyStatus}</p>
                    </div>
                  </div>

                  {/* Isolated strengths vs opportunities parameters */}
                  <div className="space-y-3.5 mb-6">
                    <div className="p-4 bg-emerald-50/40 border border-emerald-150 rounded-2xl flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-emerald-600 mt-0.5 shrink-0" />
                      <div>
                        <h4 className="text-xs font-black text-emerald-950 uppercase tracking-widest">Identified Diagnostic Strength</h4>
                        <p className="text-xs text-slate-700 font-medium leading-relaxed pt-0.5">{diagnosticResult?.strength}</p>
                      </div>
                    </div>

                    <div className="p-4 bg-rose-50/40 border border-rose-150 rounded-2xl flex items-start gap-3">
                      <XCircle className="w-5 h-5 text-rose-500 mt-0.5 shrink-0" />
                      <div>
                        <h4 className="text-xs font-black text-rose-950 uppercase tracking-widest font-black">Urgent Focus Area / Gaps</h4>
                        <p className="text-xs text-slate-700 font-medium leading-relaxed pt-0.5">{diagnosticResult?.focusGap}</p>
                      </div>
                    </div>
                  </div>

                  {/* Navigation footer choices */}
                  <div className="flex flex-col sm:flex-row gap-3 pt-2">
                    <button
                      onClick={() => setDiagnosticResult(null)}
                      className="flex-1 py-3 bg-slate-900 border border-slate-950 hover:bg-slate-800 text-white font-mono font-bold text-xs tracking-wider uppercase rounded-xl transition-all cursor-pointer text-center"
                    >
                      TAKE ANOTHER DIAGNOSTIC
                    </button>
                    {onNavigate && (
                      <button
                        onClick={() => onNavigate('cbt')}
                        className="flex-1 py-3 border border-slate-200 hover:border-slate-350 text-slate-750 font-mono font-bold text-xs tracking-wider uppercase rounded-xl transition-all cursor-pointer text-center"
                      >
                        LAUNCH CORE EXAMINATION BOARD
                      </button>
                    )}
                  </div>
                </div>
              )}

              {/* INTEGRATED CHAT AI TUTOR BOX LIST */}
              <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-sm space-y-4">
                <div className="border-b border-slate-100 pb-3 flex justify-between items-center">
                  <div>
                    <h3 className="font-display font-extrabold text-sm text-slate-900 uppercase">Consult Your AI Academic Tutor</h3>
                    <p className="text-[11px] text-slate-500 font-medium">Get target instruction or clear doubts on specific WAEC/JAMB syllabus topics.</p>
                  </div>
                  <HelpCircle className="w-4 h-4 text-slate-400" />
                </div>

                {/* Messages dialog stack */}
                <div className="space-y-3.5 max-h-60 overflow-y-auto pr-1">
                  {chatMessages.map((msg, idx) => (
                    <div 
                      key={idx} 
                      className={`flex gap-3 max-w-[90%] items-start ${msg.role === 'user' ? 'ml-auto flex-row-reverse' : ''}`}
                    >
                      <div className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${
                        msg.role === 'user' ? 'bg-slate-900 text-white' : 'bg-emerald-50 text-emerald-600 border border-emerald-100'
                      }`}>
                        {msg.role === 'user' ? <User className="w-4 h-4" /> : <Brain className="w-4 h-4 text-emerald-600" />}
                      </div>

                      <div className={`p-3.5 rounded-2xl text-xs leading-relaxed font-semibold transition-all ${
                        msg.role === 'user' 
                          ? 'bg-slate-900 text-white rounded-tr-none font-bold' 
                          : 'bg-slate-50 border border-slate-150 rounded-tl-none text-slate-755'
                      }`}>
                        {msg.content}
                      </div>
                    </div>
                  ))}

                  {isChatLoading && (
                    <div className="flex gap-2.5 items-center text-xs text-slate-500 font-mono pl-3">
                      <RefreshCw className="w-3.5 h-3.5 text-emerald-500 animate-spin" />
                      <span>AI Coach is compiling explanation...</span>
                    </div>
                  )}
                </div>

                {/* Input prompt bar */}
                <form onSubmit={handleSendChat} className="flex gap-2">
                  <input
                    type="text"
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    placeholder="Ask standard Accounting ledger, Physics mechanics, or Math algebraic definitions..."
                    className="flex-1 bg-slate-50 border border-slate-205 rounded-xl py-2 px-3 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-emerald-500"
                  />
                  <button
                    type="submit"
                    disabled={isChatLoading || !chatInput.trim()}
                    className="p-2 bg-slate-900 border border-slate-900 hover:bg-slate-800 text-white rounded-xl transition-colors cursor-pointer shrink-0"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              </div>

            </div>

            {/* COLUMN 2: ACTIVE QUESTS SECTOR */}
            <div className="lg:col-span-4 bg-slate-50 border border-slate-200 rounded-3xl p-5 space-y-6">
              
              <div>
                <span className="text-[10px] font-mono tracking-widest text-[#6c7482] uppercase font-bold">Active Academic Targets</span>
                <h3 className="font-display font-black text-slate-950 text-base uppercase">Daily Challenges</h3>
                <p className="text-[11px] text-slate-500 font-semibold leading-relaxed mt-0.5">Fulfillment of targets earns substantial XP gains and ranks you on high-score boards.</p>
              </div>

              {/* Quest cards stack */}
              <div className="space-y-4">
                
                {/* QUEST 1 */}
                <div className="bg-white border border-slate-150 rounded-2xl p-4.5 space-y-3 shadow-inner">
                  <div className="flex justify-between items-start gap-2">
                    <div>
                      <span className="text-[10px] font-mono text-emerald-600 font-black block uppercase font-bold leading-none">Diagnostic Sprint</span>
                      <h4 className="text-xs font-black text-slate-900 uppercase pt-2">Complete 5 Diagnostic Questions</h4>
                      <p className="text-[10.5px] text-slate-500 font-medium leading-relaxed mt-0.5">Perform questions in active diagnostic examinations run.</p>
                    </div>
                    <span className="text-[10px] font-mono font-black text-emerald-600 font-extrabold uppercase shrink-0 bg-emerald-50 border border-emerald-100 px-1.5 py-0.5 rounded">+150 XP</span>
                  </div>

                  <div className="flex items-center gap-3 pt-1">
                    <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-emerald-500 rounded-full transition-all duration-300"
                        style={{ width: `${(questProgress.diagnostic.current / questProgress.diagnostic.total) * 100}%` }}
                      />
                    </div>
                    <span className="text-[10px] font-mono text-slate-600 font-bold">{questProgress.diagnostic.current} / {questProgress.diagnostic.total}</span>
                  </div>

                  {questProgress.diagnostic.current >= questProgress.diagnostic.total && !questProgress.diagnostic.claimed ? (
                    <button
                      onClick={() => handleClaimXP('diagnostic', 150)}
                      className="w-full py-2 bg-emerald-600 hover:bg-emerald-708 text-white font-mono text-[10px] font-black tracking-widest uppercase rounded-lg transition-colors cursor-pointer shadow-md"
                    >
                      CLAIM +150 XP REWARD
                    </button>
                  ) : questProgress.diagnostic.claimed ? (
                    <span className="block text-center text-[10.5px] font-mono text-emerald-600 font-black tracking-wider bg-emerald-50 py-1.5 rounded-lg">CLAIMED &bull; LEVEL UP READY</span>
                  ) : (
                    <button
                      onClick={() => {
                        startDiagnostic();
                        setActiveTab('tutor');
                      }}
                      className="w-full py-2 bg-slate-100 hover:bg-slate-205 text-slate-700 border border-slate-200 font-mono text-[10px] font-black tracking-widest uppercase rounded-lg transition-colors cursor-pointer"
                    >
                      LAUNCH TUTOR TEST NOW
                    </button>
                  )}
                </div>

                {/* QUEST 2 */}
                <div className="bg-white border border-slate-150 rounded-2xl p-4.5 space-y-3 shadow-inner">
                  <div className="flex justify-between items-start gap-2">
                    <div>
                      <span className="text-[10px] font-mono text-emerald-600 font-black block uppercase font-bold leading-none">Security Validation</span>
                      <h4 className="text-xs font-black text-slate-900 uppercase pt-2">Verify alumni credential</h4>
                      <p className="text-[10.5px] text-slate-500 font-medium leading-relaxed mt-0.5">Input a verification index inside Workspace Ledger Desk.</p>
                    </div>
                    <span className="text-[10px] font-mono font-black text-emerald-600 font-extrabold uppercase shrink-0 bg-emerald-50 border border-emerald-100 px-1.5 py-0.5 rounded">+100 XP</span>
                  </div>

                  <div className="flex items-center gap-3 pt-1">
                    <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-emerald-500 rounded-full transition-all duration-300"
                        style={{ width: `${(questProgress.verify.current / questProgress.verify.total) * 100}%` }}
                      />
                    </div>
                    <span className="text-[10px] font-mono text-slate-600 font-bold">{questProgress.verify.current} / {questProgress.verify.total}</span>
                  </div>

                  {questProgress.verify.current >= questProgress.verify.total && !questProgress.verify.claimed ? (
                    <button
                      onClick={() => handleClaimXP('verify', 100)}
                      className="w-full py-2 bg-emerald-600 hover:bg-emerald-708 text-white font-mono text-[10px] font-black tracking-widest uppercase rounded-lg transition-colors cursor-pointer shadow-md"
                    >
                      CLAIM +100 XP REWARD
                    </button>
                  ) : questProgress.verify.claimed ? (
                    <span className="block text-center text-[10.5px] font-mono text-emerald-600 font-black tracking-wider bg-emerald-50 py-1.5 rounded-lg">CLAIMED &bull; COMPLETED</span>
                  ) : (
                    onNavigate && (
                      <button
                        onClick={() => onNavigate('workspace')}
                        className="w-full py-2 bg-slate-100 hover:bg-slate-205 text-slate-705 border border-slate-200 font-mono text-[10px] font-black tracking-widest uppercase rounded-lg transition-colors cursor-pointer"
                      >
                        NAVIGATE TO WORKSPACE LEDGER
                      </button>
                    )
                  )}
                </div>

                {/* QUEST 3 */}
                <div className="bg-white border border-slate-150 rounded-2xl p-4.5 space-y-3 shadow-inner">
                  <div className="flex justify-between items-start gap-2">
                    <div>
                      <span className="text-[10px] font-mono text-emerald-600 font-black block uppercase font-bold leading-none">Academic Connection</span>
                      <h4 className="text-xs font-black text-slate-900 uppercase pt-2">Schedule Physical Consult</h4>
                      <p className="text-[10.5px] text-slate-500 font-medium leading-relaxed mt-0.5">Book physical coaching using Liaison schedule calendar.</p>
                    </div>
                    <span className="text-[10px] font-mono font-black text-emerald-600 font-extrabold uppercase shrink-0 bg-emerald-50 border border-emerald-100 px-1.5 py-0.5 rounded">+120 XP</span>
                  </div>

                  <div className="flex items-center gap-3 pt-1">
                    <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-emerald-500 rounded-full transition-all duration-300"
                        style={{ width: `${(questProgress.consultation.current / questProgress.consultation.total) * 100}%` }}
                      />
                    </div>
                    <span className="text-[10px] font-mono text-slate-600 font-bold">{questProgress.consultation.current} / {questProgress.consultation.total}</span>
                  </div>

                  {questProgress.consultation.current >= questProgress.consultation.total && !questProgress.consultation.claimed ? (
                    <button
                      onClick={() => handleClaimXP('consultation', 120)}
                      className="w-full py-2 bg-emerald-600 hover:bg-emerald-708 text-white font-mono text-[10px] font-black tracking-widest uppercase rounded-lg transition-colors cursor-pointer shadow-md"
                    >
                      CLAIM +120 XP REWARD
                    </button>
                  ) : questProgress.consultation.claimed ? (
                    <span className="block text-center text-[10.5px] font-mono text-emerald-600 font-black tracking-wider bg-emerald-50 py-1.5 rounded-lg">CLAIMED &bull; COMPLETED</span>
                  ) : (
                    onNavigate && (
                      <button
                        onClick={() => onNavigate('workspace')}
                        className="w-full py-2 bg-slate-100 hover:bg-slate-205 text-slate-705 border border-slate-200 font-mono text-[10px] font-black tracking-widest uppercase rounded-lg transition-colors cursor-pointer"
                      >
                        NAVIGATE TO WORKSPACE CALENDAR
                      </button>
                    )
                  )}
                </div>

              </div>
            </div>
          </motion.div>
        )}

        {/* TAB 2: GLOBAL STUDENT COMPETITIVE LEADERBOARD */}
        {activeTab === 'leaderboard' && (
          <motion.div
            key="leaderboard-tab"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25 }}
            className="space-y-6"
          >
            <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">
              <div className="border-b border-slate-100 pb-4 mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <h3 className="font-display font-black text-[#111827] text-lg uppercase flex items-center gap-2">
                    <Trophy className="w-5 h-5 text-amber-500" />
                    <span>Regional Scholarship Leaderboard</span>
                  </h3>
                  <p className="text-xs text-slate-500 font-semibold mt-0.5">Compete with candidates from WAEC, JAMB, and ACCA tracks around West Africa!</p>
                </div>

                <div className="text-left sm:text-right">
                  <span className="text-[10px] font-mono text-slate-450 uppercase block font-bold leading-none">Your Rank position</span>
                  <p className="text-xl font-display font-black text-slate-900 mt-1.5 uppercase">
                    Rank #{leaderboard.find(c => c.isUser)?.rank || 4} Global
                  </p>
                </div>
              </div>

              {/* Scrolling Competitor list */}
              <div className="space-y-2.5">
                {leaderboard.map((comp) => {
                  const isTop3 = comp.rank <= 3;
                  const rankColors = [
                    'bg-amber-100 text-amber-800 border-amber-250 font-bold shadow-inner', // Rank 1
                    'bg-slate-150 text-slate-800 border-slate-250 font-bold',             // Rank 2
                    'bg-amber-50 text-amber-900 border-amber-200'                         // Rank 3
                  ];

                  return (
                    <div 
                      key={comp.id}
                      className={`flex items-center justify-between p-4 rounded-2xl border transition-all ${
                        comp.isUser 
                          ? 'bg-indigo-50 border-indigo-250 ring-2 ring-indigo-505/20 scale-[1.01]' 
                          : 'bg-slate-50 border-slate-200'
                      }`}
                    >
                      <div className="flex items-center gap-4.5 min-w-0">
                        {/* Rank Circle badge */}
                        <div className={`w-8 h-8 rounded-xl flex items-center justify-center font-mono text-xs border ${
                          isTop3 ? rankColors[comp.rank - 1] : 'bg-white border-slate-200 text-slate-600'
                        } shrink-0`}>
                          {comp.rank === 1 ? '🥇' : comp.rank === 2 ? '🥈' : comp.rank === 3 ? '🥉' : comp.rank}
                        </div>

                        {/* Avatar */}
                        <div className="w-9 h-9 rounded-xl bg-slate-300 text-slate-700 flex items-center justify-center text-xs font-bold font-mono border border-slate-250 shrink-0">
                          {comp.name.substring(0, 2).toUpperCase()}
                        </div>

                        {/* Name panel */}
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <h4 className={`text-xs font-black truncate uppercase ${comp.isUser ? 'text-indigo-900' : 'text-slate-900'}`}>
                              {comp.name}
                            </h4>
                            {comp.isUser && (
                              <span className="px-2 py-0.5 bg-indigo-100 text-indigo-750 text-[8.5px] font-mono font-black rounded-full uppercase tracking-wider">USER</span>
                            )}
                          </div>
                          
                          <div className="flex items-center gap-2 text-[10px] text-slate-450 font-bold leading-normal pt-0.5">
                            <span className="font-mono">{comp.location}</span>
                            <span>&bull;</span>
                            <span className="text-emerald-600 font-mono font-black lowercase">{comp.badge}</span>
                          </div>
                        </div>
                      </div>

                      {/* XP Points */}
                      <div className="text-right shrink-0">
                        <span className="text-sm font-display font-black text-slate-900">{comp.xp}</span>
                        <span className="text-[10px] text-slate-450 font-mono block leading-none pt-0.5 font-bold">XP</span>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="bg-emerald-50/40 border border-emerald-150 p-4 rounded-2xl flex items-start gap-3 mt-6">
                <Sparkles className="w-5 h-5 text-emerald-500 mt-0.5 shrink-0 animate-pulse" />
                <div className="space-y-1">
                  <h4 className="text-xs font-black text-emerald-950 uppercase tracking-wide">Scholarship Awards Program</h4>
                  <p className="text-xs text-slate-700 leading-relaxed font-semibold">
                    Candidates who hold Rank 1 through 3 on the regional board as of the end of each academic cycle are eligible for direct scholarship awards towards local and international universities sponsored by ACME EduWorld. Complete daily targets and maintain CBT accuracy to secure your spot now!
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        )}

      </AnimatePresence>

    </div>
  );
}
