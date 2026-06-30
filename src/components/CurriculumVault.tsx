/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, 
  Download, 
  Search, 
  Sparkles, 
  FileText, 
  CheckCircle2, 
  ChevronRight, 
  FileDown, 
  Plus, 
  ExternalLink,
  Calendar,
  Users,
  Briefcase,
  RefreshCw,
  Trash2,
  Sliders,
  CheckSquare,
  Square,
  Info,
  GraduationCap,
  SlidersHorizontal,
  ChevronDown
} from 'lucide-react';
import { jsPDF } from 'jspdf';

// Define the structure of a standard Curriculum Resource
interface AssetResource {
  id: string;
  title: string;
  category: 'syllabus' | 'past_paper' | 'guide' | 'curriculum';
  subject: string;
  level: 'K-12 / Secondary' | 'Undergraduate' | 'Professional Certification' | 'Postgraduate';
  fileFormat: 'PDF' | 'DOCX' | 'ZIP';
  fileSize: string;
  year: number;
  downloads: number;
  description: string;
  syllabusOverview: string[];
}

// Pre-populated professional WAEC, JAMB, ACCA, and GMAT resource datasets
const PRESET_RESOURCES: AssetResource[] = [
  {
    id: 'waec-maths-2026',
    title: 'WAEC Mathematics Core Curriculum Syllabus',
    category: 'curriculum',
    subject: 'Mathematics',
    level: 'K-12 / Secondary',
    fileFormat: 'PDF',
    fileSize: '1.4 MB',
    year: 2026,
    downloads: 1245,
    description: 'The official West African Examinations Council core mathematics syllabus covering arithmetic, algebraic processes, geometry, trigonometry, and calculus basics.',
    syllabusOverview: [
      'Number Theory & Real Number Properties',
      'Algebraic Equations, Factorization, & Sequences',
      'Mensuration, Coordinate Geometry & Trigonometry',
      'Commercial Arithmetic, Matrices, & Vectors',
      'Introductory Differential and Integral Calculus'
    ]
  },
  {
    id: 'jamb-english-2026',
    title: 'JAMB UTME Use of English Preparation Guide',
    category: 'syllabus',
    subject: 'Use of English',
    level: 'K-12 / Secondary',
    fileFormat: 'PDF',
    fileSize: '850 KB',
    year: 2026,
    downloads: 2450,
    description: 'Comprehensive JAMB UTME guide focused on Lexis, Structure, and Oral English with standard passage analysis.',
    syllabusOverview: [
      'Reading Comprehension & Critical Analysis',
      'Grammar, Concord, and Syntactic Patterns',
      'Sentence Corrections, Synonymy & Antonymy',
      'Stressed Vowels, Consonants, & Intonation Standards',
      'Analysis of Prescribed Literary Texts'
    ]
  },
  {
    id: 'acca-financial-accounting',
    title: 'ACCA Financial Accounting (FA) Exam Blueprint',
    category: 'guide',
    subject: 'Financial Accounting',
    level: 'Professional Certification',
    fileFormat: 'PDF',
    fileSize: '2.1 MB',
    year: 2025,
    downloads: 984,
    description: 'Complete syllabus outline and exam requirements for professional ACCA Financial Accounting candidates.',
    syllabusOverview: [
      'Context and Purpose of Financial Reporting',
      'Qualitative Characteristics of Financial Info',
      'Double-Entry Bookkeeping and Accounting Records',
      'Recording Transactions and Assets Valuations',
      'Preparing Basic Trial Balances & Financial Statements'
    ]
  },
  {
    id: 'gmat-quant-syllabus',
    title: 'GMAT Quantitative Reasoning Syllabus Plan',
    category: 'syllabus',
    subject: 'Mathematics',
    level: 'Professional Certification',
    fileFormat: 'PDF',
    fileSize: '1.1 MB',
    year: 2026,
    downloads: 752,
    description: 'Graduate Management Admission Test syllabus layout for the data insights and arithmetic problem solving sections.',
    syllabusOverview: [
      'Numerical Calculations and Ratio Analysis',
      'Algebraic Manipulation & Function Systems',
      'Geometry Applications & Coordinate Systems',
      'Probability, Permutations & Combinations',
      'Data Sufficiency Assessment Frameworks'
    ]
  },
  {
    id: 'jamb-economics-curriculum',
    title: 'JAMB UTME Comprehensive Economics Syllabus',
    category: 'curriculum',
    subject: 'Economics',
    level: 'K-12 / Secondary',
    fileFormat: 'PDF',
    fileSize: '920 KB',
    year: 2026,
    downloads: 1410,
    description: 'Official exam-compliant syllabus blueprint spanning Microeconomics, Macroeconomics, and developmental plans.',
    syllabusOverview: [
      'Nature & Scope of Economics, Utility & Scarcity',
      'Demand, Supply and Market Price determination',
      'Elements of Production, Land Dynamics, and Capital',
      'National Income accounts, Inflation & Monetary policy',
      'International trade, Economic integration in West Africa'
    ]
  },
  {
    id: 'waec-accounting-past',
    title: 'WAEC Financial Accounting Legacy past questions',
    category: 'past_paper',
    subject: 'Financial Accounting',
    level: 'K-12 / Secondary',
    fileFormat: 'ZIP',
    fileSize: '4.8 MB',
    year: 2024,
    downloads: 1890,
    description: 'Archived collection of paper-based examination scripts, marking rubrics, and detailed theory solutions.',
    syllabusOverview: [
      'Traditional Partnership Accounts & Dissolutions',
      'Company Accounts: Shares issuance, Debentures',
      'Manufacturing Accounts costs calculations',
      'Incomplete Records & Single Entry balance sheets',
      'Non-profit organizations income and expenditure statements'
    ]
  },
  {
    id: 'unilag-postgrad-mgmt',
    title: 'Advanced Organizational Behavior Syllabus',
    category: 'syllabus',
    subject: 'Economics',
    level: 'Postgraduate',
    fileFormat: 'PDF',
    fileSize: '1.8 MB',
    year: 2025,
    downloads: 412,
    description: 'Postgraduate syllabus for MBA program covering corporate architecture, leadership paradigms, and change models.',
    syllabusOverview: [
      'Foundations of Individual Behavior in Organizations',
      'Motivation Theories and Application in Corporate hubs',
      'Group Dynamics, Teamwork, and Conflict Settlement',
      'Power, Influence, and Modern Leadership Paradigms',
      'Organizational Culture, Innovation, and Structural Change'
    ]
  }
];

// Structural typing for dynamically generated curriculum blueprints
interface AIModule {
  unitTitle: string;
  focusAreas: string;
  learningOutcomes: string;
  suggestedReadings: string[];
  weeklyTasks: string[];
}

interface AICurriculumResponse {
  curriculumTitle: string;
  academicOverview: string;
  modules: AIModule[];
}

export default function CurriculumVault() {
  // Filters & States
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedSubject, setSelectedSubject] = useState<string>('all');
  const [selectedLevel, setSelectedLevel] = useState<string>('all');
  
  // Downloader animation state
  const [downloadingId, setDownloadingId] = useState<string | null>(null);
  const [downloadProgress, setDownloadProgress] = useState<number>(0);
  
  // Dynamic AI Builder inputs
  const [aiSubject, setAiSubject] = useState('Financial Accounts Adjustments');
  const [aiLevel, setAiLevel] = useState('Undergraduate');
  const [aiDuration, setAiDuration] = useState('6-Week Intensive Syllabus');
  const [aiObjectives, setAiObjectives] = useState('Focus on bad debts provisioning, accruals, prepayments, and preparing adjusted trial balances.');
  const [isAiGenerating, setIsAiGenerating] = useState(false);
  const [aiCurriculumResult, setAiCurriculumResult] = useState<AICurriculumResponse | null>(() => {
    try {
      const saved = localStorage.getItem('acme_ai_curriculum');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  // Checklist achievements in AI-generated curricula
  const [completedAiTasks, setCompletedAiTasks] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem('acme_ai_curriculum_tasks');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  // Save checklist achievements
  useEffect(() => {
    localStorage.setItem('acme_ai_curriculum_tasks', JSON.stringify(completedAiTasks));
  }, [completedAiTasks]);

  // Subjects available across the dataset
  const subjectsList = ['Mathematics', 'Use of English', 'Financial Accounting', 'Economics'];

  // Categories translation
  const categoriesMap: Record<string, string> = {
    all: 'All Resources',
    curriculum: 'Curricula Guidelines',
    syllabus: 'Exam Syllabi',
    past_paper: 'Past Exam Papers',
    guide: 'Prep Outline Guides'
  };

  // Filter resources
  const filteredResources = useMemo(() => {
    return PRESET_RESOURCES.filter(res => {
      const matchesSearch = res.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            res.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            res.subject.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'all' || res.category === selectedCategory;
      const matchesSubject = selectedSubject === 'all' || res.subject === selectedSubject;
      const matchesLevel = selectedLevel === 'all' || res.level === selectedLevel;
      return matchesSearch && matchesCategory && matchesSubject && matchesLevel;
    });
  }, [searchTerm, selectedCategory, selectedSubject, selectedLevel]);

  // Handle resource simulated / physical download trigger using jsPDF
  const handleDownloadResource = (resource: AssetResource) => {
    if (downloadingId) return; // Prevent double downloads
    setDownloadingId(resource.id);
    setDownloadProgress(0);

    // Increment progress counter animation
    const interval = setInterval(() => {
      setDownloadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            // Generate real branded PDF for the preset resource once loader matches 100%
            generatePhysicalPDF(resource);
            setDownloadingId(null);
            
            // Increment download count locally
            resource.downloads++;
          }, 300);
          return 100;
        }
        return prev + 10;
      });
    }, 80);
  };

  // Trigger download of generated AI Curriculum
  const handleDownloadAiCurriculum = () => {
    if (!aiCurriculumResult) return;
    
    const doc = new jsPDF();
    const margin = 20;
    let yPos = 20;

    // Header Boarding
    doc.setFillColor(15, 23, 42); // Navy/slate
    doc.rect(0, 0, 210, 38, 'F');
    
    doc.setTextColor(251, 191, 36); // Amber
    doc.setFont('Helvetica', 'bold');
    doc.setFontSize(10);
    doc.text('ACME EDUWORLD SERVICES LTD  (RC: 1948293)', margin, 14);

    doc.setTextColor(255, 255, 255);
    doc.setFontSize(15);
    doc.text('ADAPTIVE SYLLABUS & CURRICULUM BLUEPRINT', margin, 24);

    yPos = 50;
    doc.setTextColor(15, 23, 42);
    doc.setFontSize(14);
    doc.setFont('Helvetica', 'bold');
    doc.text(aiCurriculumResult.curriculumTitle.toUpperCase(), margin, yPos);
    yPos += 8;

    // Parameters Subbar
    doc.setFillColor(241, 245, 249);
    doc.rect(margin, yPos, 170, 15, 'F');
    doc.setTextColor(71, 85, 105);
    doc.setFontSize(8.5);
    doc.setFont('Helvetica', 'bold');
    doc.text(`Designed for: ${aiLevel}  |  Duration Horizon: ${aiDuration}`, margin + 5, yPos + 9);
    yPos += 22;

    doc.setTextColor(30, 41, 59);
    doc.setFontSize(9.5);
    doc.setFont('Helvetica', 'normal');
    
    // Split overview description to wrap nicely
    const overviewLines = doc.splitTextToSize(aiCurriculumResult.academicOverview, 170);
    doc.text(overviewLines, margin, yPos);
    yPos += (overviewLines.length * 5) + 10;

    // Unit modules
    aiCurriculumResult.modules.forEach((mod, idx) => {
      if (yPos > 240) {
        doc.addPage();
        yPos = 25;
      }

      // Unit Banner
      doc.setFillColor(238, 242, 255);
      doc.rect(margin, yPos, 170, 8, 'F');
      doc.setTextColor(79, 70, 229);
      doc.setFont('Helvetica', 'bold');
      doc.setFontSize(10);
      doc.text(`CHAPTER ${idx + 1}: ${mod.unitTitle.toUpperCase()}`, margin + 3, yPos + 6);
      yPos += 14;

      doc.setTextColor(15, 23, 42);
      doc.setFont('Helvetica', 'bold');
      doc.setFontSize(8.5);
      doc.text('CORE TOPICS & KEY READINGS:', margin, yPos);
      yPos += 5;

      doc.setTextColor(71, 85, 105);
      doc.setFont('Helvetica', 'normal');
      const focusLines = doc.splitTextToSize(`Topics: ${mod.focusAreas}`, 165);
      doc.text(focusLines, margin + 4, yPos);
      yPos += (focusLines.length * 4.5) + 2;

      // Readings sublist
      mod.suggestedReadings.forEach((reading) => {
        doc.text(`- ${reading}`, margin + 4, yPos);
        yPos += 4.5;
      });
      yPos += 4;

      // Recommended Tasks
      doc.setTextColor(15, 23, 42);
      doc.setFont('Helvetica', 'bold');
      doc.text('CURRICULUM ACTION TASKS:', margin, yPos);
      yPos += 5;

      doc.setTextColor(51, 65, 85);
      doc.setFont('Helvetica', 'normal');
      mod.weeklyTasks.forEach((task) => {
        doc.text(`[ ] ${task}`, margin + 4, yPos);
        yPos += 4.5;
      });
      yPos += 10;
    });

    // Footer signature
    if (yPos > 265) {
      doc.addPage();
      yPos = 25;
    }
    doc.setFillColor(15, 23, 42);
    doc.rect(margin, 272, 170, 0.5, 'F');
    doc.setFontSize(7.5);
    doc.setTextColor(148, 163, 184);
    doc.text('COMPLIANT ACME ACADEMIC STANDARDS BOARD  |  CONFIDENTIAL REVISION REPORT', margin, 278);

    doc.save(`ACME_Custom_Curriculum_${aiSubject.replace(/\s+/g, '_')}.pdf`);
  };

  // Build physical branded PDF booklet from predefined templates
  const generatePhysicalPDF = (resource: AssetResource) => {
    const doc = new jsPDF();
    const margin = 20;

    // Branded Top Header Strip
    doc.setFillColor(15, 23, 42); // Deep corporate slate
    doc.rect(0, 0, 210, 40, 'F');
    
    // Slogan or Board label
    doc.setTextColor(251, 191, 36); // Gold Amber
    doc.setFont('Helvetica', 'bold');
    doc.setFontSize(10);
    doc.text('ACME EDUWORLD SERVICES LTD  (RC: 1948293)', margin, 15);

    doc.setTextColor(255, 255, 255);
    doc.setFontSize(14);
    doc.text('OFFICIAL SYLLABUS & EVALUATION BLUEPRINT', margin, 26);

    // Main text parameters
    let yPos = 55;
    doc.setTextColor(15, 23, 42);
    doc.setFontSize(15);
    doc.setFont('Helvetica', 'bold');
    doc.text(resource.title.toUpperCase(), margin, yPos);
    
    yPos += 12;
    doc.setFillColor(248, 250, 252);
    doc.rect(margin, yPos, 170, 24, 'F');
    
    doc.setTextColor(71, 85, 105);
    doc.setFontSize(9);
    doc.setFont('Helvetica', 'bold');
    doc.text(`Subject Area: ${resource.subject}`, margin + 6, yPos + 7);
    doc.text(`Target Grade Level: ${resource.level}`, margin + 6, yPos + 13);
    doc.text(`Syllabus Release Cycle: ${resource.year} Academic Year  |  Format: ${resource.fileFormat}`, margin + 6, yPos + 19);

    yPos += 34;
    doc.setTextColor(15, 23, 42);
    doc.setFontSize(11);
    doc.setFont('Helvetica', 'bold');
    doc.text('EXECUTIVE SYLLABUS META OVERVIEW:', margin, yPos);

    yPos += 6;
    doc.setTextColor(51, 65, 85);
    doc.setFont('Helvetica', 'normal');
    doc.setFontSize(9.5);
    const splitDesc = doc.splitTextToSize(resource.description, 170);
    doc.text(splitDesc, margin, yPos);

    yPos += (splitDesc.length * 5) + 12;
    doc.setTextColor(15, 23, 42);
    doc.setFont('Helvetica', 'bold');
    doc.setFontSize(11);
    doc.text('CORE SYLLABUS CURRICULUM TOPICS:', margin, yPos);

    yPos += 8;
    doc.setTextColor(51, 65, 85);
    doc.setFont('Helvetica', 'normal');
    resource.syllabusOverview.forEach((topic, idx) => {
      doc.setFillColor(79, 70, 229);
      doc.rect(margin + 2, yPos - 2.5, 2, 2, 'F');
      doc.setFont('Helvetica', 'bold');
      doc.text(`Unit ${idx + 1}: `, margin + 8, yPos);
      doc.setFont('Helvetica', 'normal');
      doc.text(topic, margin + 22, yPos);
      yPos += 8;
    });

    yPos += 12;
    doc.setFillColor(254, 243, 199);
    doc.rect(margin, yPos, 170, 18, 'F');
    doc.setTextColor(146, 64, 14);
    doc.setFont('Helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.text('ACME EDUCATION REGULATORY NOTE FOR CANDIDATES:', margin + 6, yPos + 6);
    doc.setFont('Helvetica', 'normal');
    doc.text('Practice timed questions on the ACME Online CBT Dashboard to verify knowledge retention of topics above.', margin + 6, yPos + 12);

    // Signature line
    doc.setFillColor(15, 23, 42);
    doc.rect(margin, 268, 170, 0.5, 'F');
    doc.setFontSize(7.5);
    doc.setTextColor(148, 163, 184);
    doc.text('GENERATED AUTOMATICALLY VIA THE ACME CURRICULUM VAULT SYSTEM', margin, 275);

    doc.save(`ACME_Syllabus_${resource.id}.pdf`);
  };

  // Formulate detailed adaptive syllabus using backend Gemini
  const handleGenerateCustomCurriculum = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isAiGenerating) return;
    
    try {
      setIsAiGenerating(true);
      const res = await fetch('/api/generate-curriculum', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          subjectName: aiSubject,
          gradeLevel: aiLevel,
          termOrDuration: aiDuration,
          keyObjectives: aiObjectives
        })
      });

      if (!res.ok) {
        throw new Error('Failed to reach curriculum builder endpoint.');
      }

      const data = await res.json() as AICurriculumResponse;
      setAiCurriculumResult(data);
      localStorage.setItem('acme_ai_curriculum', JSON.stringify(data));
      // Reset tasks checklist
      setCompletedAiTasks({});
      localStorage.removeItem('acme_ai_curriculum_tasks');
    } catch (err) {
      console.error(err);
      alert('Could not construct your custom interactive syllabus. Check internet configuration or Gemini status.');
    } finally {
      setIsAiGenerating(false);
    }
  };

  const handleClearAiCurriculum = () => {
    if (confirm('Are you sure you want to discard your custom formulated syllabus?')) {
      setAiCurriculumResult(null);
      localStorage.removeItem('acme_ai_curriculum');
      setCompletedAiTasks({});
      localStorage.removeItem('acme_ai_curriculum_tasks');
    }
  };

  const toggleTaskCompleted = (moduleIdx: number, taskIdx: number) => {
    const key = `${moduleIdx}-${taskIdx}`;
    setCompletedAiTasks(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      
      {/* SECTION 1: POLISHED DESIGN HEADER */}
      <div className="bg-slate-900 rounded-3xl p-8 sm:p-12 relative overflow-hidden border border-emerald-950 shadow-xl text-center sm:text-left">
        
        {/* Glow and decoration grids */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl -z-10" />
        <div className="absolute -bottom-10 -left-10 w-72 h-72 bg-amber-500/5 rounded-full blur-2xl -z-10" />
        <div className="absolute top-6 right-8 opacity-10 pointer-events-none select-none">
          <GraduationCap className="w-56 h-56 text-white" />
        </div>

        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-500/10 text-amber-400 text-xs font-bold uppercase tracking-wider rounded-lg border border-amber-500/15 font-mono">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Digital Assets &amp; Syllabi Library</span>
          </div>
          <h1 className="font-display font-black text-3xl sm:text-5xl text-white tracking-tight leading-[1.1]">
            Curriculum, Syllabi &amp; <br className="hidden sm:inline"/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-emerald-250 to-emerald-400">
              Download Resources Vault
            </span>
          </h1>
          <p className="text-slate-350 text-sm sm:text-base font-medium leading-relaxed">
            Access certified study guidelines, download official past exam blueprints in high-fidelity PDF, and utilize our state-of-the-art AI Planner to formulate custom structured syllables.
          </p>
        </div>
      </div>

      {/* TWO COLUMNS LAYOUT: LEFT SECTION PRESET CATALOUGE, RIGHT SECTION AI SYLLABUS BUILDER */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* COLUMN 1: OFFICIAL RESOURCES CATALOGUE (8 COLS WIDTH) */}
        <div className="lg:col-span-8 space-y-6">
          
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-6">
            
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="font-display font-extrabold text-slate-900 text-lg sm:text-xl flex items-center gap-2">
                  <FileDown className="w-5 h-5 text-emerald-600" />
                  <span>Official Syllabi Repository</span>
                </h2>
                <p className="text-xs text-slate-500 font-medium">Browse verified guidelines for WAEC, JAMB exam boards, and international standards.</p>
              </div>

              {/* Reset current search configuration */}
              {(searchTerm || selectedCategory !== 'all' || selectedSubject !== 'all' || selectedLevel !== 'all') && (
                <button
                  onClick={() => {
                    setSearchTerm('');
                    setSelectedCategory('all');
                    setSelectedSubject('all');
                    setSelectedLevel('all');
                  }}
                  className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 text-[10px] font-mono tracking-wider font-extrabold rounded-lg uppercase transition-all flex items-center gap-1 cursor-pointer"
                >
                  <RefreshCw className="w-3 h-3" />
                  <span>RESET FILTERS</span>
                </button>
              )}
            </div>

            {/* SELECTION BAR CONTROLLERS */}
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 bg-slate-50/50 p-3 rounded-xl border border-slate-200">
              
              {/* Search text Input */}
              <div className="relative sm:col-span-2">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-450 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search indices, titles, subjects..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full bg-white border border-slate-200 pl-9 pr-3 py-2 text-xs rounded-lg placeholder:text-slate-400 text-slate-800 transition-colors focus:outline-none focus:border-emerald-500"
                />
              </div>

              {/* Category selector */}
              <div>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full bg-white border border-slate-200 px-2.5 py-2 text-xs rounded-lg text-slate-800 font-bold focus:outline-none focus:border-emerald-500"
                >
                  <option value="all">Syllabi Category</option>
                  <option value="curriculum">Curricula Guidelines</option>
                  <option value="syllabus">Exam Syllabi</option>
                  <option value="past_paper">Past Papers</option>
                  <option value="guide">Prep Guides</option>
                </select>
              </div>

              {/* Level targeting */}
              <div>
                <select
                  value={selectedLevel}
                  onChange={(e) => setSelectedLevel(e.target.value)}
                  className="w-full bg-white border border-slate-200 px-2.5 py-2 text-xs rounded-lg text-slate-800 font-bold focus:outline-none focus:border-emerald-500"
                >
                  <option value="all">Syllabi Grade Level</option>
                  <option value="K-12 / Secondary">K-12 / Secondary</option>
                  <option value="Undergraduate">Undergraduate (Uni)</option>
                  <option value="Professional Certification">Professional Cert</option>
                  <option value="Postgraduate">Postgraduate</option>
                </select>
              </div>

            </div>

            {/* QUICK SUBJECTS FILTER BUTTONS */}
            <div className="flex flex-wrap gap-2 pt-1 border-b border-slate-100 pb-4">
              <button
                onClick={() => setSelectedSubject('all')}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold font-mono tracking-wider uppercase transition-colors cursor-pointer ${
                  selectedSubject === 'all'
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                All Departments
              </button>
              {subjectsList.map((subj) => (
                <button
                  key={subj}
                  onClick={() => setSelectedSubject(subj)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold font-mono tracking-wider uppercase transition-colors cursor-pointer ${
                    selectedSubject === subj
                      ? 'bg-emerald-600 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {subj}
                </button>
              ))}
            </div>

            {/* RESULTS STACK */}
            <div className="space-y-4">
              {filteredResources.length === 0 ? (
                <div className="text-center py-12 bg-slate-50 border border-dashed border-slate-200 rounded-2xl space-y-4">
                  <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center mx-auto text-slate-400">
                    <SlidersHorizontal className="w-5 h-5" />
                  </div>
                  <div className="space-y-1.5">
                    <h4 className="font-display font-extrabold text-slate-900 text-sm uppercase">No Curricula Located</h4>
                    <p className="text-xs text-slate-500 max-w-xs mx-auto leading-relaxed">
                      We couldn't locate any pre-stored syllabi matching your query. Please adjust your text terms or use our AI Creator on the right column!
                    </p>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {filteredResources.map((resource) => {
                    const isNowDownloading = downloadingId === resource.id;
                    return (
                      <motion.div
                        key={resource.id}
                        layout
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="bg-slate-50/40 hover:bg-slate-50 border border-slate-200 rounded-2xl p-5 hover:border-emerald-250 hover:shadow-xs transition-all flex flex-col justify-between"
                      >
                        <div className="space-y-3">
                          {/* Badges section */}
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="text-[9px] font-mono font-bold uppercase py-0.5 px-2 bg-emerald-50 text-emerald-800 rounded border border-emerald-100">
                              {categoriesMap[resource.category] || resource.category}
                            </span>
                            <span className="text-[9.5px] font-mono text-slate-450 font-bold">
                              {resource.fileFormat} &bull; {resource.fileSize}
                            </span>
                          </div>

                          <div className="space-y-1">
                            <h3 className="font-display font-black text-[#111827] text-sm uppercase leading-snug">
                              {resource.title}
                            </h3>
                            <p className="text-[11px] text-slate-500 leading-relaxed font-semibold line-clamp-2">
                              {resource.description}
                            </p>
                          </div>

                          {/* Quick subtopics preview Accordion style */}
                          <div className="bg-white p-2.5 rounded-lg border border-slate-150 space-y-1 mt-1">
                            <span className="text-[9px] font-mono uppercase text-emerald-650 font-bold block">
                              Syllabus Outlines Covered:
                            </span>
                            <div className="space-y-1 divide-y divide-slate-100">
                              {resource.syllabusOverview.slice(0, 3).map((topic, i) => (
                                <div key={i} className="text-[9.5px] text-slate-650 font-semibold pt-1 first:pt-0 flex items-center gap-1.5">
                                  <span className="w-1 h-1 rounded-full bg-emerald-500 shrink-0" />
                                  <span className="truncate">{topic}</span>
                                </div>
                              ))}
                              {resource.syllabusOverview.length > 3 && (
                                <span className="text-[8.5px] text-slate-400 block pt-1 font-mono font-semibold">
                                  + {resource.syllabusOverview.length - 3} more regulatory chapters
                                </span>
                              )}
                            </div>
                          </div>
                        </div>

                        {/* Footer details + Download trigger */}
                        <div className="flex items-center justify-between gap-4 mt-4 pt-3 border-t border-slate-150">
                          <div className="text-[10px] font-mono text-slate-450 font-bold">
                            <span>{resource.downloads.toLocaleString()} downloads</span>
                          </div>

                          <button
                            onClick={() => handleDownloadResource(resource)}
                            disabled={!!downloadingId}
                            className={`px-3 py-1.5 rounded-lg text-[10px] font-mono font-extrabold tracking-wiest uppercase shadow-xs transition-all flex items-center gap-1 min-w-28 justify-center select-none cursor-pointer ${
                              isNowDownloading
                                ? 'bg-emerald-50 border border-emerald-250 text-emerald-800'
                                : 'bg-slate-900 border border-slate-900 hover:bg-emerald-600 hover:bg-emerald-700 text-white'
                            }`}
                          >
                            {isNowDownloading ? (
                              <>
                                <span className="w-3 h-3 rounded-full border border-emerald-900/20 border-t-emerald-800 animate-spin shrink-0" />
                                <span>{downloadProgress}%</span>
                              </>
                            ) : (
                              <>
                                <Download className="w-3.5 h-3.5 shrink-0" />
                                <span>DOWNLOAD PDF</span>
                              </>
                            )}
                          </button>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Note banner on curriculum alignment */}
            <div className="p-4 bg-emerald-50/50 border border-emerald-150 rounded-2xl flex gap-3 items-start">
              <Info className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <h4 className="text-xs font-black text-emerald-950 uppercase">National Curriculum Standards Alignments</h4>
                <p className="text-2xs text-slate-700 leading-relaxed font-semibold">
                  All prelisted syllabi are audited monthly against updates prescribed by the West African Examinations Council (WAEC), Joint Admissions and Matriculation Board (JAMB), ACCA International Framework boards, and professional examination centers.
                </p>
              </div>
            </div>

          </div>

        </div>

        {/* COLUMN 2: AI ADAPTIVE CLASS SYLLABUS BUILDER (4 COLS WIDTH) */}
        <div className="lg:col-span-4 space-y-6">
          
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-5">
            
            <div>
              <div className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-emerald-50 text-emerald-800 text-[10px] font-bold uppercase tracking-wider rounded-md border border-emerald-100 font-mono">
                <Sparkles className="w-3 h-3 text-emerald-600 animate-pulse" />
                <span>Adaptive Creator</span>
              </div>
              <h2 className="font-display font-extrabold text-slate-900 text-base uppercase mt-1">AI Syllabus Generator</h2>
              <p className="text-[11px] text-slate-500 mt-0.5">Custom layout formulated instantly by Gemini based on subject metrics.</p>
            </div>

            {/* Form Inputs */}
            <form onSubmit={handleGenerateCustomCurriculum} className="space-y-4">
              
              {/* Subject topicName */}
              <div className="space-y-1">
                <label className="block text-[9.5px] font-mono font-bold text-slate-600 uppercase tracking-widest leading-none">Subject Area Focus</label>
                <input
                  type="text"
                  value={aiSubject}
                  onChange={(e) => setAiSubject(e.target.value)}
                  placeholder="e.g. Modern Business Economics"
                  className="w-full bg-white border border-slate-200 rounded-lg py-1.5 px-3 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-emerald-500 font-medium"
                  required
                />
              </div>

              {/* level */}
              <div className="space-y-1">
                <label className="block text-[9.5px] font-mono font-bold text-slate-600 uppercase tracking-widest leading-none">Grade Level Target</label>
                <select
                  value={aiLevel}
                  onChange={(e) => setAiLevel(e.target.value)}
                  className="w-full bg-white border border-slate-200 rounded-lg py-1.5 px-2.5 text-xs text-slate-800 focus:outline-none focus:border-emerald-500 font-bold"
                >
                  <option value="Secondary School (WAEC/JAMB)">Secondary (WAEC, JAMB exam-level)</option>
                  <option value="Undergraduate">Undergraduate Course Level</option>
                  <option value="Postgraduate">Postgraduate (Masters level)</option>
                  <option value="Professional Certification">Professional Board Standards</option>
                  <option value="Adult Training Layout">Adult Training Core Outlines</option>
                </select>
              </div>

              {/* Term/Duration */}
              <div className="space-y-1">
                <label className="block text-[9.5px] font-mono font-bold text-slate-650 uppercase tracking-widest leading-none">Duration / Horizon</label>
                <select
                  value={aiDuration}
                  onChange={(e) => setAiDuration(e.target.value)}
                  className="w-full bg-white border border-slate-200 rounded-lg py-1.5 px-2.5 text-xs text-slate-800 focus:outline-none focus:border-emerald-500 font-bold"
                >
                  <option value="4-Week Intensive Syllabus">4-Week Intensive Outline</option>
                  <option value="6-Week Intensive Syllabus">6-Week Intensive Outline</option>
                  <option value="12-Week Semester Layout">Full Semester Layout (12 Weeks)</option>
                  <option value="3-Section Crash Roadmap">3-Part Quick Crash Syllabus</option>
                </select>
              </div>

              {/* Objectives */}
              <div className="space-y-1">
                <label className="block text-[9.5px] font-mono font-bold text-slate-600 uppercase tracking-widest leading-none">Lesson Focus / Objectives</label>
                <textarea
                  value={aiObjectives}
                  onChange={(e) => setAiObjectives(e.target.value)}
                  placeholder="Describe details our teacher/candidate has weakness on that should be highlighted..."
                  rows={3}
                  className="w-full bg-white border border-slate-200 rounded-lg py-1.5 px-3 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-emerald-500 font-semibold text-wrap min-h-20"
                />
              </div>

              <button
                type="submit"
                disabled={isAiGenerating}
                className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-mono font-black text-xs tracking-wider uppercase rounded-xl transition-all shadow-md cursor-pointer flex items-center justify-center gap-2 select-none"
              >
                {isAiGenerating ? (
                  <>
                    <span className="w-3.5 h-3.5 rounded-full border-2 border-white/20 border-t-white animate-spin shrink-0" />
                    <span>SYNTHESIZING SYLLABUS...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 text-amber-300 animate-[bounce_2s_infinite]" />
                    <span>SYNTHESIZE ADAPTIVE PLAN</span>
                  </>
                )}
              </button>

            </form>

            {/* AI Result Card Layout */}
            <AnimatePresence mode="wait">
              {aiCurriculumResult ? (
                <motion.div
                  key="ai-result-display"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="pt-4 border-t border-slate-200 space-y-4"
                >
                  <div className="flex justify-between items-center bg-emerald-50 border border-emerald-100 p-3 rounded-xl gap-2">
                    <div className="space-y-0.5">
                      <span className="text-[8.5px] font-mono text-emerald-800 font-black block uppercase tracking-wider">Formulated Syllabus</span>
                      <h4 className="text-xs font-bold text-[#111827] leading-tight uppercase font-display max-w-44 truncate">
                        {aiCurriculumResult.curriculumTitle}
                      </h4>
                    </div>

                    <div className="flex gap-1.5">
                      <button
                        onClick={handleDownloadAiCurriculum}
                        className="p-2 bg-slate-900 hover:bg-slate-800 text-white rounded-lg transition-colors cursor-pointer"
                        title="Download compiled syllabus PDF"
                      >
                        <FileDown className="w-3.5 h-3.5 text-emerald-400" />
                      </button>
                      <button
                        onClick={handleClearAiCurriculum}
                        className="p-2 border border-slate-200 text-slate-400 hover:border-slate-300 hover:text-rose-500 rounded-lg transition-colors cursor-pointer"
                        title="Discard syllabus form"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Modules check list scrolling view */}
                  <div className="space-y-4 max-h-96 overflow-y-auto pr-1">
                    {aiCurriculumResult.modules.map((mod, modIdx) => {
                      return (
                        <div key={modIdx} className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 space-y-2.5">
                          <div className="space-y-0.5">
                            <span className="text-[8px] font-mono text-emerald-800 font-extrabold uppercase bg-emerald-50 border border-emerald-100 px-1.5 py-0.5 rounded">
                              Unit {modIdx + 1}
                            </span>
                            <h5 className="text-[11.5px] font-display font-extrabold text-[#111827] pt-1 uppercase">
                              {mod.unitTitle}
                            </h5>
                          </div>

                          <div className="text-[10px] text-slate-600 font-semibold bg-white p-2 rounded border border-slate-100 space-y-1">
                            <span className="text-[8.5px] font-mono uppercase text-slate-400 block font-bold">Focus Topics:</span>
                            <p>{mod.focusAreas}</p>
                          </div>

                          {/* Suggested resources */}
                          {mod.suggestedReadings.length > 0 && (
                            <div className="space-y-1 text-[9.5px]">
                              <span className="font-mono text-slate-450 uppercase font-black block">Reference Guides:</span>
                              {mod.suggestedReadings.map((reading, rIdx) => (
                                <div key={rIdx} className="flex items-start gap-1 text-slate-650 font-semibold">
                                  <span className="text-amber-500 mt-0.5 shrink-0">&bull;</span>
                                  <span>{reading}</span>
                                </div>
                              ))}
                            </div>
                          )}

                          {/* Action tasks checklist */}
                          <div className="space-y-1.5">
                            <span className="text-[9px] font-mono uppercase text-slate-455 text-slate-400 font-bold block">Action Checklists:</span>
                            <div className="space-y-1.5">
                              {mod.weeklyTasks.map((task, taskIdx) => {
                                const isDone = !!completedAiTasks[`${modIdx}-${taskIdx}`];
                                return (
                                  <button
                                    key={taskIdx}
                                    onClick={() => toggleTaskCompleted(modIdx, taskIdx)}
                                    className={`w-full text-left p-2 rounded border text-[10px] flex gap-2 items-start transition-all cursor-pointer select-none ${
                                      isDone
                                        ? 'bg-emerald-50/40 border-emerald-250 text-slate-400 line-through font-medium'
                                        : 'bg-white hover:bg-slate-50 border-slate-200 text-slate-700 font-semibold'
                                    }`}
                                  >
                                    <div className="mt-0.5 shrink-0">
                                      {isDone ? (
                                        <CheckSquare className="w-3 h-3 text-emerald-500" />
                                      ) : (
                                        <Square className="w-3 h-3 text-slate-300" />
                                      )}
                                    </div>
                                    <span className="leading-normal">{task}</span>
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="text-center text-[9px] font-mono text-slate-405">
                    Click download button above to compile your syllabus as a styled PDF!
                  </div>
                </motion.div>
              ) : (
                <div className="h-44 flex flex-col items-center justify-center p-4 text-center space-y-3 bg-slate-50 border border-slate-150 rounded-xl">
                  <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center text-slate-400">
                    <Sparkles className="w-4 h-4 text-slate-400" />
                  </div>
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono text-slate-400 uppercase font-bold block">Awaiting Synthesis parameters</span>
                    <p className="text-[10px] text-slate-450 font-medium max-w-xxs">Specify subject metrics and trigger Gemini to construct structural syllabes checklists.</p>
                  </div>
                </div>
              )}
            </AnimatePresence>

          </div>

        </div>

      </div>

    </div>
  );
}
