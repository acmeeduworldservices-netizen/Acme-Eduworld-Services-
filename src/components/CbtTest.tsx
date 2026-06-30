/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef, useMemo } from 'react';
import { 
  Award, 
  BookOpen, 
  Clock, 
  ArrowLeft, 
  ArrowRight, 
  RotateCcw, 
  Flag, 
  CheckCircle2, 
  XCircle, 
  AlertCircle, 
  ShieldCheck, 
  Bookmark, 
  Check, 
  ChevronDown, 
  ChevronUp, 
  FileText,
  Sparkles,
  HelpCircle,
  Calculator,
  MessageSquare,
  LineChart,
  Coins,
  Dna,
  FlaskConical,
  Atom,
  FileSpreadsheet,
  Cpu,
  Search,
  Lock,
  User,
  Save,
  Mail,
  Volume2,
  VolumeX,
  Share2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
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
import { CBT_QUESTIONS, CbtQuestion } from '../data/cbtQuestions';
import CbtPerformanceAnalytics from './CbtPerformanceAnalytics';

function getQuestionSubtopic(q: CbtQuestion): string {
  const text = q.question.toLowerCase();
  switch (q.subject) {
    case 'Mathematics':
      if (text.includes('log') || text.includes('quadratic') || text.includes('matrix') || text.includes('arithmetic progression') || text.includes('gp') || text.includes('solve')) {
        return "Algebra & Sequences";
      }
      if (text.includes('circle') || text.includes('sector') || text.includes('radius') || text.includes('perimeter') || text.includes('angle') || text.includes('geometry')) {
        return "Geometry & Trigonometry";
      }
      if (text.includes('integral') || text.includes('∫') || text.includes('limit') || text.includes('derivative') || text.includes('calculus')) {
        return "Calculus & Analysis";
      }
      if (text.includes('beads') || text.includes('bead') || text.includes('probability') || text.includes('die') || text.includes('coins')) {
        return "Probability & Stats";
      }
      return "General Mathematics";

    case 'Use of English':
      if (text.includes('preposition') || text.includes('clause') || text.includes('grammatically') || text.includes('tag') || text.includes('concord') || text.includes('spelled') || text.includes('spelling') || text.includes('sentence')) {
        return "Grammar & Concord";
      }
      if (text.includes('synonymous') || text.includes('opposite') || text.includes('idiom') || text.includes('word') || text.includes('meaning')) {
        return "Lexis & Idioms";
      }
      return "Comprehension & Syntax";

    case 'Economics':
      if (text.includes('demand') || text.includes('supply') || text.includes('price') || text.includes('elasticity') || text.includes('consumer') || text.includes('cost')) {
        return "Microeconomics";
      }
      if (text.includes('inflation') || text.includes('gdp') || text.includes('national income') || text.includes('monetary') || text.includes('banking') || text.includes('unemployment')) {
        return "Macroeconomics";
      }
      return "International Trade";

    case 'Commerce':
      if (text.includes('trade') || text.includes('retail') || text.includes('advertising') || text.includes('warehouse') || text.includes('wholesale')) {
        return "Trade & Distribution";
      }
      if (text.includes('finance') || text.includes('company') || text.includes('partner') || text.includes('shares') || text.includes('ownership')) {
        return "Business & Finance";
      }
      return "Legal & Communication";

    case 'Biology':
      if (text.includes('cell') || text.includes('mitosis') || text.includes('nucleus') || text.includes('tissue') || text.includes('respiration')) {
        return "Cellular Biology";
      }
      if (text.includes('gene') || text.includes('genotype') || text.includes('allele') || text.includes('inheritance') || text.includes('evolution') || text.includes('mutation')) {
        return "Genetics & Heredity";
      }
      return "Ecology & Anatomy";

    case 'Chemistry':
      if (text.includes('molar') || text.includes('solution') || text.includes('g/dm') || text.includes('mass') || text.includes('concentration') || text.includes('react')) {
        return "Stoichiometry & Calculations";
      }
      if (text.includes('organic') || text.includes('alkane') || text.includes('alkene') || text.includes('isomers') || text.includes('carbon')) {
        return "Organic Chemistry";
      }
      return "Physical Chemistry";

    case 'Physics':
      if (text.includes('force') || text.includes('velocity') || text.includes('speed') || text.includes('kinetic') || text.includes('energy') || text.includes('acceleration')) {
        return "Mechanics & Motion";
      }
      if (text.includes('optics') || text.includes('light') || text.includes('lens') || text.includes('wavelength') || text.includes('refraction') || text.includes('sound')) {
        return "Waves & Optics";
      }
      return "Thermal Physics";

    case 'Financial Accounting':
      if (text.includes('ledger') || text.includes('balance)sheet') || text.includes('journal') || text.includes('entry') || text.includes('debit') || text.includes('credit')) {
        return "Financial Statements";
      }
      if (text.includes('depreciation') || text.includes('asset') || text.includes('accrual') || text.includes('valuation')) {
        return "Valuations & Adjustments";
      }
      return "Double Entry & Theory";

    case 'ICT':
      if (text.includes('binary') || text.includes('storage') || text.includes('gb') || text.includes('mb') || text.includes('ram') || text.includes('rom') || text.includes('volatile')) {
        return "Data Systems & Hardware";
      }
      if (text.includes('protocol') || text.includes('dns') || text.includes('sql') || text.includes('topology') || text.includes('network') || text.includes('logic gate')) {
        return "Databases & Networking";
      }
      return "Software Systems";

    default:
      return "General Syllabus Core";
  }
}

const SUBJECTS_LIST = [
  'Mathematics', 
  'Use of English', 
  'Economics', 
  'Commerce', 
  'Biology', 
  'Chemistry', 
  'Physics', 
  'Financial Accounting', 
  'ICT',
  'Quantitative Reasoning',
  'Verbal Reasoning',
  'Management Accounting',
  'Cost Accounting',
  'Quantitative Analysis'
];

function getSubjectIcon(subject: string) {
  switch (subject) {
    case 'Mathematics':
      return Calculator;
    case 'Use of English':
      return MessageSquare;
    case 'Economics':
      return LineChart;
    case 'Commerce':
      return Coins;
    case 'Biology':
      return Dna;
    case 'Chemistry':
      return FlaskConical;
    case 'Physics':
      return Atom;
    case 'Financial Accounting':
      return FileSpreadsheet;
    case 'ICT':
      return Cpu;
    default:
      return BookOpen;
  }
}

export default function CbtTest() {
  // CBT Test Login states
  const [isCbtLoggedIn, setIsCbtLoggedIn] = useState(false);
  const [studentId, setStudentId] = useState('');
  const [studentEmail, setStudentEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [isResultSaved, setIsResultSaved] = useState(false);
  const [showAnalytics, setShowAnalytics] = useState<boolean>(false);

  // CBT Test Suite Configuration states
  const [selectedExam, setSelectedExam] = useState<string>('JAMB');
  const [selectedSubject, setSelectedSubject] = useState<string>('Mathematics');
  const [selectedLevel, setSelectedLevel] = useState<'OLevel' | 'ALevel'>('OLevel');
  const [timerPreset, setTimerPreset] = useState<number>(10); // in minutes, 0 means untimed
  const [isAdaptiveMode, setIsAdaptiveMode] = useState<boolean>(true);
  const [isTestRunning, setIsTestRunning] = useState<boolean>(false);
  const [subjectSearchQuery, setSubjectSearchQuery] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [isTtsEnabled, setIsTtsEnabled] = useState<boolean>(false);

  // Active Test running state
  const [questions, setQuestions] = useState<CbtQuestion[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({}); // questionId -> optionIndex
  const [flaggedQuestions, setFlaggedQuestions] = useState<Record<string, boolean>>({}); // questionId -> isFlagged
  const [timeLeft, setTimeLeft] = useState<number>(600); // in seconds
  const [initialTime, setInitialTime] = useState<number>(600); // store initial timer reference

  const [isTestSubmitted, setIsTestSubmitted] = useState<boolean>(false);

  // Stop TTS if user leaves or component unmounts
  useEffect(() => {
    return () => {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  // Text-To-Speech reader
  useEffect(() => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      if (isTtsEnabled && isTestRunning && !isTestSubmitted && questions[currentQuestionIndex]) {
        const q = questions[currentQuestionIndex];
        const textToRead = `Question ${currentQuestionIndex + 1}. ${q.question}. Options are: A. ${q.options[0]}. B. ${q.options[1]}. C. ${q.options[2]}. D. ${q.options[3]}.`;
        const utterance = new SpeechSynthesisUtterance(textToRead);
        utterance.rate = 0.9;
        window.speechSynthesis.speak(utterance);
      }
    }
  }, [currentQuestionIndex, isTtsEnabled, isTestRunning, isTestSubmitted, questions]);

  // Academic score history
  interface SubjectHistory {
    totalPassed: number;
    totalAttempted: number;
    lastScore: number;
  }

  const [overallHistory, setOverallHistory] = useState<Record<string, SubjectHistory>>(() => {
    const saved = localStorage.getItem('acme_cbt_academic_scores');
    if (saved) {
      try {
        return JSON.parse(saved) as Record<string, SubjectHistory>;
      } catch (e) {
        // Fallback
      }
    }
    return {
      'Mathematics': { totalPassed: 38, totalAttempted: 50, lastScore: 76 },
      'Use of English': { totalPassed: 42, totalAttempted: 50, lastScore: 84 },
      'Economics': { totalPassed: 35, totalAttempted: 50, lastScore: 70 },
      'Commerce': { totalPassed: 40, totalAttempted: 50, lastScore: 80 },
      'Biology': { totalPassed: 28, totalAttempted: 50, lastScore: 56 },
      'Chemistry': { totalPassed: 30, totalAttempted: 50, lastScore: 60 },
      'Physics': { totalPassed: 25, totalAttempted: 50, lastScore: 50 },
      'Financial Accounting': { totalPassed: 34, totalAttempted: 50, lastScore: 68 },
      'ICT': { totalPassed: 45, totalAttempted: 50, lastScore: 90 },
      'Quantitative Reasoning': { totalPassed: 0, totalAttempted: 0, lastScore: 0 },
      'Verbal Reasoning': { totalPassed: 0, totalAttempted: 0, lastScore: 0 },
      'Management Accounting': { totalPassed: 0, totalAttempted: 0, lastScore: 0 },
      'Cost Accounting': { totalPassed: 0, totalAttempted: 0, lastScore: 0 },
      'Quantitative Analysis': { totalPassed: 0, totalAttempted: 0, lastScore: 0 }
    };
  });

  const adaptiveStats = useMemo(() => {
    let answered = 0;
    let correct = 0;
    questions.forEach((q) => {
      const selected = selectedAnswers[q.id];
      if (selected !== undefined) {
        answered++;
        if (q.correctOptionIndex === selected) {
          correct++;
        }
      }
    });

    const accuracy = answered > 0 ? Math.round((correct / answered) * 100) : 100;
    
    // Cognitive level assessment
    let cognitiveLevel = 'Standard (Beginner)';
    let difficultyBonus = 'EASY (Adaptive Base)';
    let colorClass = 'text-blue-400 border-blue-900/35 bg-blue-950/40';

    if (accuracy >= 80) {
      cognitiveLevel = 'Master Academician';
      difficultyBonus = 'HARD (Dynamic Peak)';
      colorClass = 'text-emerald-400 border-emerald-900/40 bg-emerald-950/50';
    } else if (accuracy >= 50) {
      cognitiveLevel = 'Specialist Subject Lead';
      difficultyBonus = 'MEDIUM (Balanced Focus)';
      colorClass = 'text-amber-400 border-amber-900/30 bg-amber-950/40';
    }

    return { answered, correct, accuracy, cognitiveLevel, difficultyBonus, colorClass };
  }, [questions, selectedAnswers]);

  // Compile current attempt's topic-level breakdown
  const getTopicBreakdownData = () => {
    const topicCounts: Record<string, { total: number; correct: number }> = {};
    
    questions.forEach(q => {
      const topic = getQuestionSubtopic(q);
      if (!topicCounts[topic]) {
        topicCounts[topic] = { total: 0, correct: 0 };
      }
      topicCounts[topic].total++;
      if (selectedAnswers[q.id] === q.correctOptionIndex) {
        topicCounts[topic].correct++;
      }
    });

    return Object.entries(topicCounts).map(([topic, stats]) => {
      const percentage = stats.total > 0 ? Math.round((stats.correct / stats.total) * 100) : 0;
      return {
        topic,
        total: stats.total,
        correct: stats.correct,
        percentage,
        displayLabel: `${stats.correct}/${stats.total} (${percentage}%)`
      };
    });
  };

  // Compile overall history radar data
  const getOverallRadarData = () => {
    return Object.entries(overallHistory).map(([subj, stats]) => {
      const historyItem = stats as SubjectHistory;
      const averagePercent = historyItem.totalAttempted > 0 
        ? Math.round((historyItem.totalPassed / historyItem.totalAttempted) * 100) 
        : historyItem.lastScore;
      return {
        subject: subj,
        "Mastery %": averagePercent,
        "Recent Attempt": historyItem.lastScore,
        fullMark: 100
      };
    });
  };

  // Submission control
  const [showSubmitModal, setShowSubmitModal] = useState<boolean>(false);

  // Correction Expanded explains state
  const [expandedExplanations, setExpandedExplanations] = useState<Record<string, boolean>>({});

  // Keyboard Navigation listener enabled?
  const isShortcutActive = isTestRunning && !showSubmitModal && !isTestSubmitted;

  // Sound effects or notification feedback
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Auto level selection based on exams
  useEffect(() => {
    if (['GRE', 'GMAT', 'SAT', 'ACT', 'IJMB', 'CIBN', 'ICAN', 'ATSWA'].includes(selectedExam)) {
      setSelectedLevel('ALevel');
    } else {
      setSelectedLevel('OLevel');
    }
  }, [selectedExam]);

  const handleSubmitExamRef = useRef<((isAutoSubmit?: boolean) => void) | null>(null);

  // Timed Engine
  useEffect(() => {
    let interval: any = null;
    if (isTestRunning && !isTestSubmitted && timerPreset > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(interval);
            // Auto submit when countdown reaches zero
            if (handleSubmitExamRef.current) {
              setTimeout(() => { handleSubmitExamRef.current?.(true); }, 0);
            }
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isTestRunning, isTestSubmitted, timerPreset]);

  // Keyboard shortcut listener A, B, C, D and arrow keys
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isShortcutActive) return;

      const currentQuestion = questions[currentQuestionIndex];
      if (!currentQuestion) return;

      const key = e.key.toUpperCase();
      if (['A', 'B', 'C', 'D'].includes(key)) {
        const optionIndex = ['A', 'B', 'C', 'D'].indexOf(key);
        handleAnswerSelect(currentQuestion.id, optionIndex);
        triggerToast(`Selected option ${key}`);
      } else if (e.key === 'ArrowRight') {
        handleNextQuestion();
      } else if (e.key === 'ArrowLeft') {
        handlePrevQuestion();
      } else if (e.key === 'F' || e.key === 'f') {
        toggleFlagQuestion(currentQuestion.id);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isShortcutActive, questions, currentQuestionIndex]);

  // Find matching questions
  const getFilteredQuestions = () => {
    // Filter questions matching both subject & level primarily, or fallback to general matches
    let matches = CBT_QUESTIONS.filter(q => 
      q.subject.toLowerCase() === selectedSubject.toLowerCase() &&
      q.level === selectedLevel
    );

    // If we have custom questions matching this exact exam, sort them first
    matches = matches.filter(q => q.exams.includes(selectedExam));

    // If no exact match, fallback to just matching subject and level
    if (matches.length === 0) {
      matches = CBT_QUESTIONS.filter(q => 
        q.subject.toLowerCase() === selectedSubject.toLowerCase() &&
        q.level === selectedLevel
      );
    }

    // Still empty? Fallback to just matching subject
    if (matches.length === 0) {
      matches = CBT_QUESTIONS.filter(q => 
        q.subject.toLowerCase() === selectedSubject.toLowerCase()
      );
    }

    return matches;
  };

  const currentFilteredQuestions = getFilteredQuestions();

  // Helper trigger Toast
  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 2000);
  };

  // Start Exam Session
  const handleStartExam = async () => {
    try {
      setIsGenerating(true);
      triggerToast(`Generating AI questions for ${selectedSubject}...`);
      
      const response = await fetch('/api/generate-questions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          subject: selectedSubject,
          level: selectedLevel,
          count: 10
        })
      });

      if (!response.ok) {
        throw new Error('Failed to generate questions. Please make sure the Gemini API key is configured correctly.');
      }

      const data = await response.json();
      
      if (!data.questions || data.questions.length === 0) {
        throw new Error('No questions generated.');
      }

      setQuestions(data.questions);
      setCurrentQuestionIndex(0);
      setSelectedAnswers({});
      setFlaggedQuestions({});
      setExpandedExplanations({});
      setIsTestSubmitted(false);
      setIsResultSaved(false);
      
      if (timerPreset > 0) {
        setTimeLeft(timerPreset * 60);
        setInitialTime(timerPreset * 60);
      } else {
        setTimeLeft(0);
      }
      
      setIsTestRunning(true);
      triggerToast(`Generation successful! Simulation started!`);
    } catch (error: any) {
      console.error(error);
      triggerToast(error.message || 'Error occurred generating questions.');
    } finally {
      setIsGenerating(false);
    }
  };

  // State Updates
  const handleAnswerSelect = (questionId: string, optionIndex: number) => {
    // In untimed study mode, prevent changing the answer once it's been recorded and validated
    if (timerPreset === 0 && selectedAnswers[questionId] !== undefined) {
      return;
    }
    setSelectedAnswers(prev => ({
      ...prev,
      [questionId]: optionIndex
    }));
  };

  const toggleFlagQuestion = (questionId: string) => {
    setFlaggedQuestions(prev => {
      const isCurrentlyFlagged = !!prev[questionId];
      triggerToast(isCurrentlyFlagged ? "Removed review flag" : "Marked for review & flag added");
      return {
        ...prev,
        [questionId]: !isCurrentlyFlagged
      };
    });
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    }
  };

  const handlePrevQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    }
  };

  // Submit Exam Calculations
  const handleSaveAndEmailResult = () => {
    setIsResultSaved(true);
    let message = "Result saved to student profile.";
    
    // Evaluate total score for the email context (we rely on calculation metrics available at render)
    // To make sure we have accurate calculations in scope, we will dynamically fetch them or re-calculate
    const totalQ = questions.length;
    let correctC = 0;
    questions.forEach(q => {
      if (selectedAnswers[q.id] === q.correctOptionIndex) {
        correctC++;
      }
    });
    const percent = totalQ > 0 ? Math.round((correctC / totalQ) * 100) : 0;
    const gradeLabel = percent >= 80 ? 'Outstanding (A)' : percent >= 50 ? 'Pass Credit (C)' : 'Needs Academic Support';
    
    // Format Timer output for email
    const elapsedSecs = timerPreset > 0 ? (initialTime - timeLeft) : 0;
    const formattedElapsedTime = timerPreset === 0 ? "Untimed Study" : `${Math.floor(elapsedSecs / 60).toString().padStart(2, '0')}:${(elapsedSecs % 60).toString().padStart(2, '0')}`;

    const emailSubject = `CBT Assessment Result: ${selectedExam} - ${selectedSubject}`;
    const emailBody = `Student ID: ${studentId}\nExam: ${selectedExam}\nSubject: ${selectedSubject}\n\n-- FINAL SCORE --\nPercentage: ${percent}%\nGrade: ${gradeLabel}\n\nCorrect Answers: ${correctC} / ${totalQ}\nTotal Time Elapsed: ${formattedElapsedTime}\n\nTo practice further, visit ACME EduWorld CBT Portal.`;
    
    if (studentEmail) {
      window.location.href = `mailto:${studentEmail}?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;
      message = `Result saved to profile and email sent to ${studentEmail}.`;
    } else {
      window.location.href = `mailto:?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;
      message = "Email client opened. Please fill in the recipient address.";
    }

    triggerToast(message);
  };

  const handleShareCbtPortal = (e?: React.MouseEvent) => {
    if (e) e.preventDefault();
    const portalUrl = `${window.location.origin}?tab=cbt`;

    const copyToClipboard = () => {
      try {
        if (navigator.clipboard && window.isSecureContext) {
          navigator.clipboard.writeText(portalUrl)
            .then(() => triggerToast("CBT Portal Link copied! You can now send it to your students."))
            .catch(() => fallbackCopyText(portalUrl));
        } else {
          fallbackCopyText(portalUrl);
        }
      } catch (err) {
        fallbackCopyText(portalUrl);
      }
    };

    const fallbackCopyText = (text: string) => {
      const textArea = document.createElement("textarea");
      textArea.value = text;
      textArea.style.position = "fixed";
      textArea.style.top = "0";
      textArea.style.left = "0";
      textArea.style.width = "2em";
      textArea.style.height = "2em";
      textArea.style.padding = "0";
      textArea.style.border = "none";
      textArea.style.outline = "none";
      textArea.style.boxShadow = "none";
      textArea.style.background = "transparent";
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();
      try {
        document.execCommand('copy');
        triggerToast("CBT Portal Link copied! You can now send it to your students.");
      } catch (err) {
        triggerToast("Failed to copy link. Please manually copy the URL.");
      }
      document.body.removeChild(textArea);
    };

    copyToClipboard();
  };

  useEffect(() => {
    handleSubmitExamRef.current = handleSubmitExam;
  });

  const handleSubmitExam = (isAutoSubmit = false) => {
    setShowSubmitModal(false);
    setIsTestSubmitted(true);
    setIsTestRunning(false);

    // Calculate this attempt's score
    let finalCorrect = 0;
    questions.forEach(q => {
      if (selectedAnswers[q.id] === q.correctOptionIndex) {
        finalCorrect++;
      }
    });
    const finalTotal = questions.length;
    
    // Update historical mastery tracker for this subject
    setOverallHistory(prev => {
      const currentStats = prev[selectedSubject] || { totalPassed: 0, totalAttempted: 0, lastScore: 0 };
      const updatedStats = {
        totalPassed: currentStats.totalPassed + finalCorrect,
        totalAttempted: currentStats.totalAttempted + finalTotal,
        lastScore: finalTotal > 0 ? Math.round((finalCorrect / finalTotal) * 100) : 0
      };
      const updatedHistory = {
        ...prev,
        [selectedSubject]: updatedStats
      };
      try {
        localStorage.setItem('acme_cbt_academic_scores', JSON.stringify(updatedHistory));
      } catch (e) {
        console.error("Local storage error:", e);
      }
      return updatedHistory;
    });

    triggerToast(isAutoSubmit ? "Time elapsed! Automatic submission completed." : "Test submitted successfully! Analytics compiled.");
  };

  // Calculations
  const totalQuestions = questions.length;
  const answeredCount = Object.keys(selectedAnswers).length;
  const flaggedCount = Object.keys(flaggedQuestions).filter(k => flaggedQuestions[k]).length;
  
  let correctCount = 0;
  questions.forEach(q => {
    if (selectedAnswers[q.id] === q.correctOptionIndex) {
      correctCount++;
    }
  });

  const percentageScore = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;
  const timeSpentSeconds = timerPreset > 0 ? (initialTime - timeLeft) : 0;

  // Format Timer output
  const formatTime = (seconds: number) => {
    if (timerPreset === 0) return "∞ UNTIMED STUDY";
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const toggleExplanation = (questionId: string) => {
    setExpandedExplanations(prev => ({
      ...prev,
      [questionId]: !prev[questionId]
    }));
  };

  const resetSuite = () => {
    setIsTestRunning(false);
    setIsTestSubmitted(false);
    setIsResultSaved(false);
    setSelectedAnswers({});
    setFlaggedQuestions({});
    setQuestions([]);
  };

  const handleCbtLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentId || !password) {
      setLoginError('Student ID and password are required.');
      return;
    }
    // Simple mock validation for CBT Prep portal setup
    if (studentId.toLowerCase() === 'admin' || password === '1234') {
      setIsCbtLoggedIn(true);
      setLoginError('');
      triggerToast('Login successful. Access granted to CBT Prep.');
    } else {
      setLoginError('Invalid student ID or password.');
    }
  };

  return (
    <div id="cbt-online-prep-suite" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 relative">
      
      {/* Toast alert banner */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-24 left-1/2 -translate-x-1/2 z-50 bg-slate-900 border border-emerald-500/20 text-white text-xs py-2.5 px-6 rounded-full shadow-lg flex items-center gap-2 font-mono"
          >
            <Sparkles className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* LOGIN SCREEN */}
      {!isCbtLoggedIn && (
        <div className="max-w-md mx-auto bg-white border border-slate-200 rounded-3xl p-8 sm:p-10 shadow-sm relative overflow-hidden mt-10">
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-50/50 rounded-full blur-3xl -z-10" />
          
          <div className="mb-8 text-center space-y-4">
            <div className="inline-flex items-center justify-center w-14 h-14 bg-emerald-100 rounded-2xl mb-2 text-emerald-600 shadow-sm border border-emerald-200">
              <Lock className="w-7 h-7" />
            </div>
            <h2 className="text-2xl font-black text-slate-900 font-display">CBT Portal Login</h2>
            <p className="text-sm text-slate-500">Enter your student credentials to access the ACME remote CBT assessment pool.</p>
          </div>

          <form onSubmit={handleCbtLogin} className="space-y-5">
            {loginError && (
              <div className="bg-rose-50 border border-rose-200 text-rose-600 text-xs px-3 py-2 rounded-lg flex items-center justify-center gap-2">
                <AlertCircle className="w-4 h-4" />
                {loginError}
              </div>
            )}
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-widest mb-1.5">Student ID</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    value={studentId}
                    onChange={(e) => setStudentId(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none rounded-xl text-sm"
                    placeholder="e.g. ACME-2026-XYZ"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-widest mb-1.5">Student Email</label>
                <div className="relative">
                  <BookOpen className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="email"
                    value={studentEmail}
                    onChange={(e) => setStudentEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none rounded-xl text-sm"
                    placeholder="student@acmeeduworld.com.ng"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-widest mb-1.5">Password</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none rounded-xl text-sm"
                    placeholder="Enter assigned password"
                  />
                </div>
              </div>
            </div>
            
            <button
              type="submit"
              className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm tracking-wide uppercase py-3.5 rounded-xl shadow-md transition-colors mt-2"
            >
              Access Prep Portal
            </button>
            
            <button
              type="button"
              onClick={() => {
                setStudentId('ACME-2026-GUEST');
                setStudentEmail('demo.student@acmeeduworld.com');
                setPassword('1234');
                setIsCbtLoggedIn(true);
                const banner = document.createElement('div');
                banner.className = "fixed top-24 left-1/2 -translate-x-1/2 z-50 bg-slate-900 border border-emerald-500/20 text-white text-xs py-2.5 px-6 rounded-full shadow-lg flex items-center gap-2 font-mono";
                banner.innerText = "Access granted via pre-filled guest credentials";
                document.body.appendChild(banner);
                setTimeout(() => document.body.removeChild(banner), 2500);
              }}
              className="w-full bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-bold text-xs tracking-wider uppercase py-2.5 rounded-xl border border-emerald-200 mt-2 transition-all cursor-pointer flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4 text-emerald-650 animate-[pulse_2s_infinite]" />
              <span>Fast-Track Guest / Demo Access</span>
            </button>
            
            <p className="text-center text-[10px] text-slate-400 font-mono tracking-widest pt-4">
              SECURE ASSESSMENT PLATFORM v2.4
            </p>
            <div className="pt-2 border-t border-slate-100 flex justify-center">
              <button
                type="button"
                onClick={handleShareCbtPortal}
                className="text-xs font-bold text-emerald-600 hover:text-emerald-700 flex items-center gap-1.5 focus:outline-none"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>Share Portal Link</span>
              </button>
            </div>
          </form>
        </div>
      )}

      {/* SECTION 1: PRE-EXAM CONFIGURATION SCREEN */}
      {isCbtLoggedIn && !isTestRunning && !isTestSubmitted && !showAnalytics && (
        <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-10 shadow-sm relative overflow-hidden">
          
          <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-50/50 rounded-full blur-3xl -z-10" />
          
          {/* Section Heading Banner */}
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6 mb-8">
            <div className="max-w-3xl space-y-4">
              <div className="flex flex-wrap items-center gap-2 mb-4">
                <div className="inline-flex items-center gap-2 bg-emerald-50 border border-emerald-200/50 text-emerald-800 text-xs px-3.5 py-1.5 rounded-full font-bold uppercase font-mono tracking-wider">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Diagnostic Assessment Center</span>
                </div>
                <div className="inline-flex items-center gap-2 bg-slate-100 border border-slate-200/50 text-slate-700 text-xs px-3.5 py-1.5 rounded-full font-bold font-mono tracking-wider truncate max-w-full">
                  <User className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span className="truncate">Logged in as: {studentId}</span>
                  {studentEmail && <span className="text-slate-400 font-normal truncate">| {studentEmail}</span>}
                </div>
              </div>
              <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight leading-tight">
                ACME Computer-Based Test (CBT) Prep Portal
              </h1>
              <p className="text-slate-600 text-sm leading-relaxed">
                Achieve absolute mastery ahead of your national and international examinations. ACME's dynamic cognitive CBT platform feeds you expert, curriculum-aligned questions across foundational O'Level and A'Level disciplines. Practice under real-world timing profiles, compile instant markers, and inspect step-by-step academic explanations.
              </p>
            </div>
            
            <div className="shrink-0 flex items-center justify-start md:justify-end gap-3">
              <button
                onClick={() => setShowAnalytics(true)}
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-emerald-600 via-emerald-700 to-teal-700 hover:from-emerald-500 hover:to-teal-600 border border-emerald-500/20 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all shadow-md cursor-pointer select-none"
                title="View Performance Analytics & Study Planner"
              >
                <Sparkles className="w-4 h-4 text-amber-300 animate-[pulse_2s_infinite]" />
                <span>Analytics &amp; Study Planner</span>
              </button>
              <button
                onClick={handleShareCbtPortal}
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-slate-50 hover:bg-slate-100 text-slate-700 font-bold text-xs uppercase tracking-wider rounded-xl border border-slate-200 transition-colors"
                title="Send the portal to students"
              >
                <Share2 className="w-4 h-4 text-slate-400" />
                <span>Share Portal</span>
              </button>
            </div>
          </div>          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* COLUMN 1: SUBJECTS FILTER SIDEBAR */}
            <div className="lg:col-span-4 bg-slate-50 border border-slate-205 rounded-2xl p-5 space-y-4 flex flex-col">
              <div>
                <h3 className="text-xs uppercase font-mono tracking-wider text-slate-500 font-extrabold block mb-1">
                  Step 1: Choose Subject Bank
                </h3>
                <p className="text-[11px] text-slate-400">
                  Filter or select a diagnostic exam pool:
                </p>
              </div>

              {/* Subject Search and filter Box */}
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search assessment subjects..."
                  value={subjectSearchQuery}
                  onChange={(e) => setSubjectSearchQuery(e.target.value)}
                  className="w-full pl-8.5 pr-7 py-2 text-xs bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-emerald-500 hover:border-slate-300 transition-colors"
                />
                {subjectSearchQuery && (
                  <button 
                    onClick={() => setSubjectSearchQuery('')}
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-[9px] font-mono font-bold text-slate-400 hover:text-slate-600 bg-slate-100 rounded px-1"
                  >
                    Clear
                  </button>
                )}
              </div>

              {/* Scrollable list of subject banks */}
              <div className="space-y-1.5 max-h-[420px] overflow-y-auto pr-1 scrollbar-thin">
                {(() => {
                  const filtered = SUBJECTS_LIST.filter(sub => 
                    sub.toLowerCase().includes(subjectSearchQuery.toLowerCase())
                  );

                  if (filtered.length === 0) {
                    return (
                      <div className="text-center py-8 text-slate-450 text-xs font-mono">
                        No matches found
                      </div>
                    );
                  }

                  return filtered.map((subject) => {
                    const SubjectIcon = getSubjectIcon(subject);
                    const isSelected = selectedSubject === subject;
                    const count = CBT_QUESTIONS.filter(q => q.subject.toLowerCase() === subject.toLowerCase()).length || 50;

                    return (
                      <button
                        key={subject}
                        type="button"
                        onClick={() => setSelectedSubject(subject)}
                        className={`w-full text-left p-3 rounded-xl border transition-all flex items-center gap-3 relative cursor-pointer ${
                          isSelected
                            ? 'bg-slate-900 border-slate-900 text-white shadow-sm'
                            : 'bg-white border-slate-200 hover:border-slate-300 text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                          isSelected ? 'bg-emerald-500/20 text-emerald-300' : 'bg-slate-100 text-slate-550'
                        }`}>
                          <SubjectIcon className="w-4 h-4" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-extrabold truncate leading-tight select-none">{subject}</p>
                          <p className={`text-[9.5px] mt-0.5 font-mono ${isSelected ? 'text-emerald-300/80' : 'text-slate-450'}`}>
                            {count} Exam Questions
                          </p>
                        </div>
                        {isSelected && (
                          <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 absolute right-3 top-1/2 -translate-y-1/2" />
                        )}
                      </button>
                    );
                  });
                })()}
              </div>
            </div>

            {/* COLUMN 2: EXAM CONFIGURATION DETAILS AND METADATA */}
            <div className="lg:col-span-8 space-y-6">
              
              {/* Active Subject Module Indicator Banner */}
              <div className="bg-slate-900 text-white rounded-2xl p-4.5 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border border-slate-800 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-xl flex items-center justify-center shrink-0">
                    {(() => {
                      const Icon = getSubjectIcon(selectedSubject);
                      return <Icon className="w-5 h-5 text-emerald-400" />;
                    })()}
                  </div>
                  <div>
                    <span className="text-[9.5px] font-mono text-emerald-450 uppercase tracking-widest font-black block">Activated Question Bank</span>
                    <h2 className="font-display font-extrabold text-sm sm:text-base text-white">{selectedSubject} Module</h2>
                  </div>
                </div>
                <div className="bg-emerald-950/50 border border-emerald-900 px-3 py-1 text-emerald-400 text-[10px] font-mono font-bold rounded-lg shrink-0">
                  {CBT_QUESTIONS.filter(q => q.subject.toLowerCase() === selectedSubject.toLowerCase()).length || 50} ITEMS LOADED
                </div>
              </div>

              {/* Option row: Select Exam Board */}
              <div className="space-y-3 bg-white border border-slate-200/60 rounded-xl p-5">
                <label className="text-xs uppercase font-mono tracking-wider text-slate-500 font-extrabold block">
                  Step 2: Choose Target Examination Suite
                </label>
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-2">
                  {['WAEC', 'NECO', 'JAMB', 'GRE', 'GMAT', 'SAT', 'ACT', 'IJMB', 'CIBN', 'ICAN', 'ATSWA'].map((exam) => (
                    <button
                      key={exam}
                      type="button"
                      onClick={() => setSelectedExam(exam)}
                      className={`text-xs py-3 px-2.5 rounded-lg border text-center font-bold tracking-wide transition-all cursor-pointer ${
                        selectedExam === exam
                          ? 'bg-emerald-600 border-emerald-600 text-white shadow-md shadow-emerald-600/10'
                          : 'bg-slate-50 border-slate-200 hover:border-slate-300 text-slate-705'
                      }`}
                    >
                      {exam}
                    </button>
                  ))}
                </div>
              </div>

              {/* Option: Level & Target Timing */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 bg-white border border-slate-200/60 rounded-xl p-5">
                
                {/* Level selection */}
                <div className="space-y-3">
                  <label className="text-xs uppercase font-mono tracking-wider text-slate-500 font-extrabold block">
                    Step 3: Academic Standards Level
                  </label>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedLevel('OLevel')}
                      className={`flex-1 py-3 text-xs font-bold rounded-lg border transition-all cursor-pointer ${
                        selectedLevel === 'OLevel'
                          ? 'bg-emerald-50 border-emerald-300 text-emerald-950 font-black'
                          : 'bg-slate-50 border-slate-200 hover:bg-slate-100 text-slate-658'
                      }`}
                    >
                      O'LEVEL (Secondary/High)
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedLevel('ALevel')}
                      className={`flex-1 py-3 text-xs font-bold rounded-lg border transition-all cursor-pointer ${
                        selectedLevel === 'ALevel'
                          ? 'bg-emerald-50 border-emerald-300 text-emerald-950 font-black'
                          : 'bg-slate-50 border-slate-200 hover:bg-slate-105 text-slate-658'
                      }`}
                    >
                      A'LEVEL (Advanced/Prep)
                    </button>
                  </div>
                  <p className="text-[9.5px] text-slate-400 font-medium font-mono leading-normal">
                    *System flags A'Level for SAT/GRE/GMAT/ACT/IJMB/CIBN/ICAN/ATSWA automatically.
                  </p>
                </div>

                {/* Duration select */}
                <div className="space-y-3">
                  <label className="text-xs uppercase font-mono tracking-wider text-slate-500 font-extrabold block">
                    Step 4: Live Exam Target Clock Preset
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-1.5">
                    {[
                      { label: 'Timed Practice (5m)', value: 5 },
                      { label: 'Timed Practice (10m)', value: 10 },
                      { label: 'Untimed Study', value: 0 },
                    ].map((t) => (
                      <button
                        key={t.value}
                        type="button"
                        onClick={() => setTimerPreset(t.value)}
                        className={`py-3 text-[11px] font-bold rounded-lg border transition-all cursor-pointer ${
                          timerPreset === t.value
                            ? 'bg-emerald-50 border-emerald-300 text-emerald-950 font-black'
                            : 'bg-slate-50 border-slate-200 hover:bg-slate-105 text-slate-500'
                        }`}
                      >
                        {t.label}
                      </button>
                    ))}
                  </div>
                  <p className="text-[9.5px] text-slate-400 font-medium font-mono leading-normal">
                    *Choose Untimed Study mode for a flexible mental scratchpad with instant answer feedback.
                  </p>
                </div>

              </div>

              {/* Step 5: AI Adaptive Testing Cockpit */}
              <div className="bg-slate-50 border border-slate-200/60 rounded-xl p-5 space-y-3">
                <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3 text-left">
                  <div className="space-y-0.5">
                    <label className="text-xs uppercase font-mono tracking-wider text-slate-500 font-extrabold block">
                      Step 5: AI Cognitive Adaptive Board Mode
                    </label>
                    <p className="text-[11px] text-slate-500 font-semibold max-w-xl leading-relaxed">
                      Adjusts item load sequences dynamically based on candidate accuracy. Simulates dynamic cognitive level thresholds (Novice, Specialist, Master) on your running scoreboard.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsAdaptiveMode(!isAdaptiveMode)}
                    className={`py-2.5 px-4 rounded-xl border text-xs font-mono font-bold uppercase transition-all cursor-pointer whitespace-nowrap ${
                      isAdaptiveMode
                        ? 'bg-emerald-600 hover:bg-emerald-700 text-white border-emerald-600 shadow'
                        : 'bg-white border-slate-250 text-slate-500 hover:bg-slate-50'
                    }`}
                  >
                    {isAdaptiveMode ? '✓ Adaptive Enabled' : '✖ Adaptive Disabled'}
                  </button>
                </div>
              </div>

              {/* Assessment diagnostics metadata + Launch Section */}
              <div className="border-t border-slate-150 pt-6 grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
                
                {/* Left: Interactive Tip / Help Block */}
                <div className="md:col-span-7 bg-amber-50/50 border border-amber-200 text-slate-800 rounded-xl p-4 space-y-1">
                  <h4 className="font-display font-extrabold text-xs flex items-center gap-1.5 text-amber-900 select-none">
                    <HelpCircle className="w-4 h-4 text-amber-600 shrink-0" />
                    <span>Real-world CBT Simulation Configured</span>
                  </h4>
                  <p className="text-[11px] leading-relaxed text-slate-65c font-medium">
                    The exam builds dynamically. Press <kbd className="bg-white border select-none border-slate-250 px-1 py-0.5 rounded text-[9.5px] font-mono font-bold">A</kbd>, <kbd className="bg-white border select-none border-slate-250 px-1 py-0.5 rounded text-[9.5px] font-mono font-bold">B</kbd>, <kbd className="bg-white border select-none border-slate-250 px-1 py-0.5 rounded text-[9.5px] font-mono font-bold">C</kbd>, <kbd className="bg-white border select-none border-slate-250 px-1 py-0.5 rounded text-[9.5px] font-mono font-bold">D</kbd> or <kbd className="bg-white border select-none border-slate-250 px-1 py-0.5 rounded text-[9.5px] font-mono font-bold">L/R Arrows</kbd> for instant input answering. Answers are marked instantly inside.
                  </p>
                </div>

                {/* Right: Big start Exam CTA */}
                <div className="md:col-span-5">
                  <button
                    type="button"
                    onClick={handleStartExam}
                    disabled={isGenerating}
                    className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold uppercase tracking-wider text-xs py-4.5 rounded-xl shadow-lg transition-all text-center flex justify-center items-center gap-2 cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {isGenerating ? (
                      <>Generating AI Quiz...</>
                    ) : timerPreset === 0 ? (
                      <>Start Study Session (10 Questions)</>
                    ) : (
                      <>Start AI Exam (10 Questions)</>
                    )}
                  </button>
                </div>

              </div>

            </div>

          </div>

        </div>
      )}

      {/* SECTION 2: LIVE SIMULATOR EXAMINATION ARENA */}
      {isTestRunning && !isTestSubmitted && questions[currentQuestionIndex] && (
        <div className="bg-slate-900 text-white border border-slate-850 rounded-3xl overflow-hidden shadow-2xl">
          
          {/* Main Top Header Controller */}
          <div className="bg-slate-950 border-b border-slate-850 px-6 sm:px-8 py-5 flex flex-col sm:flex-row justify-between items-center gap-4">
            
            {/* Subject Banner block */}
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-lg flex items-center justify-center shrink-0">
                <FileText className="w-4 h-4 text-emerald-400" />
              </div>
              <div>
                <span className="text-[10px] font-mono tracking-widest text-emerald-400 uppercase font-black block">
                  {selectedExam} COGNITIVE BOARD
                </span>
                <h2 className="font-display font-black text-sm text-slate-100">
                  {selectedSubject} ({selectedLevel === 'OLevel' ? "O'Level" : "A'Level"})
                </h2>
              </div>
            </div>

            {/* Live Progress Metrics */}
            <div className="flex flex-wrap items-center justify-center gap-5 text-xs text-slate-300">
              
              {isAdaptiveMode && (
                <div className={`hidden md:flex items-center gap-3.5 px-3.5 py-1.5 rounded-xl border ${adaptiveStats.colorClass}`}>
                  <div className="text-left font-mono leading-tight">
                    <span className="text-[8px] text-slate-400 block uppercase font-extrabold">Cognitive Level</span>
                    <strong className="text-[11px] tracking-wide uppercase font-black">{adaptiveStats.cognitiveLevel}</strong>
                  </div>
                  <div className="text-left font-mono leading-tight border-l border-slate-800 pl-3.5">
                    <span className="text-[8px] text-slate-400 block uppercase font-extrabold">Difficulty Index</span>
                    <strong className="text-[11px] tracking-wide uppercase font-black">{adaptiveStats.difficultyBonus}</strong>
                  </div>
                  <div className="text-center font-mono leading-tight border-l border-slate-800 pl-3.5">
                    <span className="text-[8px] text-slate-400 block uppercase font-extrabold">Running Accuracy</span>
                    <strong className="text-[11px] tracking-wide font-black text-white">{adaptiveStats.accuracy}%</strong>
                  </div>
                </div>
              )}
              
              <div className="space-y-1 text-center font-mono">
                <span className="text-[10px] text-slate-500 block uppercase">Answered</span>
                <span className="text-white font-bold">{answeredCount} / {totalQuestions}</span>
              </div>

              {flaggedCount > 0 && (
                <div className="space-y-1 text-center font-mono bg-amber-950/40 px-2.5 py-0.5 rounded border border-amber-900/30 text-amber-400">
                  <span className="text-[9px] text-amber-500 block uppercase">Flagged</span>
                  <span className="font-black">{flaggedCount}</span>
                </div>
              )}

              {/* Timer Block */}
              <div className="flex items-center gap-2 bg-slate-900 border border-slate-800 px-4 py-2 rounded-xl">
                <Clock className={`w-4 h-4 ${timeLeft < 60 && timerPreset > 0 ? 'text-rose-500 animate-pulse' : 'text-emerald-400'}`} />
                <span className={`font-mono font-black text-sm tracking-widest ${timeLeft < 60 && timerPreset > 0 ? 'text-rose-400 animate-pulse' : 'text-white'}`}>
                  {formatTime(timeLeft)}
                </span>
              </div>

            </div>

            {/* Quick Submit Exam Arena option */}
            <div>
              <button
                type="button"
                onClick={() => setShowSubmitModal(true)}
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs py-2.5 px-5 rounded-lg shadow-sm transition-all uppercase tracking-wider cursor-pointer"
              >
                Submit Exam
              </button>
            </div>

          </div>

          {/* Quick Progress Bar tracker */}
          <div className="w-full h-1.5 bg-slate-850">
            <div 
              className="h-full bg-emerald-500 transition-all duration-300" 
              style={{ width: `${(answeredCount / totalQuestions) * 100}%` }}
            />
          </div>

          {/* Split Content layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
            
            {/* Left Hand: Question text & multi choice select options */}
            <div className="lg:col-span-8 p-6 sm:p-10 border-b lg:border-b-0 lg:border-r border-slate-850 space-y-8 flex flex-col justify-between min-h-[460px]">
              
              {/* Question container */}
              <div className="space-y-6">
                
                {/* ID badge header */}
                <div className="flex justify-between items-center">
                  <span className="text-[11px] font-mono text-slate-500">
                    Question Index <strong className="text-slate-300 text-xs">{currentQuestionIndex + 1}</strong> of <strong className="text-slate-300 text-xs">{totalQuestions}</strong>
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setIsTtsEnabled(!isTtsEnabled)}
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-bold border transition-colors ${
                        isTtsEnabled
                          ? 'bg-blue-950/40 border-blue-900 text-blue-400'
                          : 'border-slate-800 text-slate-400 hover:bg-slate-850 hover:text-white'
                      }`}
                    >
                      {isTtsEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
                      <span>{isTtsEnabled ? 'TTS On' : 'TTS Off'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleFlagQuestion(questions[currentQuestionIndex].id)}
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-bold border transition-colors ${
                        flaggedQuestions[questions[currentQuestionIndex].id]
                          ? 'bg-amber-950/40 border-amber-900 text-amber-400'
                          : 'border-slate-800 text-slate-400 hover:bg-slate-850 hover:text-white'
                      }`}
                    >
                      <Flag className={`w-3.5 h-3.5 ${flaggedQuestions[questions[currentQuestionIndex].id] ? 'fill-amber-400' : ''}`} />
                      <span>{flaggedQuestions[questions[currentQuestionIndex].id] ? 'Flagged for review' : 'Flag question'}</span>
                    </button>
                  </div>
                </div>

                {/* Question core stem */}
                <h3 className="font-sans font-black text-base sm:text-lg text-slate-100 leading-relaxed max-w-3xl">
                  {questions[currentQuestionIndex].question}
                </h3>

                {/* Options wrapper */}
                <div className="grid grid-cols-1 gap-3.5 pt-4">
                  {questions[currentQuestionIndex].options.map((option, idx) => {
                    const isSelected = selectedAnswers[questions[currentQuestionIndex].id] === idx;
                    const letter = ['A', 'B', 'C', 'D'][idx];
                    
                    const isUntimedMode = timerPreset === 0;
                    const hasAnswered = selectedAnswers[questions[currentQuestionIndex].id] !== undefined;
                    const isCorrectAnswer = questions[currentQuestionIndex].correctOptionIndex === idx;

                    let boxStyles = 'bg-slate-950/40 border-slate-800 hover:border-slate-700';
                    let letterStyles = 'bg-slate-900 border-slate-800 text-slate-400';

                    if (isUntimedMode && hasAnswered) {
                      if (isCorrectAnswer) {
                        boxStyles = 'bg-emerald-950/40 border-emerald-500/60 shadow-inner';
                        letterStyles = 'bg-emerald-500 border-emerald-500 text-slate-950';
                      } else if (isSelected) {
                        boxStyles = 'bg-rose-950/40 border-rose-500/60 shadow-inner';
                        letterStyles = 'bg-rose-500 border-rose-500 text-slate-950';
                      }
                    } else if (isSelected) {
                      boxStyles = 'bg-emerald-950/40 border-emerald-500/60 shadow-inner';
                      letterStyles = 'bg-emerald-500 border-emerald-500 text-slate-950';
                    }

                    return (
                      <motion.div
                        key={idx}
                        onClick={() => handleAnswerSelect(questions[currentQuestionIndex].id, idx)}
                        whileHover={{ scale: 1.005, backgroundColor: 'rgba(255,255,255,0.02)' }}
                        whileTap={{ scale: 0.995 }}
                        className={`flex items-center gap-4 p-4 rounded-xl border transition-all cursor-pointer ${boxStyles}`}
                      >
                        {/* Selector indicator */}
                        <div className={`w-7 h-7 rounded-lg font-mono font-bold text-xs flex items-center justify-center shrink-0 border transition-colors ${letterStyles}`}>
                          {letter}
                        </div>

                        {/* Option details text */}
                        <span className={`text-[13px] leading-relaxed flex-grow text-slate-100 font-medium`}>
                          {option}
                        </span>

                        {/* Shortcut Cue label on hover */}
                        <span className="hidden sm:block text-[10px] uppercase font-mono tracking-widest text-[#414856] font-bold">
                          Key {letter}
                        </span>
                      </motion.div>
                    );
                  })}
                </div>

                {/* Instant Feedback for Untimed Study Mode */}
                {timerPreset === 0 && selectedAnswers[questions[currentQuestionIndex].id] !== undefined && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`mt-6 p-5 rounded-2xl border ${
                      selectedAnswers[questions[currentQuestionIndex].id] === questions[currentQuestionIndex].correctOptionIndex 
                        ? 'bg-emerald-950/30 border-emerald-900/50' 
                        : 'bg-rose-950/30 border-rose-900/50'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      {selectedAnswers[questions[currentQuestionIndex].id] === questions[currentQuestionIndex].correctOptionIndex ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                      ) : (
                        <XCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                      )}
                      <div>
                        <h4 className={`text-sm font-bold mb-1 ${
                          selectedAnswers[questions[currentQuestionIndex].id] === questions[currentQuestionIndex].correctOptionIndex 
                            ? 'text-emerald-400' 
                            : 'text-rose-400'
                        }`}>
                          {selectedAnswers[questions[currentQuestionIndex].id] === questions[currentQuestionIndex].correctOptionIndex 
                            ? 'Correct! Great job.' 
                            : 'Incorrect.'}
                        </h4>
                        <p className="text-slate-300 text-xs leading-relaxed">
                          <span className="font-bold text-slate-200">Explanation:</span> {questions[currentQuestionIndex].explanation}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}

              </div>

              {/* Bottom Navigation buttons */}
              <div className="flex justify-between items-center border-t border-slate-850 pt-8 mt-10">
                <button
                  type="button"
                  onClick={handlePrevQuestion}
                  disabled={currentQuestionIndex === 0}
                  className={`flex items-center gap-2 px-5 py-3 rounded-xl border font-bold text-xs uppercase tracking-wider transition-all cursor-pointer ${
                    currentQuestionIndex === 0
                      ? 'border-slate-850 text-slate-600 cursor-not-allowed opacity-50'
                      : 'border-slate-800 text-slate-350 hover:bg-slate-850 hover:text-white'
                  }`}
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Previous</span>
                </button>

                <p className="text-[10px] text-slate-500 font-mono hidden sm:block">
                  Pro-tip: Keyboard arrow keys also work!
                </p>

                {currentQuestionIndex < totalQuestions - 1 ? (
                  <button
                    type="button"
                    onClick={handleNextQuestion}
                    className="flex items-center gap-2 px-6 py-3 bg-slate-850 hover:bg-slate-800 border border-slate-800 hover:border-slate-750 text-slate-100 rounded-xl font-bold text-xs uppercase tracking-wider transition-all cursor-pointer"
                  >
                    <span>Next question</span>
                    <ArrowRight className="w-4 h-4 text-emerald-400" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setShowSubmitModal(true)}
                    className="flex items-center gap-2 px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold text-xs uppercase tracking-wider transition-all cursor-pointer"
                  >
                    <span>Finalize submission</span>
                    <Check className="w-4 h-4" />
                  </button>
                )}
              </div>

            </div>

            {/* Right Hand: Question Navigator Grid indices */}
            <div className="lg:col-span-4 p-6 sm:p-8 bg-slate-950/40 space-y-6">
              
              <div className="flex justify-between items-center border-b border-slate-850 pb-3">
                <h4 className="font-mono font-bold text-xs uppercase text-slate-400">
                  Question Navigator
                </h4>
                <span className="text-[10px] font-mono font-medium text-slate-500">
                  Quick Jump Board
                </span>
              </div>

              {/* Instructions overview */}
              <div className="grid grid-cols-2 gap-3 text-[10px] font-mono text-slate-400">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded bg-emerald-500 shrink-0" />
                  <span>Answered ({answeredCount})</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded bg-amber-500 shrink-0" />
                  <span>Flagged ({flaggedCount})</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded bg-slate-800 shrink-0" />
                  <span>Unanswered</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded border border-emerald-500 shrink-0" />
                  <span>Active item</span>
                </div>
              </div>

              {/* Grids */}
              <div className="grid grid-cols-5 gap-2.5 pt-3">
                {questions.map((q, idx) => {
                  const isAnswered = selectedAnswers[q.id] !== undefined;
                  const isFlagged = flaggedQuestions[q.id];
                  const isActive = currentQuestionIndex === idx;

                  let boxClass = "bg-slate-800/40 text-slate-400 border border-slate-800/80";
                  if (isAnswered) boxClass = "bg-emerald-600 border-emerald-605 text-white shadow-sm shadow-emerald-600/10";
                  if (isFlagged) boxClass = "bg-amber-500 border-amber-505 text-white";
                  
                  return (
                    <button
                      key={q.id}
                      onClick={() => setCurrentQuestionIndex(idx)}
                      className={`h-10 rounded-lg text-xs font-mono font-black transition-all transform hover:scale-105 cursor-pointer flex items-center justify-center relative ${boxClass} ${
                        isActive ? 'ring-2 ring-emerald-450 ring-offset-2 ring-offset-slate-900 border-white' : ''
                      }`}
                    >
                      <span>{idx + 1}</span>
                      {isActive && <div className="absolute -bottom-1 w-2 h-1 bg-emerald-400 rounded-full" />}
                    </button>
                  );
                })}
              </div>

              {/* Action Board Help alert */}
              <div className="bg-slate-900 border border-slate-850 p-4 rounded-xl space-y-3 font-sans mt-8">
                <h5 className="text-xs font-bold text-slate-200 flex items-center gap-1.5">
                  <AlertCircle className="w-3.5 h-3.5 text-amber-500 shrink-0 animate-pulse" />
                  <span>Submission Warnings</span>
                </h5>
                <p className="text-[11px] leading-relaxed text-slate-400">
                  On submission, the system evaluates all answers instantly using current marking criteria. You can preview corrections and read detailed didactic explanations on the outcome board.
                </p>
              </div>

            </div>

          </div>

        </div>
      )}

      {/* SECTION 3: SUBMIT CONFIRMATION DIALOG MODAL */}
      {showSubmitModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl space-y-6"
          >
            <div className="text-center space-y-3">
              <div className="w-12 h-12 bg-amber-50 rounded-full flex items-center justify-center mx-auto text-amber-600 border border-amber-200">
                <AlertCircle className="w-6 h-6" />
              </div>
              <h3 className="font-display font-black text-slate-900 text-lg">
                Submit Practice Assessment?
              </h3>
              <p className="text-slate-600 text-xs leading-relaxed max-w-sm mx-auto">
                Are you sure you want to finalize and submit this test for grading? You will receive an instant marking sheet and full corrections.
              </p>
            </div>

            {/* Warn if unanswered questions */}
            {answeredCount < totalQuestions && (
              <div className="bg-amber-50 border border-amber-250 rounded-xl p-4 text-xs space-y-1.5 text-amber-900 font-medium">
                <div className="flex items-center gap-1">
                  <AlertCircle className="w-4 h-4 shrink-0 text-amber-600" />
                  <span className="font-bold">Caution: Unanswered Items Present</span>
                </div>
                <p className="text-[11px] text-slate-700 leading-normal font-sans">
                  You have answered {answeredCount} out of {totalQuestions} questions. There are {totalQuestions - answeredCount} unanswered questions remaining.
                </p>
              </div>
            )}

            {/* Modal actions */}
            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={() => setShowSubmitModal(false)}
                className="flex-1 py-3 text-slate-700 hover:text-slate-905 bg-slate-100 font-mono font-bold rounded-xl text-xs uppercase tracking-wide text-center"
              >
                Go back & review
              </button>
              <button
                type="button"
                onClick={() => handleSubmitExam(false)}
                className="flex-1 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-mono font-bold rounded-xl text-xs uppercase tracking-wide text-center"
              >
                Yes, Submit Now
              </button>
            </div>

          </motion.div>
        </div>
      )}

      {/* SECTION 4: REAL-TIME ASSESSMENT MARKED RESULTS CENTER */}
      {isTestSubmitted && (
        <div className="space-y-8 animate-fade-in">
          
          {/* Main Scoring Card Panel */}
          <div className="bg-white border border-slate-200 shadow-lg rounded-3xl p-6 sm:p-10 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-50 rounded-full blur-3xl -z-10" />
            
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              
              {/* Grading circle */}
              <div className="md:col-span-4 flex flex-col items-center justify-center text-center space-y-4 border-b md:border-b-0 md:border-r border-slate-100 pb-6 md:pb-0 md:pr-8">
                
                {/* Visual circle bar representation */}
                <div className="relative w-36 h-36 flex items-center justify-center">
                  
                  {/* Circle background */}
                  <svg className="w-full h-full transform -rotate-90">
                    <circle cx="72" cy="72" r="64" stroke="#f1f5f9" strokeWidth="8" fill="transparent" />
                    <circle 
                      cx="72" 
                      cy="72" 
                      r="64" 
                      stroke={percentageScore >= 80 ? '#059669' : percentageScore >= 50 ? '#d97706' : '#e11d48'} 
                      strokeWidth="8" 
                      fill="transparent" 
                      strokeDasharray={402}
                      strokeDashoffset={402 - (402 * percentageScore) / 100}
                      className="transition-all duration-1000"
                    />
                  </svg>
                  
                  <div className="absolute space-y-1">
                    <span className="font-display font-black text-3xl text-slate-900 block font-mono">
                      {percentageScore}%
                    </span>
                    <span className="text-[10px] text-slate-500 uppercase tracking-widest font-bold block">
                      Graded Score
                    </span>
                  </div>

                </div>

                <div>
                  <h3 className="font-display font-black text-slate-850 text-sm">
                    {percentageScore >= 80 
                      ? 'Grade: Outstanding (A)' 
                      : percentageScore >= 50 
                        ? 'Grade: Pass Credit (C)' 
                        : 'Grade: Needs Academic Support'}
                  </h3>
                  <p className="text-[11px] text-slate-500 font-medium font-mono tracking-wide mt-1 uppercase">
                    {selectedExam} • {selectedSubject}
                  </p>
                </div>

              </div>

              {/* Score text and diagnostics feedback */}
              <div className="md:col-span-8 space-y-6">
                
                <div className="space-y-2">
                  <div className="inline-flex items-center gap-1.5 bg-emerald-50 border border-emerald-200/50 text-emerald-800 text-[10px] px-3 py-1 rounded-full font-bold font-mono uppercase tracking-wider">
                    <Award className="w-3 h-3" />
                    <span>Grading Assessment Complete</span>
                  </div>
                  <h2 className="font-display font-extrabold text-2xl text-slate-900 tracking-tight">
                    {percentageScore >= 80 
                      ? 'Congratulations on an Academic Distinction!' 
                      : percentageScore >= 50 
                        ? 'Solid Competence Established.' 
                        : 'Opportunity for Immediate Pedagogical Growth'}
                  </h2>
                  <p className="text-slate-600 text-xs leading-relaxed font-sans">
                    {percentageScore >= 80 
                      ? 'You demonstrate exceptional analytical control over this syllabus domain. Your preparation meets international expectations. Continue utilizing diagnostic benchmarks to guard your knowledge edge.' 
                      : percentageScore >= 50 
                        ? 'Your test reflects fundamental academic familiarity. Your conceptual foundation is strong, but reviewing the specific corrections and formulae below will secure a top-bracket scorecard.' 
                        : 'This assessment reveals conceptual gaps in the syllabus. ACME recommends enrolling in our targeted preparatory cohorts where professional tutors provide rigorous 1-on-1 coaching models.'}
                  </p>
                </div>

                {/* Score Micro indicators grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-50 border border-slate-200/50 rounded-2xl p-4 text-xs font-mono">
                  
                  <div className="text-center space-y-1.5 p-2 rounded-xl bg-white border border-slate-200/40">
                    <span className="text-slate-500 block text-[9.5px] uppercase">Questions</span>
                    <span className="text-slate-900 font-bold block text-sm">{totalQuestions} Items</span>
                  </div>

                  <div className="text-center space-y-1.5 p-2 rounded-xl bg-white border border-slate-200/40">
                    <span className="text-slate-500 block text-[9.5px] uppercase">Correct</span>
                    <span className="text-emerald-700 font-bold block text-sm">{correctCount} of {totalQuestions}</span>
                  </div>

                  <div className="text-center space-y-1.5 p-2 rounded-xl bg-white border border-slate-200/40">
                    <span className="text-rose-500 block text-[9.5px] uppercase">Incorrect</span>
                    <span className="text-rose-700 font-bold block text-sm">{totalQuestions - correctCount} Items</span>
                  </div>

                  <div className="text-center space-y-1.5 p-2 rounded-xl bg-white border border-slate-200/40">
                    <span className="text-slate-500 block text-[9.5px] uppercase">Grades state</span>
                    <span className={`font-bold block text-sm ${percentageScore >= 50 ? 'text-emerald-700' : 'text-rose-700'}`}>
                      {percentageScore >= 80 ? 'EXCELLENT' : percentageScore >= 50 ? 'CREDIT' : 'RETAKE'}
                    </span>
                  </div>

                </div>

                {/* Return actions */}
                <div className="pt-2 flex flex-col xl:flex-row flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={resetSuite}
                    className="bg-slate-900 hover:bg-slate-800 text-white font-mono font-bold text-xs uppercase tracking-wider py-3.5 px-6 rounded-xl shadow-md transition-all cursor-pointer flex items-center justify-center gap-2"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Practice Another Subject</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleStartExam}
                    disabled={isGenerating}
                    className="border border-slate-200 hover:border-slate-300 bg-white hover:bg-slate-50 text-slate-700 font-mono font-bold text-xs uppercase tracking-wider py-3.5 px-6 rounded-xl transition-all cursor-pointer text-center block disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {isGenerating ? 'Generating...' : 'Retake This Exam Attempt'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      resetSuite();
                      setShowAnalytics(true);
                    }}
                    className="border border-emerald-200 hover:border-emerald-300 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-mono font-bold text-xs uppercase tracking-wider py-3.5 px-6 rounded-xl transition-all cursor-pointer text-center flex items-center justify-center gap-2"
                  >
                    <Sparkles className="w-4 h-4 text-emerald-550 animate-[pulse_2s_infinite]" />
                    <span>Analytics &amp; Study Planner</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleSaveAndEmailResult}
                    disabled={isResultSaved}
                    className="border border-emerald-200 hover:border-emerald-300 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-mono font-bold text-xs uppercase tracking-wider py-3.5 px-6 rounded-xl transition-all cursor-pointer text-center flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isResultSaved ? <CheckCircle2 className="w-4 h-4" /> : <Save className="w-4 h-4" />}
                    <span>{isResultSaved ? 'Saved & Emailed' : 'Save & Email Result'}</span>
                  </button>
                </div>

              </div>

            </div>

          </div>

          {/* SECTION 4A: COGNITIVE EVALUATION & DIAGNOSTIC ANALYTICS */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-fade-in">
            
            {/* Topic-Level horizontal bar chart */}
            <div className="bg-white border border-emerald-950/10 shadow-lg shadow-emerald-950/5 rounded-3xl p-6 sm:p-8 space-y-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Sparkles className="w-4 h-4 text-emerald-650" />
                  <h3 className="font-display font-black text-emerald-950 text-xs sm:text-sm uppercase tracking-wider">
                    Topic-Level Diagnostics ({selectedSubject})
                  </h3>
                </div>
                <p className="text-[11px] text-slate-500 leading-relaxed font-sans">
                  Evaluation breakdown across key syllabus sections in this specific practice attempt. Review this profile to refine your study targets.
                </p>
              </div>

              {/* Chart container */}
              <div className="h-64 sm:h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={getTopicBreakdownData()}
                    layout="vertical"
                    margin={{ top: 10, right: 30, left: 10, bottom: 5 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#e2e8f0" />
                    <XAxis type="number" domain={[0, 100]} stroke="#6366f1" fontSize={10} fontFamily="monospace" />
                    <YAxis dataKey="topic" type="category" width={120} stroke="#4f46e5" fontSize={9} fontWeight="bold" />
                    <Tooltip 
                      formatter={(value: any, name: any, props: any) => [`${value}% Accuracy`, `Count: ${props.payload.correct} of ${props.payload.total}`]}
                      contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0', fontFamily: 'monospace', fontSize: '11px' }}
                    />
                    <Bar dataKey="percentage" radius={[0, 4, 4, 0]} barSize={14}>
                      {getTopicBreakdownData().map((entry, index) => {
                        const color = entry.percentage >= 80 ? '#4f46e5' : entry.percentage >= 50 ? '#f59e0b' : '#f43f5e';
                        return <Cell key={`cell-${index}`} fill={color} />;
                      })}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="border-t border-slate-100 pt-4 flex justify-between text-[10px] font-mono select-none">
                <div className="flex items-center gap-1.5 text-emerald-700">
                  <span className="w-2.5 h-2.5 rounded bg-emerald-600" />
                  <span>Distinction (≥80%)</span>
                </div>
                <div className="flex items-center gap-1.5 text-amber-750">
                  <span className="w-2.5 h-2.5 rounded bg-amber-500" />
                  <span>Pass Credit (50-79%)</span>
                </div>
                <div className="flex items-center gap-1.5 text-rose-600">
                  <span className="w-2.5 h-2.5 rounded bg-rose-500" />
                  <span>Review Needed (&lt;50%)</span>
                </div>
              </div>
            </div>

            {/* Radar representation cross-subject */}
            <div className="bg-white border border-emerald-950/10 shadow-lg shadow-emerald-950/5 rounded-3xl p-6 sm:p-8 space-y-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Award className="w-4 h-4 text-amber-500" />
                  <h3 className="font-display font-black text-emerald-950 text-xs sm:text-sm uppercase tracking-wider">
                    Syllabus Mastery Profile (All Boards)
                  </h3>
                </div>
                <p className="text-[11px] text-slate-500 leading-relaxed font-sans">
                  Your cumulative syllabus preparation scores indexed across all core test banks. Practice multiple subjects to expand and balance your cognitive radar.
                </p>
              </div>

              <div className="h-64 sm:h-72 w-full flex items-center justify-center">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart cx="50%" cy="50%" outerRadius="75%" data={getOverallRadarData()}>
                    <PolarGrid stroke="#e2e8f0" />
                    <PolarAngleAxis dataKey="subject" stroke="#059669" fontSize={8} fontWeight="bold" />
                    <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="#cbd5e1" fontSize={8} />
                    <Radar
                      name="Accuracy Mastery %"
                      dataKey="Mastery %"
                      stroke="#047857"
                      fill="#10b981"
                      fillOpacity={0.25}
                    />
                    <Radar
                      name="Latest Practice Attempt"
                      dataKey="Recent Attempt"
                      stroke="#fbbf24"
                      fill="#f59e0b"
                      fillOpacity={0.15}
                    />
                    <Tooltip 
                      contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0', fontFamily: 'monospace', fontSize: '11px' }}
                    />
                    <Legend wrapperStyle={{ fontSize: '9px', fontFamily: 'monospace' }} />
                  </RadarChart>
                </ResponsiveContainer>
              </div>

              <div className="bg-emerald-50/50 border border-emerald-100 p-3.5 rounded-2xl text-[10px] text-slate-600 leading-normal font-sans text-center">
                Your current overall Cognitive Prep Index (CPI) lists at{" "} 
                <strong className="text-emerald-950 font-black">
                  {(() => {
                    const totalHistoryItems = Object.values(overallHistory) as SubjectHistory[];
                    const sumPercent = totalHistoryItems.reduce((acc: number, current: SubjectHistory) => {
                      const accVal = current.totalAttempted > 0 
                        ? Math.round((current.totalPassed / current.totalAttempted) * 100) 
                        : current.lastScore;
                      return acc + accVal;
                    }, 0);
                    return Math.round(sumPercent / Math.max(1, totalHistoryItems.length));
                  })()}% Mastery
                </strong>{" "}
                across your secondary curriculum!
              </div>
            </div>

          </div>

          {/* SECTION 4B: TARGETED QUESTION BY QUESTION DETAILED CORRECTIONS SHEET */}
          <div className="space-y-5">
            
            <div className="flex items-center gap-2 border-b border-slate-200 pb-3">
              <BookOpen className="w-5 h-5 text-emerald-600 shrink-0" />
              <h3 className="font-display font-extrabold text-lg text-slate-900">
                Detailed Correction Ledger & Explanations
              </h3>
            </div>

            <p className="text-xs text-slate-500 max-w-xl font-medium">
              See how your choices graded against correct options. Click a question's <strong className="text-slate-850">"Academic Explanation"</strong> bar to preview details, pedagogical rules, formulae, and step-by-step solutions compiled by ACME teachers.
            </p>

            {/* Iterating questions corrections */}
            <div className="space-y-4 pt-2">
              {questions.map((q, idx) => {
                const userSelectedIdx = selectedAnswers[q.id];
                const isCorrect = userSelectedIdx === q.correctOptionIndex;
                const letterSelected = userSelectedIdx !== undefined ? ['A', 'B', 'C', 'D'][userSelectedIdx] : 'None (Skipped)';
                const correctLetter = ['A', 'B', 'C', 'D'][q.correctOptionIndex];
                const isExplainExpanded = !!expandedExplanations[q.id];

                return (
                  <div 
                    key={q.id}
                    className={`bg-white border rounded-2xl p-5 md:p-6 shadow-2xs transition-all ${
                      isCorrect 
                        ? 'border-emerald-200 hover:border-emerald-300' 
                        : userSelectedIdx === undefined
                          ? 'border-slate-200 hover:border-slate-350'
                          : 'border-rose-200 hover:border-rose-300'
                    }`}
                  >
                    
                    {/* Header: Score State and Index */}
                    <div className="flex justify-between items-center mb-4">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-bold">
                        Question {idx + 1}
                      </span>
                      
                      <div className="flex items-center gap-1.5 font-mono font-bold text-xs">
                        {userSelectedIdx === undefined ? (
                          <span className="text-slate-500 bg-slate-100 border border-slate-200 px-2 py-0.5 rounded text-[10px] uppercase">
                            SKIPPED
                          </span>
                        ) : isCorrect ? (
                          <span className="text-emerald-800 bg-emerald-50 border border-emerald-250 px-2 py-0.5 rounded text-[10px] uppercase flex items-center gap-1">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                            <span>CORRECT</span>
                          </span>
                        ) : (
                          <span className="text-rose-800 bg-rose-50 border border-rose-250 px-2 py-0.5 rounded text-[10px] uppercase flex items-center gap-1">
                            <XCircle className="w-3.5 h-3.5 text-rose-600" />
                            <span>INCORRECT</span>
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Question text */}
                    <p className="font-sans font-extrabold text-sm sm:text-base text-slate-900 leading-relaxed mb-4">
                      {q.question}
                    </p>

                    {/* Displays static choices with highlighting */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 my-4">
                      {q.options.map((opt, oIdx) => {
                        const isOptionSelected = userSelectedIdx === oIdx;
                        const isOptionCorrect = q.correctOptionIndex === oIdx;
                        const optLetter = ['A', 'B', 'C', 'D'][oIdx];

                        let optionBoxClass = "border-slate-200 bg-slate-50 text-slate-800";
                        if (isOptionCorrect) {
                          optionBoxClass = "border-emerald-300 bg-emerald-50 text-emerald-950 font-semibold";
                        } else if (isOptionSelected && !isCorrect) {
                          optionBoxClass = "border-rose-300 bg-rose-50 text-rose-950";
                        }

                        return (
                          <div key={oIdx} className={`border text-xs py-2.5 px-3.5 rounded-lg flex items-center gap-2.5 ${optionBoxClass}`}>
                            <div className={`w-5 h-5 rounded-md text-[10px] font-mono font-black flex items-center justify-center shrink-0 border ${
                              isOptionCorrect 
                                ? 'bg-emerald-600 border-emerald-600 text-white' 
                                : isOptionSelected 
                                  ? 'bg-rose-600 border-rose-600 text-white' 
                                  : 'bg-slate-200 border-slate-300 text-slate-600'
                            }`}>
                              {optLetter}
                            </div>
                            <span className="leading-tight">{opt}</span>
                          </div>
                        );
                      })}
                    </div>

                    {/* Score summary line */}
                    <div className="flex flex-wrap items-center gap-4 text-xs font-mono py-2 text-slate-650 bg-slate-50/50 rounded-xl px-4 border border-slate-100">
                      <div>
                        <span>Your choice:</span>{" "}
                        <strong className={isCorrect ? "text-emerald-700 font-extrabold" : "text-rose-700 font-extrabold"}>
                          {letterSelected}
                        </strong>
                      </div>
                      <div className="hidden sm:block text-slate-300">|</div>
                      <div>
                        <span>Correct choice:</span>{" "}
                        <strong className="text-emerald-700 font-extrabold">
                          {correctLetter}
                        </strong>
                      </div>
                    </div>

                    {/* Interactive explanation collapsable button */}
                    <div className="mt-4">
                      <button
                        type="button"
                        onClick={() => toggleExplanation(q.id)}
                        className={`w-full flex items-center justify-between p-3 rounded-xl border text-xs font-bold transition-all text-left ${
                          isExplainExpanded
                            ? 'bg-slate-900 text-white border-slate-900'
                            : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-200/50'
                        }`}
                      >
                        <span className="flex items-center gap-1.5 font-mono">
                          <Bookmark className={`w-3.5 h-3.5 ${isExplainExpanded ? 'text-emerald-400' : 'text-slate-550'}`} />
                          <span>ACME Didactic Exposition / Academic Solution</span>
                        </span>
                        {isExplainExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                      </button>

                      <AnimatePresence>
                        {isExplainExpanded && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1, transition: { duration: 0.25 } }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden bg-slate-950 text-slate-200 px-4 py-4 rounded-b-xl border-x border-b border-slate-900 leading-relaxed text-xs space-y-2 font-mono"
                          >
                            <span className="text-[10px] text-emerald-400 font-black tracking-widest block uppercase">
                              GRADING RATIONAL EXPLAINER
                            </span>
                            <p className="text-slate-300">
                              {q.explanation}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                  </div>
                );
              })}
            </div>

          </div>

        </div>
      )}

      {isCbtLoggedIn && showAnalytics && (
        <CbtPerformanceAnalytics 
          overallHistory={overallHistory}
          studentId={studentId}
          onBack={() => setShowAnalytics(false)}
        />
      )}

    </div>
  );
}
