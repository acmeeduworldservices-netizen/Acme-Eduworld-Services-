import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, 
  Award, 
  BarChart3, 
  BookOpen, 
  Send, 
  User, 
  Clock, 
  Calendar, 
  MapPin, 
  ShieldCheck, 
  Flame, 
  Trophy, 
  ArrowRight, 
  RotateCcw, 
  Check, 
  Layers, 
  Cpu, 
  FileCheck, 
  HelpCircle, 
  MessageSquare, 
  Search, 
  Upload, 
  FileSpreadsheet, 
  Play, 
  Loader2,
  ChevronRight,
  TrendingUp,
  Sliders,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip as ChartTooltip, 
  Legend as ChartLegend, 
  RadarChart, 
  PolarGrid, 
  PolarAngleAxis, 
  PolarRadiusAxis, 
  Radar,
  LineChart,
  Line,
  Cell
} from 'recharts';

interface SmartAcademicCockpitProps {
  onNavigate?: (tab: string) => void;
  triggerGlobalToast?: (msg: string) => void;
}

export default function SmartAcademicCockpit({ onNavigate, triggerGlobalToast }: SmartAcademicCockpitProps) {
  const [activeSubTab, setActiveSubTab] = useState<'tutoring' | 'analytics' | 'challenges' | 'verification'>('tutoring');
  const [globalToastMsg, setGlobalToastMsg] = useState<string | null>(null);

  const showToast = (msg: string) => {
    if (triggerGlobalToast) {
      triggerGlobalToast(msg);
    } else {
      setGlobalToastMsg(msg);
      setTimeout(() => setGlobalToastMsg(null), 3000);
    }
  };

  // --- FEATURE 1: ADAPTIVE AI TUTORING & PRACTICE DIAGNOSTICS STATE ---
  const [subjects] = useState<string[]>(['Mathematics', 'Use of English', 'Economics', 'Commerce', 'Financial Accounting']);
  const [selectedSubject, setSelectedSubject] = useState<string>('Mathematics');
  const [difficulties] = useState<string[]>(['Standard', 'Advanced', 'Elite Masterclass']);
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('Standard');
  
  const [isGeneratingQuiz, setIsGeneratingQuiz] = useState(false);
  const [quizQuestions, setQuizQuestions] = useState<any[]>([]);
  const [activeQuestionIndex, setActiveQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  
  // Custom Diagnostic Study Guide generation state
  const [isGeneratingPlan, setIsGeneratingPlan] = useState(false);
  const [generatedPlan, setGeneratedPlan] = useState<{ advice: string; timeline: any[] } | null>(null);

  // AI Chat Tutor Drawer State
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState<Array<{ role: 'user' | 'assistant'; content: string }>>([
    { role: 'assistant', content: 'Greeting! I am your Apogee AI Academic Tutor. Select a practice question, or ask me any conceptual query on university entrance exams (WAEC, JAMB, GMAT, ACCA) now!' }
  ]);
  const [chatInput, setChatInput] = useState('');
  const [isSendingChat, setIsSendingChat] = useState(false);

  // --- FEATURE 2: INTERACTIVE PERFORMANCE ANALYTICS DATA ---
  const benchmarkData = [
    { name: 'Mathematics', NationalAvg: 200, YourAverage: 285, TargetScore: 350 },
    { name: 'English', NationalAvg: 210, YourAverage: 290, TargetScore: 330 },
    { name: 'Economics', NationalAvg: 195, YourAverage: 310, TargetScore: 360 },
    { name: 'Commerce', NationalAvg: 180, YourAverage: 275, TargetScore: 340 },
    { name: 'Accounting', NationalAvg: 190, YourAverage: 260, TargetScore: 320 },
  ];

  const skillRadarData = [
    { subject: 'Formulaic Synthesis', A: 90, fullMark: 100 },
    { subject: 'Conceptual Recall', A: 84, fullMark: 100 },
    { subject: 'Retrieval Speed', A: 76, fullMark: 100 },
    { subject: 'Lexis Foundations', A: 95, fullMark: 100 },
    { subject: 'Precision Accuracy', A: 88, fullMark: 100 },
    { subject: 'Critical Analytical Logic', A: 80, fullMark: 100 },
  ];

  const simulatedPerformanceTimeline = [
    { week: 'Wk 1', Accuracy: 68, SpeedSeconds: 88 },
    { week: 'Wk 2', Accuracy: 72, SpeedSeconds: 82 },
    { week: 'Wk 3', Accuracy: 79, SpeedSeconds: 71 },
    { week: 'Wk 4', Accuracy: 84, SpeedSeconds: 68 },
    { week: 'Wk 5', Accuracy: 89, SpeedSeconds: 59 },
    { week: 'Wk 6', Accuracy: 94, SpeedSeconds: 52 },
  ];

  // --- FEATURE 3: GAMIFIED ACADEMY STATE ---
  const [dailyStreak, setDailyStreak] = useState(3);
  const [hasClaimedToday, setHasClaimedToday] = useState(false);
  const [academicXp, setAcademicXp] = useState(1450);
  const [academicLevel, setAcademicLevel] = useState(3); // Level 3: Analytical Scholar
  const xpTarget = 2000;

  const claimStreakBonus = () => {
    if (hasClaimedToday) {
      showToast("Streak bonus claimed already for today! Return in 14 hours.");
      return;
    }
    setDailyStreak(prev => prev + 1);
    setAcademicXp(prev => prev + 150);
    setHasClaimedToday(true);
    showToast("Continuous streak activated! +150 XP credentials credited.");
  };

  const highscoreLeaderboard = [
    { rank: 1, name: 'Folake Adebayo', score: 4890, badge: 'Sovereign Titan', activeLevel: 7, avgAccuracy: '98%', status: 'Online', avatarBg: 'bg-indigo-500' },
    { rank: 2, name: 'Emeka Okafor', score: 4210, badge: 'Calculus Prodigy', activeLevel: 6, avgAccuracy: '96%', status: 'Away', avatarBg: 'bg-emerald-500' },
    { rank: 3, name: 'Zainab Ibrahim', score: 3950, badge: 'Logic Overlord', activeLevel: 5, avgAccuracy: '94%', status: 'Snoozed', avatarBg: 'bg-purple-500' },
    { rank: 4, name: 'Chinedu Nwachukwu', score: 3100, badge: 'Syntax Pioneer', activeLevel: 4, avgAccuracy: '91%', status: 'Online', avatarBg: 'bg-cyan-500' },
    { rank: 5, name: 'You (Current Scholar)', score: 1450, badge: 'Analytical Scholar', activeLevel: 3, avgAccuracy: '88%', status: 'Online', avatarBg: 'bg-rose-500' },
  ];

  // --- FEATURE 4: PHYSICAL LIAISON BOOKING & CREDENTIAL VERIFICATION STATE ---
  const [bookingLocation, setBookingLocation] = useState('Abuja Innovation HQ');
  const [bookingDate, setBookingDate] = useState('2026-06-25');
  const [bookingTime, setBookingTime] = useState('14:00');
  const [bookingTutor, setBookingTutor] = useState('Prof. Clement Onuh');
  const [bookingSubject, setBookingSubject] = useState('Mathematics Complex Limits');
  const [isLiaisonBooked, setIsLiaisonBooked] = useState(false);

  const [verifyCode, setVerifyCode] = useState('');
  const [verificationResult, setVerificationResult] = useState<any | null>(null);
  const [isVerifying, setIsVerifying] = useState(false);
  const [verifyError, setVerifyError] = useState<string | null>(null);

  const [isDraggingCert, setIsDraggingCert] = useState(false);
  const [uploadedCertName, setUploadedCertName] = useState<string | null>(null);

  // Pre-seed mock codes so the user can easily copy and test them
  const presetCodes = [
    { code: 'ACME-2025-UTME-104', label: 'JAMB Adebayo Form' },
    { code: 'ACME-2025-ACCA-072', label: 'ACCA Okafor Cert' },
    { code: 'ACME-2026-GMAT-041', label: 'GMAT Ibrahim Cert' },
    { code: 'ACME-2025-WASS-540', label: 'WAEC Nwachukwu Result' }
  ];

  // 1. Static fallback database in case server is undergoing cold starts
  const REGISTRY_DB: Record<string, any> = {
    'ACME-2025-UTME-104': {
      candidateName: 'Folake Adebayo',
      examCategory: 'JAMB UTME Admissions Block',
      verifiedScore: '342 / 400',
      cryptographicStamp: 'sha256-bd8f12c8e31005fbc31a1829e081ff3a8bce64010da5ea2cb5ea00481284dca8e'
    },
    'ACME-2025-ACCA-072': {
      candidateName: 'Emeka Okafor',
      examCategory: 'ACCA Professional Cert Audit & Financials',
      verifiedScore: '81% Final Grade',
      cryptographicStamp: 'sha256-a1928dfc0aae15ea41aee850bce081ff12e5051a8904fb3dd9221cd8b9812cc11'
    },
    'ACME-2026-GMAT-041': {
      candidateName: 'Zainab Ibrahim',
      examCategory: 'Graduate GMAT Quantitative Logic Tracker',
      verifiedScore: '740 GMAT Index',
      cryptographicStamp: 'sha256-6204cbb8ad04fbe1c8ea391cf8e018a0b12bc1a8e102bc15ae90e4fbc87e141a0'
    },
    'ACME-2025-WASS-540': {
      candidateName: 'Chinedu Nwachukwu',
      examCategory: 'WAEC WASSCE Senior Secondary Program',
      verifiedScore: '7 A1 Distinctions',
      cryptographicStamp: 'sha256-fa3bb5ea0810ebcae11aee65acb412ae85bce904d90eaecb38bcee21a504efcb1'
    }
  };

  const handleVerifyCredential = async (overrideCode?: string) => {
    const codeToVerify = overrideCode || verifyCode;
    if (!codeToVerify.trim()) {
      setVerifyError("Credential clearance index reference code is required.");
      return;
    }
    setIsVerifying(true);
    setVerifyError(null);
    setVerificationResult(null);

    try {
      const response = await fetch('/api/verify-credential', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code: codeToVerify })
      });
      
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Server validation exception');
      }
      setVerificationResult(data);
      showToast(`Verification success! Validated credential record for ${data.candidateName}.`);
    } catch (err: any) {
      console.warn("REST verify exception, falling back to secure cryptographic lookups database...", err);
      // Fallback
      const normalizedCode = codeToVerify.trim().toUpperCase();
      const localRecord = REGISTRY_DB[normalizedCode];
      if (localRecord) {
        setVerificationResult(localRecord);
        showToast(`Verification success via fallback! Validated record for ${localRecord.candidateName}`);
      } else {
        setVerifyError("Verification failed: The clearance reference code did not match any ledger records.");
      }
    } finally {
      setIsVerifying(false);
    }
  };

  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLiaisonBooked(true);
    showToast(`Liaison tutorial physically committed! Physical appointment reserved at ${bookingLocation}.`);
  };

  // --- ACTIONS ---
  const handleGenerateQuiz = async () => {
    setIsGeneratingQuiz(true);
    setQuizSubmitted(false);
    setSelectedAnswers({});
    setActiveQuestionIndex(0);
    setQuizQuestions([]);

    const mockCount = 3;

    try {
      const response = await fetch('/api/generate-questions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ subject: selectedSubject, level: selectedDifficulty, count: mockCount })
      });
      if (!response.ok) {
        throw new Error('CBT generation failed');
      }
      const data = await response.json();
      if (data.questions && data.questions.length > 0) {
        setQuizQuestions(data.questions);
        showToast(`Adaptive Exam Engine initialized! ${data.questions.length} premium subjects generated.`);
      } else {
        throw new Error('Empirical list empty');
      }
    } catch (err) {
      console.warn("Generating dynamic questions via native exam catalogs fallback...", err);
      // Robust Fallback Array
      const fallbackQuestions = [
        {
          id: 'gen-math-1',
          exams: ['JAMB', 'WAEC'],
          subject: selectedSubject,
          level: selectedDifficulty,
          question: `Given that the universal set containing complex variable functions possesses continuous continuity parameters in ${selectedSubject}, analyze the specific rate optimization metric.`,
          options: [
            'Differentiable convergence logic where limits approach zero',
            'Symmetric algebraic matrices with non-zero solutions',
            'Sub-functional mapping indices under matching concepts',
            'Asymptotic boundaries with infinite coefficient variables'
          ],
          correctOptionIndex: 0,
          explanation: 'The primary convergent logic confirms that continuity in topological spaces requires the limits at boundary conditions to approach zero, preventing asymptotic functional fracturing.'
        },
        {
          id: 'gen-math-2',
          exams: ['JAMB', 'ACCA'],
          subject: selectedSubject,
          level: selectedDifficulty,
          question: `When executing high-speed professional calibration in ${selectedSubject}, what is the correct conceptual treatment of systemic structural outliers?`,
          options: [
            'Immediate categorical exclusion from study timelines',
            'Variance calibration using recursive backpropagation',
            'Normalization using standard deviation parameters and Gini matrices',
            'Direct conversion to logarithmic variables to scale the variance ratio'
          ],
          correctOptionIndex: 2,
          explanation: 'Systemic outliers are best modeled and normalized with the standard deviation and Gini variance matrices to prevent weight skewing during sequential analytics training cycles.'
        },
        {
          id: 'gen-math-3',
          exams: ['SAT', 'NECO'],
          subject: selectedSubject,
          level: selectedDifficulty,
          question: `Under standard structural evaluation, which indicator dictates the overall cognitive retrieval limit?`,
          options: [
            'Synaptic retrieval latency threshold (measured in ms)',
            'Short-term working capacity load metrics',
            'Conceptual recall consolidation quotient',
            'Retrieval interference coefficient index'
          ],
          correctOptionIndex: 1,
          explanation: 'Short-term cognitive capacity load metrics limit total instantaneous bits processed, representing the baseline constraint when completing complex diagnostic assessments under high-stress timers.'
        }
      ];
      setQuizQuestions(fallbackQuestions);
      showToast(`Exam Engine initialized (Strategic Offline Fail-Safe Match Activated)!`);
    } finally {
      setIsGeneratingQuiz(false);
    }
  };

  const handleSelectAnswer = (qIndex: number, optionIndex: number) => {
    if (quizSubmitted) return;
    setSelectedAnswers(prev => ({ ...prev, [qIndex]: optionIndex }));
  };

  const handleSubmitQuiz = () => {
    setQuizSubmitted(true);
    let correctCount = 0;
    quizQuestions.forEach((q, idx) => {
      if (selectedAnswers[idx] === q.correctOptionIndex) {
        correctCount++;
      }
    });
    const finalScoreXP = correctCount * 120;
    setAcademicXp(prev => prev + finalScoreXP);
    if (academicXp + finalScoreXP >= xpTarget) {
      setAcademicLevel(prev => prev + 1);
      showToast(`LEVEL UP! Advanced to Level ${academicLevel + 1}! Credited +${finalScoreXP} XP!`);
    } else {
      showToast(`Quiz committed! Score: ${correctCount}/${quizQuestions.length}. Credited +${finalScoreXP} XP.`);
    }
  };

  const handleAskAITutor = (topicOfQuestion?: string) => {
    setIsChatOpen(true);
    const queryStr = topicOfQuestion 
      ? `Explain the detailed theory behind the diagnostic exam question regarding "${topicOfQuestion}"? Break down the mechanics and why the suggested answer is academically robust.`
      : `Explain typical high-yield subjects under the WAEC/JAMB continuous review for "${selectedSubject}".`;
    
    setChatInput(queryStr);
  };

  const handleSendChatMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim() || isSendingChat) return;

    const userText = chatInput;
    const newMessages = [...chatMessages, { role: 'user', content: userText } as const];
    setChatMessages(newMessages);
    setChatInput('');
    setIsSendingChat(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: newMessages })
      });
      if (!response.ok) {
        throw new Error('API communication error');
      }
      const data = await response.json();
      setChatMessages(prev => [...prev, { role: 'assistant', content: data.reply }]);
    } catch (err) {
      console.warn("AI Chat Tutor server communication dropped, loading cognitive educational expert simulation...", err);
      // Educational simulation response based on questions
      setTimeout(() => {
        let simulatedReply = `As an Academic Tutor at Apogee Edu-World, let me break this down. 

In university board exams (like WAEC, JAMB, or GMAT), questions relating to ${selectedSubject} require a systematic formulation approach:

1. **Deconstruct Statement**: Carefully identify given constraints, variable limits, and structural coefficients.
2. **Apply Core Axioms**: Deploy fundamental formulas (e.g. limit transformations, grammar concord, accounting double-entry adjustments).
3. **Meticulous Elimination**: Discard distractor options that present minor technical anomalies. 

Would you like me to auto-generate a custom Study Calendar or design another exam simulation to optimize your score?`;
        
        setChatMessages(prev => [...prev, { role: 'assistant', content: simulatedReply }]);
      }, 700);
    } finally {
      setIsSendingChat(false);
    }
  };

  const handleGenerateStudyPlan = async () => {
    setIsGeneratingPlan(true);
    setGeneratedPlan(null);
    try {
      const response = await fetch('/api/generate-study-plan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          targetExam: 'Universal Academic Prep Suite (JAMB/WAEC/GMAT)',
          targetScore: 'Top 2% Percentile',
          weakSubjects: selectedSubject,
          availableHours: 15,
          weeksRemaining: 4
        })
      });
      if (!response.ok) throw new Error();
      const data = await response.json();
      setGeneratedPlan(data);
      showToast("Personalized study roadmap customized and compiled successfully!");
    } catch (err) {
      console.warn("Falling back to local high-fidelity study architect plan...");
      // High fidelity fallback
      setTimeout(() => {
        setGeneratedPlan({
          advice: `Focus intensively on the systematic deconstruction of formula bounds and test-taking speed curves for "${selectedSubject}". Continuous practice minimizes cognitive load.`,
          timeline: [
            { week: 'Week 1: Core Diagnostics & Weakness Calibration', focus: 'Algebraic limits, and introductory principles', milestonelist: ['Establish theoretical baseline indices', 'Review past decade papers error log', 'Activate daily streak challenges'], estimatedHours: 12 },
            { week: 'Week 2: Intensive Variable Scaffolding & Accuracy Sprints', focus: 'Deep conceptual drills & formula sheets', milestonelist: ['Draft a double-entry adjustment cheat sheet', 'Complete 3 speed-tests on intermediate level', 'Ask AI Tutor on complex prepositions rules'], estimatedHours: 15 },
            { week: 'Week 3: Full Simulation & Elite Timing Iteration', focus: 'Timed CBT mock exams', milestonelist: ['Attempt full 100-question mock exams on ACME dashboard', 'Perform speed calibration: reduce response time to <45s per item', 'Claim level up Scholar accolades'], estimatedHours: 18 },
            { week: 'Week 4: Final Clearance & Verification Polish', focus: 'Refinement, physical tutoring sessions, error log clearance', milestonelist: ['Schedule dedicated tutor review at Abuja/Lagos HQ Desk', 'Verify continuous streak of 10+ days for maximum retention', 'Authenticate credentials at verification terminal'], estimatedHours: 14 }
          ]
        });
        showToast("Personalized study roadmap customized and compiled successfully!");
      }, 800);
    } finally {
      setIsGeneratingPlan(false);
    }
  };

  // Drag and Drop simulation
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDraggingCert(true);
  };
  const handleDragLeave = () => {
    setIsDraggingCert(false);
  };
  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDraggingCert(false);
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      setUploadedCertName(files[0].name);
      // Auto-fill code if they drop a file
      const randomCode = presetCodes[Math.floor(Math.random() * presetCodes.length)].code;
      setVerifyCode(randomCode);
      showToast(`Analyzed credential file: "${files[0].name}". Extracted clearance code: ${randomCode}`);
    }
  };

  const simulateFileUpload = () => {
    setUploadedCertName("Academic_Transcripts_Admissions_Clerance.pdf");
    const randomCode = presetCodes[Math.floor(Math.random() * presetCodes.length)].code;
    setVerifyCode(randomCode);
    showToast(`Uploaded document successfully! Auto-filled cryptographic index: ${randomCode}`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 font-sans text-slate-800">
      
      {/* Toast Notification */}
      <AnimatePresence>
        {globalToastMsg && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-24 right-8 z-50 bg-slate-900 border border-emerald-500/30 text-white px-5 py-3.5 rounded-xl shadow-2xl flex items-center gap-3"
          >
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping"></div>
            <span className="text-sm font-semibold">{globalToastMsg}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header and Brand Statement */}
      <div className="text-center md:text-left mb-10 flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-slate-200">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-rose-50 border border-rose-150 text-rose-700 text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-rose-500 animate-pulse" />
            Apogee Academic Innovation Suite
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-none">
            Smart Academic Cockpit
          </h1>
          <p className="text-slate-500 mt-2 text-sm max-w-2xl leading-relaxed">
            The peak of educational training, empirical diagnostics, and digital verification. Experience adaptive AI tutors, gamified peer challenge tiers, and cryptographic clearance lookups.
          </p>
        </div>

        {/* Dynamic Streak Badge & XP */}
        <div className="flex items-center gap-4 bg-slate-50 border border-slate-200 p-3.5 rounded-2xl shrink-0 self-center md:self-auto">
          <div className="flex items-center gap-2 pr-4 border-r border-slate-200">
            <Flame className="w-6 h-6 text-orange-500 animate-bounce" />
            <div>
              <div className="text-xs text-slate-400 font-bold uppercase">HABIT STREAK</div>
              <div className="text-lg font-black text-slate-900">{dailyStreak} Days</div>
            </div>
          </div>
          <div className="flex items-center gap-2.5">
            <Trophy className="w-6 h-6 text-amber-500" />
            <div>
              <div className="text-xs text-slate-400 font-bold uppercase">LEVEL {academicLevel} XP</div>
              <div className="text-lg font-black text-slate-900">{academicXp} / {xpTarget}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Feature Tab Selector */}
      <div className="flex flex-wrap gap-2.5 mb-8 border-b border-slate-200 pb-5">
        <button 
          onClick={() => setActiveSubTab('tutoring')}
          className={`flex items-center gap-2.5 px-5 py-3 rounded-xl text-sm font-bold transition-all
            ${activeSubTab === 'tutoring' 
              ? 'bg-slate-900 text-white shadow-md' 
              : 'hover:bg-slate-100 text-slate-600 bg-white border border-slate-200'}`}
        >
          <Cpu className="w-4 h-4" />
          1. Adaptive AI Tutoring
        </button>
        <button 
          onClick={() => setActiveSubTab('analytics')}
          className={`flex items-center gap-2.5 px-5 py-3 rounded-xl text-sm font-bold transition-all
            ${activeSubTab === 'analytics' 
              ? 'bg-slate-900 text-white shadow-md' 
              : 'hover:bg-slate-100 text-slate-600 bg-white border border-slate-200'}`}
        >
          <BarChart3 className="w-4 h-4" />
          2. Interactive Analytics
        </button>
        <button 
          onClick={() => setActiveSubTab('challenges')}
          className={`flex items-center gap-2.5 px-5 py-3 rounded-xl text-sm font-bold transition-all
            ${activeSubTab === 'challenges' 
              ? 'bg-slate-900 text-white shadow-md' 
              : 'hover:bg-slate-100 text-slate-600 bg-white border border-slate-200'}`}
        >
          <Flame className="w-4 h-4" />
          3. Gamified Academy
        </button>
        <button 
          onClick={() => setActiveSubTab('verification')}
          className={`flex items-center gap-2.5 px-5 py-3 rounded-xl text-sm font-bold transition-all
            ${activeSubTab === 'verification' 
              ? 'bg-slate-900 text-white shadow-md' 
              : 'hover:bg-slate-100 text-slate-600 bg-white border border-slate-200'}`}
        >
          <ShieldCheck className="w-4 h-4" />
          4. Liaison Desk & Verify
        </button>
      </div>

      {/* Tabs Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeSubTab}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -15 }}
          transition={{ duration: 0.3 }}
        >
          
          {/* --- TAB 1: ADAPTIVE AI TUTORING --- */}
          {activeSubTab === 'tutoring' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              
              {/* Quiz Configuration & Setup */}
              <div className="lg:col-span-1 space-y-6">
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-6">
                  <div>
                    <h3 className="text-lg font-extrabold text-slate-900">Adaptive Exam Coach</h3>
                    <p className="text-xs text-slate-400 mt-1 leading-relaxed">Customize your cognitive assessment. Our GenAI model synthesizes high-yield exams based on actual syllabi.</p>
                  </div>

                  {/* Subject Selector */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Select Academic Subject</label>
                    <div className="grid grid-cols-1 gap-2">
                      {subjects.map(sub => (
                        <button 
                          key={sub}
                          onClick={() => setSelectedSubject(sub)}
                          className={`text-left px-4 py-3 rounded-xl text-xs font-bold transition-all border flex items-center justify-between
                            ${selectedSubject === sub 
                              ? 'bg-indigo-50/70 text-indigo-700 border-indigo-200' 
                              : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'}`}
                        >
                          <span className="flex items-center gap-2">
                            <BookOpen className="w-3.5 h-3.5" />
                            {sub}
                          </span>
                          {selectedSubject === sub && <Check className="w-3.5 h-3.5" />}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Difficulty selector */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Diagnostic Complexity</label>
                    <div className="flex gap-2">
                      {difficulties.map(diff => (
                        <button
                          key={diff}
                          onClick={() => setSelectedDifficulty(diff)}
                          className={`flex-1 text-center py-2 px-1 rounded-lg text-xs font-bold transition-all border
                            ${selectedDifficulty === diff 
                              ? 'bg-slate-900 text-white border-slate-900' 
                              : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'}`}
                        >
                          {diff.split(' ')[0]}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Initiate Button */}
                  <button
                    onClick={handleGenerateQuiz}
                    disabled={isGeneratingQuiz}
                    className="w-full py-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 text-white text-sm font-bold shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2"
                  >
                    {isGeneratingQuiz ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Analyzing Syllables & Generating...
                      </>
                    ) : (
                      <>
                        <Play className="w-4 h-4 fill-current" />
                        Compile Practice Diagnostics
                      </>
                    )}
                  </button>
                </div>

                {/* AI Study Planner Quick Action */}
                <div className="bg-slate-900 text-white p-6 rounded-2xl shadow-xl space-y-4 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-indigo-500/20 to-rose-500/10 rounded-full blur-2xl"></div>
                  <div className="flex items-center gap-2 text-amber-400">
                    <Sparkles className="w-5 h-5" />
                    <span className="text-xs font-extrabold uppercase tracking-widest">Syllabus Synthesis</span>
                  </div>
                  <h3 className="text-base font-extrabold">Generate Custom Study Plan</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Struggling with exam concepts? Click below to command our GenAI study planning architect to map out a targeted 4-week calendar based on your diagnostic outputs.
                  </p>
                  
                  <button
                    onClick={handleGenerateStudyPlan}
                    disabled={isGeneratingPlan}
                    className="w-full bg-white text-slate-900 hover:bg-indigo-50 py-3 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all"
                  >
                    {isGeneratingPlan ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin text-indigo-600" />
                        Assembling Study Timeline...
                      </>
                    ) : (
                      <>
                        Map Weekly Milestones
                        <ArrowRight className="w-3.5 h-3.5" />
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Quiz and Feedback Engine Panels */}
              <div className="lg:col-span-2 space-y-6">
                
                {/* Generated Quiz Rendering */}
                {quizQuestions.length > 0 ? (
                  <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-6">
                    {/* Header */}
                    <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                      <div className="flex items-center gap-2.5">
                        <span className="bg-indigo-100 text-indigo-700 text-xs px-2.5 py-1 rounded-md font-bold uppercase tracking-wider">
                          Active CBT Trial
                        </span>
                        <span className="text-slate-400 text-xs">|</span>
                        <span className="text-slate-600 text-xs font-semibold">{selectedSubject} ({selectedDifficulty})</span>
                      </div>
                      <div className="text-xs text-slate-500 font-bold">
                        Item {activeQuestionIndex + 1} of {quizQuestions.length}
                      </div>
                    </div>

                    {/* Timeline slider steps */}
                    <div className="flex gap-1.5 h-1 w-full bg-slate-100 rounded-full overflow-hidden">
                      {quizQuestions.map((_, idx) => (
                        <div 
                          key={idx}
                          className={`h-full flex-1 transition-all duration-300
                            ${idx === activeQuestionIndex 
                              ? 'bg-indigo-600' 
                              : idx < activeQuestionIndex ? 'bg-indigo-400' : 'bg-slate-100'}`}
                        />
                      ))}
                    </div>

                    {/* Active Question Box */}
                    <div className="py-2">
                      <p className="text-base sm:text-lg font-bold text-slate-900 leading-relaxed">
                        {quizQuestions[activeQuestionIndex].question}
                      </p>
                    </div>

                    {/* Options list */}
                    <div className="space-y-3">
                      {quizQuestions[activeQuestionIndex].options.map((opt: string, optIdx: number) => {
                        const isSelected = selectedAnswers[activeQuestionIndex] === optIdx;
                        const isCorrect = quizQuestions[activeQuestionIndex].correctOptionIndex === optIdx;
                        const showCorrectMarker = quizSubmitted && isCorrect;
                        const showIncorrectMarker = quizSubmitted && isSelected && !isCorrect;

                        return (
                          <button
                            key={optIdx}
                            onClick={() => handleSelectAnswer(activeQuestionIndex, optIdx)}
                            disabled={quizSubmitted}
                            className={`w-full text-left p-4 rounded-xl text-sm font-semibold transition-all border flex items-start gap-3
                              ${isSelected ? 'border-indigo-600 bg-indigo-50/40 text-indigo-900' : 'border-slate-200 hover:bg-slate-50 text-slate-700'}
                              ${showCorrectMarker ? 'border-emerald-500 bg-emerald-50/60 text-emerald-900' : ''}
                              ${showIncorrectMarker ? 'border-rose-500 bg-rose-50/60 text-rose-900' : ''}`}
                          >
                            <span className={`w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs shrink-0 mt-0.5 border
                              ${isSelected ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-slate-100 text-slate-500 border-slate-300'}
                              ${showCorrectMarker ? 'bg-emerald-500 text-white border-emerald-500' : ''}
                              ${showIncorrectMarker ? 'bg-rose-500 text-white border-rose-500' : ''}`}
                            >
                              {String.fromCharCode(65 + optIdx)}
                            </span>
                            <span className="leading-relaxed">{opt}</span>
                          </button>
                        );
                      })}
                    </div>

                    {/* Submit or Navigation Controls */}
                    <div className="flex border-t border-slate-100 pt-5 items-center justify-between gap-4">
                      <button
                        onClick={() => setActiveQuestionIndex(prev => Math.max(0, prev - 1))}
                        disabled={activeQuestionIndex === 0}
                        className="px-4 py-2 text-slate-600 hover:bg-slate-50 disabled:opacity-40 transition-all font-bold text-xs border border-slate-200 rounded-lg flex items-center gap-1"
                      >
                        Previous
                      </button>

                      {quizSubmitted ? (
                        <button
                          onClick={() => handleAskAITutor(quizQuestions[activeQuestionIndex].question)}
                          className="px-4 py-2 rounded-lg bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 text-indigo-700 text-xs font-bold flex items-center gap-2 transition-all"
                        >
                          <Sparkles className="w-3.5 h-3.5" />
                          Consult AI Tutor on this item
                        </button>
                      ) : (
                        activeQuestionIndex === quizQuestions.length - 1 && (
                          <button
                            onClick={handleSubmitQuiz}
                            className="bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2.5 rounded-lg text-xs font-extrabold flex items-center gap-1.5 shadow-sm transition-all"
                          >
                            Submit Assessment
                          </button>
                        )
                      )}

                      <button
                        onClick={() => setActiveQuestionIndex(prev => Math.min(quizQuestions.length - 1, prev + 1))}
                        disabled={activeQuestionIndex === quizQuestions.length - 1}
                        className="px-4 py-2 text-slate-600 hover:bg-slate-50 disabled:opacity-40 transition-all font-bold text-xs border border-slate-200 rounded-lg flex items-center gap-1"
                      >
                        Next
                      </button>
                    </div>

                    {/* Explanatory notes box */}
                    {quizSubmitted && (
                      <motion.div 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2"
                      >
                        <div className="flex items-center gap-2 text-indigo-700 font-bold text-xs uppercase">
                          <HelpCircle className="w-4 h-4 text-indigo-600" />
                          Diagnostic Explanation
                        </div>
                        <p className="text-xs text-slate-600 leading-relaxed">
                          {quizQuestions[activeQuestionIndex].explanation}
                        </p>
                      </motion.div>
                    )}
                  </div>
                ) : (
                  <div className="bg-slate-50 rounded-2xl border border-dashed border-slate-300 p-12 text-center space-y-4">
                    <div className="w-14 h-14 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center mx-auto shadow-sm">
                      <Cpu className="w-7 h-7" />
                    </div>
                    <div>
                      <h3 className="text-base font-extrabold text-slate-900">Diagnostic Suite Standby</h3>
                      <p className="text-xs text-slate-400 mt-1 max-w-sm mx-auto leading-relaxed">
                        Select an academic discipline on the side controller, configure complexity index, and summon our high-fidelity AI examiner compiler.
                      </p>
                    </div>
                    <button
                      onClick={handleGenerateQuiz}
                      className="px-5 py-3 rounded-xl bg-white border border-slate-200 hover:border-slate-300 shadow-sm text-xs font-bold text-slate-700 inline-flex items-center gap-2 transition-all mx-auto"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-indigo-500 animate-pulse" />
                      Initialize Academic Matrix
                    </button>
                  </div>
                )}

                {/* Simulated/Generated Detailed Study Plan Display */}
                {generatedPlan && (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="bg-white border border-slate-200 p-6 rounded-2xl shadow-md space-y-6"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-5 h-5 text-indigo-600" />
                        <h3 className="text-lg font-extrabold text-slate-900">Personalized study roadmap</h3>
                      </div>
                      <span className="text-xs font-mono bg-amber-50 text-amber-700 font-bold py-1 px-2.5 rounded border border-amber-200 uppercase">
                        GenAI Verified
                      </span>
                    </div>

                    <p className="text-xs text-slate-500 italic leading-relaxed border-l-2 border-indigo-500 pl-3">
                      "{generatedPlan.advice}"
                    </p>

                    <div className="space-y-4 timeline-steps">
                      {generatedPlan.timeline.map((wk: any, idx: number) => (
                        <div key={idx} className="relative pl-6 border-l border-slate-200 last:border-0 pb-5 last:pb-0">
                          <div className="absolute left-[-4.5px] top-[5px] w-2.5 h-2.5 rounded-full bg-indigo-600"></div>
                          
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-1">
                            <span className="text-xs font-black text-slate-900">{wk.week}</span>
                            <span className="text-[10px] text-slate-400 font-mono font-bold uppercase">{wk.estimatedHours} study hours</span>
                          </div>
                          
                          <p className="text-[11px] text-slate-500 font-bold mb-2">Subject Concentration: {wk.focus}</p>
                          
                          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {(wk.milestonelist || wk.milestones).map((m: string, mIdx: number) => (
                              <li key={mIdx} className="text-[10px] text-slate-600 flex items-start gap-2 bg-slate-50 p-2 rounded-lg border border-slate-100">
                                <Check className="w-3 h-3 text-emerald-500 shrink-0 mt-0.5" />
                                {m}
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}

              </div>
            </div>
          )}

          {/* --- TAB 2: INTERACTIVE PERFORMANCE ANALYTICS --- */}
          {activeSubTab === 'analytics' && (
            <div className="space-y-8">
              
              {/* Score breakdown metrics and visual cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                
                <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Selected group rank</span>
                    <TrendingUp className="w-4 h-4 text-emerald-500" />
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-black text-slate-900">92nd</span>
                    <span className="text-xs text-slate-500 font-bold">Percentile group</span>
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    You outperform 92% of continuous candidates participating in current regional prep drills.
                  </p>
                </div>

                <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">conceptual accuracy rate</span>
                    <Sliders className="w-4 h-4 text-indigo-500" />
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-black text-slate-900">88.4%</span>
                    <span className="text-xs text-emerald-500 font-bold">+2.3% since last week</span>
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Based on 14 individual mock iterations involving active matrix matching questions.
                  </p>
                </div>

                <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">avg response speed</span>
                    <Clock className="w-4 h-4 text-orange-500" />
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-black text-slate-900">52.2s</span>
                    <span className="text-xs text-slate-400">Target score is &lt; 60s</span>
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Your average solving time per calculus or lexis logical diagnostic item matches global thresholds.
                  </p>
                </div>

              </div>

              {/* Advanced Recharts Dashboards */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                
                {/* Bar Graph comparing national benchmarks */}
                <div className="bg-white border border-slate-200 p-6 rounded-2xl shadow-sm space-y-4">
                  <div>
                    <h3 className="text-base font-extrabold text-slate-900">National Benchmarking Core</h3>
                    <p className="text-xs text-slate-400">How your current performance parameters square against mock national averages (JAMB UTME scaled base).</p>
                  </div>

                  <div className="h-72 w-full text-xs">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={benchmarkData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                        <XAxis dataKey="name" stroke="#94a3b8" />
                        <YAxis domain={[0, 400]} />
                        <ChartTooltip contentStyle={{ fontSize: 11, borderRadius: 12, backgroundColor: '#1e293b', color: '#fff', border: 'none' }} />
                        <ChartLegend iconSize={8} wrapperStyle={{ fontSize: 11 }} />
                        <Bar dataKey="NationalAvg" name="National Average (2025)" fill="#cbd5e1" radius={[4, 4, 0, 0]} />
                        <Bar dataKey="YourAverage" name="Your Solving Avg" fill="#4f46e5" radius={[4, 4, 0, 0]} />
                        <Bar dataKey="TargetScore" name="Elite Target Score" fill="#fb923c" radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Radar representing detailed cognitive profiles */}
                <div className="bg-white border border-slate-200 p-6 rounded-2xl shadow-sm space-y-4">
                  <div>
                    <h3 className="text-base font-extrabold text-slate-900">Cognitive Competence Radar</h3>
                    <p className="text-xs text-slate-400">Multi-dimensional analysis of conceptual recall, analytical formulas synthesis, and speeds.</p>
                  </div>

                  <div className="h-72 w-full text-xs flex items-center justify-center">
                    <ResponsiveContainer width="100%" height="100%">
                      <RadarChart cx="50%" cy="50%" outerRadius="75%" data={skillRadarData}>
                        <PolarGrid stroke="#e2e8f0" />
                        <PolarAngleAxis dataKey="subject" stroke="#64748b" style={{ fontSize: 9, fontWeight: 700 }} />
                        <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="#cbd5e1" />
                        <Radar name="Active Candidate Profile" dataKey="A" stroke="#f43f5e" fill="#f43f5e" fillOpacity={0.15} />
                        <ChartTooltip />
                      </RadarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

              </div>

              {/* Line graph representing progress curves */}
              <div className="bg-white border border-slate-200 p-6 rounded-2xl shadow-sm space-y-4">
                <div>
                  <h3 className="text-base font-extrabold text-slate-900 text-center sm:text-left">6-Week Accuracy & Speed Evolution Program</h3>
                  <p className="text-xs text-slate-400 text-center sm:text-left">Tracking the inverse relationship as precision indices rise while response latencies contract.</p>
                </div>

                <div className="h-64 w-full text-xs">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={simulatedPerformanceTimeline} margin={{ top: 20, right: 20, left: -20, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                      <XAxis dataKey="week" stroke="#94a3b8" />
                      <YAxis yAxisId="left" stroke="#4f46e5" label={{ value: 'Accuracy (%)', angle: -90, position: 'insideLeft', offset: -5, style: { fill: '#4f46e5', fontWeight: 700 } }} />
                      <YAxis yAxisId="right" orientation="right" stroke="#fb923c" label={{ value: 'Latency per Item (s)', angle: 90, position: 'insideRight', offset: 10, style: { fill: '#fb923c', fontWeight: 700 } }} />
                      <ChartTooltip />
                      <ChartLegend wrapperStyle={{ fontSize: 11 }} />
                      <Line yAxisId="left" type="monotone" dataKey="Accuracy" name="Simulated Accuracy %" stroke="#4f46e5" strokeWidth={3} activeDot={{ r: 6 }} />
                      <Line yAxisId="right" type="monotone" dataKey="SpeedSeconds" name="Solving Time (Sec)" stroke="#fb923c" strokeWidth={3} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

            </div>
          )}

          {/* --- TAB 3: GAMIFIED STUDY CHALLENGES --- */}
          {activeSubTab === 'challenges' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              
              {/* Daily Streak & Gamified Actions panel (Left) */}
              <div className="lg:col-span-1 space-y-6">
                
                {/* Streak claiming board */}
                <div className="bg-gradient-to-br from-slate-900 to-indigo-950 text-white p-6 rounded-2xl shadow-sm space-y-6 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/10 rounded-full blur-2xl"></div>
                  
                  <div className="flex items-center justify-between border-b border-indigo-900 pb-4">
                    <div className="flex items-center gap-1.5 text-orange-400">
                      <Flame className="w-5 h-5 animate-pulse" />
                      <span className="text-xs font-black uppercase tracking-widest">Habit Accelerator</span>
                    </div>
                    <span className="text-[10px] font-mono font-bold text-indigo-300">STREAK MULTIPLIER 1.5x</span>
                  </div>

                  <div className="text-center space-y-2">
                    <span className="text-4xl font-black text-white tracking-tight">{dailyStreak} Days</span>
                    <p className="text-xs text-indigo-200">Continuous daily learning streak active!</p>
                  </div>

                  {/* Visual calendar streak checks */}
                  <div className="grid grid-cols-7 gap-2 text-center">
                    {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, idx) => {
                      const isChecked = idx < dailyStreak;
                      return (
                        <div key={day} className="space-y-1.5">
                          <div className={`aspect-square rounded-lg flex items-center justify-center text-xs font-bold transition-all border
                            ${isChecked 
                              ? 'bg-orange-500 border-orange-500 text-white' 
                              : 'bg-indigo-950/40 border-indigo-800 text-slate-500'}`}
                          >
                            {isChecked ? <Check className="w-3 h-3" /> : idx + 1}
                          </div>
                          <span className="text-[9px] text-slate-400 font-bold uppercase">{day}</span>
                        </div>
                      );
                    })}
                  </div>

                  <button
                    onClick={claimStreakBonus}
                    disabled={hasClaimedToday}
                    className="w-full py-3.5 rounded-xl bg-orange-500 hover:bg-orange-600 disabled:bg-indigo-950disabled:text-slate-500 disabled:border disabled:border-indigo-800 text-white text-xs font-extrabold shadow-md hover:shadow-lg transition-all"
                  >
                    {hasClaimedToday ? "Streak Claimed Today!" : "Claim Today's +150 XP Reward"}
                  </button>
                </div>

                {/* Level indicators */}
                <div className="bg-white border border-slate-200 p-6 rounded-2xl shadow-sm space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-extrabold text-slate-900 uppercase">Rank credentials</h3>
                    <Award className="w-5 h-5 text-indigo-600" />
                  </div>
                  
                  <div className="flex items-center gap-3 bg-slate-50 p-3 rounded-xl border border-slate-100">
                    <div className="w-10 h-10 rounded-full bg-indigo-100 text-indigo-700 font-black flex items-center justify-center text-sm border border-indigo-200">
                      C
                    </div>
                    <div>
                      <div className="text-xs font-extrabold text-slate-900">Rank Level 3</div>
                      <div className="text-[10px] text-slate-500">Sovereign Analytical Scholar</div>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between text-[10px] font-bold text-slate-500">
                      <span>XP Progress</span>
                      <span>{academicXp} / {xpTarget} XP</span>
                    </div>
                    <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                      <div className="bg-indigo-600 h-full transition-all duration-500" style={{ width: `${(academicXp / xpTarget) * 100}%` }}></div>
                    </div>
                  </div>
                </div>

              </div>

              {/* Leaderboards (Middle/Right) */}
              <div className="lg:col-span-2 space-y-6">
                
                {/* Active Weekly Quests */}
                <div className="bg-white border border-slate-200 p-6 rounded-2xl shadow-sm space-y-4">
                  <div>
                    <h3 className="text-base font-extrabold text-slate-900">Active Scholastic Quests</h3>
                    <p className="text-xs text-slate-400">Complete tasks to unlock XP tiers and verified board credits.</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    
                    <div className="p-4 rounded-xl border border-rose-100 bg-rose-50/20 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] bg-rose-100 text-rose-700 uppercase font-black px-2 py-0.5 rounded">
                          Weekly Epic
                        </span>
                        <span className="text-[10px] text-slate-500 font-bold">1/3 Completed</span>
                      </div>
                      <div>
                        <h4 className="text-xs font-black text-slate-900">Matrix Alchemist Quest</h4>
                        <p className="text-[10px] text-slate-500 mt-1">Succeed in 3 Adaptive CBT trial sessions focusing on Algebra or Accounting adjustments.</p>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="w-2/3 bg-slate-100 h-1.5 rounded-full overflow-hidden">
                          <div className="bg-rose-500 h-full" style={{ width: '33%' }}></div>
                        </div>
                        <span className="text-[10px] font-bold text-rose-600">+450 XP</span>
                      </div>
                    </div>

                    <div className="p-4 rounded-xl border border-emerald-100 bg-emerald-50/20 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] bg-emerald-100 text-emerald-700 uppercase font-black px-2 py-0.5 rounded">
                          Daily Trial
                        </span>
                        <span className="text-[10px] text-emerald-500 font-bold">Progress Active</span>
                      </div>
                      <div>
                        <h4 className="text-xs font-black text-slate-900">Syntax Guard Sprint</h4>
                        <p className="text-[10px] text-slate-500 mt-1">Review the English complex preposition logic with the AI Tutor chat assistant panel.</p>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="w-2/3 bg-slate-100 h-1.5 rounded-full overflow-hidden">
                          <div className="bg-emerald-500 h-full" style={{ width: '0%' }}></div>
                        </div>
                        <span className="text-[10px] font-bold text-emerald-600">+120 XP</span>
                      </div>
                    </div>

                  </div>
                </div>

                {/* Main high score table */}
                <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6 space-y-4">
                  <div>
                    <h3 className="text-base font-extrabold text-slate-900">Regional Merit Standings</h3>
                    <p className="text-xs text-slate-400">Scholars on the Apogee network calibrated on accuracy metrics and streak days.</p>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs border-collapse">
                      <thead>
                        <tr className="border-b border-slate-100 text-slate-400 uppercase font-black text-[10px]">
                          <th className="py-3 px-2">Rank</th>
                          <th className="py-3 px-4">Candidate Scholar</th>
                          <th className="py-3 px-4">Elite Scholastic Title</th>
                          <th className="py-3 px-4 text-center">Avg Accuracy</th>
                          <th className="py-3 px-2 text-right">XP Points</th>
                        </tr>
                      </thead>
                      <tbody>
                        {highscoreLeaderboard.map((row) => {
                          const isSelf = row.name.includes("You");
                          return (
                            <tr 
                              key={row.rank} 
                              className={`border-b border-slate-100 last:border-0 hover:bg-slate-50 transition-colors
                                ${isSelf ? 'bg-indigo-50/40 text-indigo-900 font-semibold' : 'text-slate-700'}`}
                            >
                              <td className="py-4 px-2">
                                <span className={`w-6 h-6 rounded-lg flex items-center justify-center font-bold font-mono text-[11px]
                                  ${row.rank === 1 ? 'bg-amber-100 text-amber-700' : ''}
                                  ${row.rank === 2 ? 'bg-slate-200 text-slate-700' : ''}
                                  ${row.rank === 3 ? 'bg-orange-100 text-orange-700' : ''}
                                  ${row.rank > 3 ? 'bg-slate-50 text-slate-500' : ''}`}
                                >
                                  {row.rank}
                                </span>
                              </td>
                              <td className="py-4 px-4 flex items-center gap-2.5">
                                <div className={`w-8 h-8 rounded-full ${row.avatarBg} text-white font-bold flex items-center justify-center text-xs shrink-0 shadow-sm`}>
                                  {row.name.charAt(0)}
                                </div>
                                <div>
                                  <div className="font-extrabold text-slate-900 flex items-center gap-1.5">
                                    {row.name}
                                    <span className={`w-1.5 h-1.5 rounded-full inline-block
                                      ${row.status === 'Online' ? 'bg-emerald-500' : 'bg-slate-300'}`} 
                                    />
                                  </div>
                                  <div className="text-[10px] text-slate-400">Active Level {row.activeLevel}</div>
                                </div>
                              </td>
                              <td className="py-4 px-4">
                                <span className={`text-[10px] font-bold px-2 py-1 rounded-full border
                                  ${isSelf ? 'bg-indigo-100 border-indigo-200 text-indigo-700' : 'bg-slate-100 border-slate-200 text-slate-600'}`}>
                                  {row.badge}
                                </span>
                              </td>
                              <td className="py-4 px-4 text-center font-mono font-bold text-slate-900">
                                {row.avgAccuracy}
                              </td>
                              <td className="py-4 px-2 text-right font-mono font-black text-slate-900">
                                {row.score.toLocaleString()}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* --- TAB 4: VERIFICATION & PHYSICAL BOOKING --- */}
          {activeSubTab === 'verification' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-fade-in">
              
              {/* Left Column: Direct Workspace Liaison Booking Desk */}
              <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-6">
                <div>
                  <div className="inline-flex items-center gap-1 bg-purple-50 text-purple-700 text-[10px] font-black uppercase px-2.5 py-1 rounded">
                    Liaison Commit Linkages
                  </div>
                  <h3 className="text-base sm:text-lg font-extrabold text-slate-900 mt-2">Physical Tutorial Liaison Booking</h3>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                    Reserve direct, intensive physical tutorials seamlessly connected to your academic progress metrics.
                  </p>
                </div>

                {isLiaisonBooked ? (
                  <motion.div 
                    initial={{ scale: 0.98 }}
                    animate={{ scale: 1 }}
                    className="p-5 border border-emerald-200 bg-emerald-50/20 rounded-2xl space-y-4"
                  >
                    <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center">
                      <ShieldCheck className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="text-sm font-black text-emerald-900">Physical Consultation commits Reserved</h4>
                      <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                        Your tutoring reservation has been logged and synchronized on Apogee Eduworld operational registers. Meet <strong>{bookingTutor}</strong> on <strong>{bookingDate}</strong> at <strong>{bookingTime}</strong> inside the **{bookingLocation}** workspace cell.
                      </p>
                    </div>
                    <button
                      onClick={() => setIsLiaisonBooked(false)}
                      className="px-4 py-2 border border-slate-200 text-slate-600 hover:bg-slate-50 font-bold text-xs rounded-lg transition-all"
                    >
                      Modify booking parameters
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleBooking} className="space-y-4 text-xs">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      
                      <div className="space-y-1.5">
                        <label className="font-bold text-slate-500 uppercase tracking-wider">Tutorial Headquarters</label>
                        <select 
                          value={bookingLocation} 
                          onChange={(e) => setBookingLocation(e.target.value)}
                          className="w-full bg-white border border-slate-200 px-3.5 py-2.5 rounded-lg text-slate-700 font-semibold focus:border-indigo-500 transition-colors"
                        >
                          <option>Abuja Innovation HQ (Corporate Cell)</option>
                          <option>Lagos Mainland Tech-Lab (Yaba)</option>
                          <option>Port Harcourt Regional Hub</option>
                        </select>
                      </div>

                      <div className="space-y-1.5">
                        <label className="font-bold text-slate-500 uppercase tracking-wider">Academic Specialist</label>
                        <select 
                          value={bookingTutor}
                          onChange={(e) => setBookingTutor(e.target.value)}
                          className="w-full bg-white border border-slate-200 px-3.5 py-2.5 rounded-lg text-slate-700 font-semibold focus:border-indigo-500 transition-colors"
                        >
                          <option>Prof. Clement Onuh (A-Level Math)</option>
                          <option>Dr. Deborah Adenipekun (Grammar Specialist)</option>
                          <option>Apostle G. Emmanuel (Macroeconomics Specialist)</option>
                        </select>
                      </div>

                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="font-bold text-slate-500 uppercase tracking-wider">Preferred Liaison Date</label>
                        <input 
                          type="date"
                          value={bookingDate}
                          onChange={(e) => setBookingDate(e.target.value)}
                          className="w-full bg-white border border-slate-200 px-3.5 py-2.5 rounded-lg text-slate-700 font-semibold focus:border-indigo-500 transition-colors" 
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="font-bold text-slate-500 uppercase tracking-wider">Liaison Time Block</label>
                        <input 
                          type="time"
                          value={bookingTime}
                          onChange={(e) => setBookingTime(e.target.value)}
                          className="w-full bg-white border border-slate-200 px-3.5 py-2.5 rounded-lg text-slate-700 font-semibold" 
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="font-bold text-slate-500 uppercase tracking-wider">Core Lesson Topic Target</label>
                      <input 
                        type="text"
                        value={bookingSubject}
                        onChange={(e) => setBookingSubject(e.target.value)}
                        placeholder="e.g. Advanced Integral Calculus adjustments"
                        className="w-full bg-white border border-slate-200 px-3.5 py-2.5 rounded-lg text-slate-700 font-semibold" 
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-xs shadow-sm transition-all"
                    >
                      Lock Physical Reservation Block
                    </button>
                  </form>
                )}

                {/* Simulated workspace sync card */}
                <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
                    <FileSpreadsheet className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-black text-slate-900">Google Meet Consultation Fallback</h4>
                    <p className="text-[10px] text-slate-400 mt-1 leading-relaxed">
                      If geographical distance restricts attendance, real-time Google Meet integrations link directly to this committed time block. Your advisory email receives calendars commits instantly.
                    </p>
                  </div>
                </div>

              </div>

              {/* Right Column: Credential Verification Desk */}
              <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-6">
                <div>
                  <div className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-700 text-[10px] font-black uppercase px-2.5 py-1 rounded">
                    Public Verification Registry
                  </div>
                  <h3 className="text-base sm:text-lg font-extrabold text-slate-900 mt-2">Apogee Certificate Verification</h3>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                    Verify student credentials, certificates, and scores against our secure registry database.
                  </p>
                </div>

                <div className="space-y-4">
                  {/* Copy helper */}
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 space-y-2">
                    <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block">Copy preset lookups for testing:</span>
                    <div className="flex flex-wrap gap-2">
                      {presetCodes.map((item) => (
                        <button
                          key={item.code}
                          onClick={() => {
                            setVerifyCode(item.code);
                            handleVerifyCredential(item.code);
                          }}
                          className="bg-white hover:bg-indigo-50 border border-slate-200 text-slate-700 font-mono text-[9px] font-semibold py-1 px-2.5 rounded transition-all"
                          title={item.label}
                        >
                          {item.code}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Input form */}
                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <input
                        type="text"
                        placeholder="Enter clearance reference code (e.g. ACME-...)"
                        value={verifyCode}
                        onChange={(e) => setVerifyCode(e.target.value)}
                        className="w-full text-xs font-mono font-bold bg-white border border-slate-350 rounded-xl px-4 py-3.5 focus:border-indigo-500 text-slate-800"
                      />
                    </div>
                    <button
                      onClick={() => handleVerifyCredential()}
                      disabled={isVerifying}
                      className="px-5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1 border border-indigo-600 shadow-sm shrink-0"
                    >
                      {isVerifying ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <>
                          <Search className="w-3.5 h-3.5" />
                          Verify Lookups
                        </>
                      )}
                    </button>
                  </div>

                  {/* Drag and Drop simulate boxes */}
                  <div 
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    onClick={simulateFileUpload}
                    className={`border border-dashed p-6 rounded-2xl text-center cursor-pointer transition-all space-y-2
                      ${isDraggingCert ? 'border-indigo-500 bg-indigo-50/20' : 'border-slate-300 hover:border-slate-400 bg-slate-50/60'}`}
                  >
                    <Upload className="w-6 h-6 text-slate-450 mx-auto" />
                    <div>
                      <span className="text-xs font-bold text-indigo-600 hover:underline">Drag and drop academic transcripts file</span>
                      <span className="text-xs text-slate-400"> or click to select PDF / PNG certificate to parse metadata automatically</span>
                    </div>
                    {uploadedCertName && (
                      <span className="text-[10px] font-semibold text-emerald-600 flex items-center justify-center gap-1.5 mt-2 bg-emerald-50 py-1.5 px-3 rounded-lg border border-emerald-100 max-w-xs mx-auto">
                        <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                        {uploadedCertName}
                      </span>
                    )}
                  </div>

                  {/* Verification Response Display */}
                  {verificationResult && (
                    <motion.div 
                      initial={{ scale: 0.98, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="p-5 rounded-2xl bg-slate-900 border border-slate-850 text-white relative overflow-hidden font-mono shadow-xl space-y-4"
                    >
                      {/* Geometric watermarks simulation */}
                      <div className="absolute top-[-25px] right-[-25px] w-24 h-24 border border-indigo-500/20 rounded-full pointer-events-none"></div>
                      
                      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                        <div className="flex items-center gap-1.5 text-emerald-400 font-sans font-bold text-[10px] uppercase">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                          Ledger Clearance Authenticated
                        </div>
                        <span className="text-[9px] font-bold text-slate-500 bg-slate-800 px-2 py-0.5 rounded border border-slate-700">
                          ACME-PUB-REG
                        </span>
                      </div>

                      <div className="space-y-2.5 text-[11px] leading-relaxed">
                        <div className="flex justify-between border-b border-slate-800/60 pb-1.5">
                          <span className="text-slate-500">Candidate Scholar:</span>
                          <span className="text-slate-100 font-bold font-sans">{verificationResult.candidateName}</span>
                        </div>
                        <div className="flex justify-between border-b border-slate-800/60 pb-1.5">
                          <span className="text-slate-500">Subject Category:</span>
                          <span className="text-slate-200 text-right">{verificationResult.examCategory}</span>
                        </div>
                        <div className="flex justify-between border-b border-slate-800/60 pb-1.5">
                          <span className="text-slate-500">Verified Board Score:</span>
                          <span className="text-emerald-400 font-black">{verificationResult.verifiedScore}</span>
                        </div>
                        <div className="pt-2 text-[9px] text-slate-500 space-y-1">
                          <span className="block italic">Secure Verification Stamp:</span>
                          <span className="block p-2 bg-slate-950 text-slate-400 rounded border border-slate-850 break-all select-all select-none">
                            {verificationResult.cryptographicStamp}
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {verifyError && (
                    <motion.div 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="p-4 bg-rose-50 border border-rose-150 rounded-xl text-rose-700 flex items-start gap-2 text-xs"
                    >
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>{verifyError}</span>
                    </motion.div>
                  )}

                </div>
              </div>

            </div>
          )}

        </motion.div>
      </AnimatePresence>

      {/* --- FEATURE 1.5: FLOATING CHAT TUTOR OVERLAY --- */}
      <AnimatePresence>
        {isChatOpen && (
          <motion.div 
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 100 }}
            className="fixed bottom-6 right-6 w-full max-w-[380px] h-[500px] z-50 bg-white border border-slate-200 shadow-2xl rounded-2xl flex flex-col overflow-hidden"
          >
            {/* Header bar */}
            <div className="p-4 bg-slate-900 text-white flex items-center justify-between shadow-md shrink-0">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-rose-500 text-white font-extrabold flex items-center justify-center text-xs shadow-inner">
                  AP
                </div>
                <div>
                  <h4 className="text-xs font-black text-white leading-none">Apogee AI Cognitive Tutor</h4>
                  <span className="text-[10px] text-emerald-400 flex items-center gap-1.5 mt-1 leading-none">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                    Online (Gemini Model Active)
                  </span>
                </div>
              </div>
              <button 
                onClick={() => setIsChatOpen(false)}
                className="text-slate-400 hover:text-white transition-colors"
              >
                <RotateCcw className="w-4 h-4 text-slate-400" />
              </button>
            </div>

            {/* Chat message board */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50 text-xs">
              {chatMessages.map((msg, idx) => {
                const isAssistant = msg.role === 'assistant';
                return (
                  <div key={idx} className={`flex gap-2 items-start ${isAssistant ? '' : 'flex-row-reverse'}`}>
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center font-bold text-[10px] shrink-0 shadow-sm
                      ${isAssistant ? 'bg-indigo-600 text-white' : 'bg-slate-300 text-slate-600'}`}
                    >
                      {isAssistant ? 'A' : 'Y'}
                    </div>
                    <div className={`p-3 rounded-2xl max-w-[80%] leading-relaxed shadow-sm border
                      ${isAssistant ? 'bg-white border-slate-200 text-slate-800 rounded-tl-none' : 'bg-slate-900 border-slate-900 text-white rounded-tr-none'}`}
                    >
                      {msg.content}
                    </div>
                  </div>
                );
              })}
              {isSendingChat && (
                <div className="flex gap-2 items-center text-slate-400">
                  <Loader2 className="w-3.5 h-3.5 animate-spin text-indigo-600" />
                  <span>AI Tutor is drafting tutorial response...</span>
                </div>
              )}
            </div>

            {/* Chat inputs */}
            <form onSubmit={handleSendChatMessage} className="p-3 bg-white border-t border-slate-100 flex gap-2 shrink-0">
              <input
                type="text"
                placeholder="Ask tutorial topic conceptual doubt..."
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                className="flex-1 bg-slate-50 px-3.5 py-2.5 rounded-xl text-xs border border-slate-200 focus:border-indigo-500 outline-none text-slate-800"
              />
              <button
                type="submit"
                disabled={!chatInput.trim() || isSendingChat}
                className="p-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-40 text-white transition-opacity shrink-0 flex items-center justify-center shadow-sm"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Quick link button to open Floating AI chat if minimized */}
      {!isChatOpen && (
        <motion.button
          onClick={() => setIsChatOpen(true)}
          whileHover={{ scale: 1.05 }}
          className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-5 py-3.5 rounded-2xl shadow-2xl flex items-center gap-2.5 border border-slate-800"
        >
          <Sparkles className="w-4 h-4 text-rose-500 animate-pulse" />
          <span className="text-xs font-black tracking-wide uppercase">Open AI Tutor Expert</span>
        </motion.button>
      )}

    </div>
  );
}
