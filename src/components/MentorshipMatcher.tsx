/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  GraduationCap, 
  Briefcase, 
  LineChart, 
  Compass, 
  Sparkles, 
  Cpu, 
  BookOpen, 
  Award, 
  Calendar, 
  Clock, 
  UserCheck, 
  CheckSquare, 
  ArrowRight, 
  RotateCcw, 
  ShieldCheck, 
  Layers, 
  ChevronRight,
  BookMarked,
  BookmarkCheck,
  Check,
  Send,
  Download,
  Copy,
  Users
} from 'lucide-react';

// Define structures for the matching questions
interface Question {
  id: string;
  text: string;
  options: {
    value: string;
    label: string;
    desc: string;
    icon: any;
    scores: { [key: string]: number }; // Score mapping to match different leaders
  }[];
}

interface MatchResult {
  mentorId: string;
  mentorName: string;
  title: string;
  matchScore: number;
  avatar: string;
  department: string;
  credentials: string;
  bio: string;
  recommendedDivision: string;
  recommendedProgram: string;
  checklist: string[];
}

interface MentorshipMatcherProps {
  persona: { goal: string; stage: string; format: string } | null;
  setPersona: (persona: { goal: string; stage: string; format: string } | null) => void;
  onOpenSurvey: () => void;
}

export default function MentorshipMatcher({ persona, setPersona, onOpenSurvey }: MentorshipMatcherProps) {
  const [currentStep, setCurrentStep] = useState<number>(-1); // -1 is intro
  const [answers, setAnswers] = useState<{ [key: string]: string }>({});
  const [isMatching, setIsMatching] = useState<boolean>(false);
  const [matchedReport, setMatchedReport] = useState<MatchResult | null>(null);

  // Booking states
  const [bookingDate, setBookingDate] = useState<string>('');
  const [bookingTime, setBookingTime] = useState<string>('');
  const [bookingChannel, setBookingChannel] = useState<'Zoom' | 'TeamChat' | 'Phone'>('Zoom');
  const [bookingNotes, setBookingNotes] = useState<string>('');
  const [isBooked, setIsBooked] = useState<boolean>(false);
  const [copiedChecklist, setCopiedChecklist] = useState<boolean>(false);

  // 1. Defining the questions
  const MULTISTEP_QUESTIONS: Question[] = [
    {
      id: 'current_stage',
      text: "Select your current academic or professional landmark",
      options: [
        {
          value: 'secondary',
          label: 'School Student or Prep Candidate',
          desc: 'Preparing for WAEC, JAMB, GCE, or Cambridge IGCSE / A-Levels.',
          icon: GraduationCap,
          scores: { evelyn: 5, tope: 3 }
        },
        {
          value: 'graduate',
          label: 'Recent Graduate or Job Seeker',
          desc: 'Preparing for corporate employment, professional roles, or digital hubs.',
          icon: Briefcase,
          scores: { ibrahim: 4, seyi: 4, tope: 2 }
        },
        {
          value: 'professional',
          label: 'Established Professional',
          desc: 'Aiming for certifications (ACCA, CITN, PMP) or advanced leadership growth.',
          icon: Award,
          scores: { ibrahim: 5, fatima: 3 }
        },
        {
          value: 'researcher',
          label: 'Academic or Postgraduate Researcher',
          desc: 'Drafting university theses, running data analyses, or looking for methodology coaching.',
          icon: LineChart,
          scores: { chioma: 5 }
        },
        {
          value: 'school_proprietor',
          label: 'School Proprietor or Admin Investor',
          desc: 'Designing school frameworks, compliance registries, and custom curriculums.',
          icon: Compass,
          scores: { chioma: 4, tope: 5, seyi: 3 }
        }
      ]
    },
    {
      id: 'primary_goal',
      text: 'What represents your absolute highest priority goal?',
      options: [
        {
          value: 'tutorials',
          label: 'Mastering Exam Syllabi',
          desc: 'Achieving direct high marks on GMAT, GRE, WAEC, or ACCA.',
          icon: BookOpen,
          scores: { evelyn: 5, fatima: 2 }
        },
        {
          value: 'digital_skills',
          label: 'Acquiring Modern Technical Toolkits',
          desc: 'Building responsive websites, graphics, data analytics, or prompt engineering.',
          icon: Cpu,
          scores: { seyi: 5 }
        },
        {
          value: 'thesis',
          label: 'Empirical Data and Methodology Consultation',
          desc: 'Perfecting quantitative models, survey designs, and dissertation arguments.',
          icon: LineChart,
          scores: { chioma: 5 }
        },
        {
          value: 'employability',
          label: 'Workforce Readiness and Leadership Auditing',
          desc: 'Fostering soft skills, confidence, and enterprise design capabilities.',
          icon: ShieldCheck,
          scores: { ibrahim: 5, tope: 3 }
        },
        {
          value: 'study_abroad',
          label: 'Applying to International Universities',
          desc: 'Advisory on study visas, overseas admissions, and scholarship profiles.',
          icon: Compass,
          scores: { chinedu: 5 }
        }
      ]
    },
    {
      id: 'coaching_style',
      text: 'Which interaction style aligns best with your schedule?',
      options: [
        {
          value: 'zoom_live',
          label: 'Live Online Tutor Interaction',
          desc: 'Small-group interactive Zoom sessions with direct live discussions.',
          icon: Award,
          scores: { evelyn: 4, chinedu: 3 }
        },
        {
          value: 'bootcamp',
          label: 'High-Intensity Intensive Bootcamp',
          desc: 'Dynamic milestone tracking with project-focused daily peer building.',
          icon: Cpu,
          scores: { seyi: 5, ibrahim: 3 }
        },
        {
          value: 'methodology_review',
          label: 'Rigorous Independent Peer Reviews',
          desc: 'Systematic audits of drafts and empirical data compliance.',
          icon: LineChart,
          scores: { chioma: 5, fatima: 3 }
        },
        {
          value: 'executive',
          label: 'One-on-One Corporate Strategic Guidance',
          desc: 'Bespoke executive advice mapping broad systemic business master plans.',
          icon: Briefcase,
          scores: { tope: 5, fatima: 4 }
        }
      ]
    },
    {
      id: 'biggest_hurdle',
      text: 'What represents your largest strategic bottleneck currently?',
      options: [
        {
          value: 'exam_anxiety',
          label: 'Strict Exam Conditions & Time Limitations',
          desc: 'Struggling to solve complex problems with confidence under mock conditions.',
          icon: GraduationCap,
          scores: { evelyn: 5, chinedu: 3 }
        },
        {
          value: 'career_readiness',
          label: 'Lack of Industry Portfolio',
          desc: 'Graduated but requiring real technical outputs and CV alignment.',
          icon: Briefcase,
          scores: { seyi: 4, ibrahim: 4 }
        },
        {
          value: 'methodology',
          label: 'Complex Analytics or Software Obstacles',
          desc: 'Struggling with statistics, data packages, or complex proofread reviews.',
          icon: LineChart,
          scores: { chioma: 5 }
        },
        {
          value: 'compliance_funding',
          label: 'Financial Auditing or Institutional Compliance',
          desc: 'Overcoming business setup registration hurdles or premium fee budgeting.',
          icon: ShieldCheck,
          scores: { tope: 4, fatima: 5 }
        }
      ]
    }
  ];

  // 2. Mock system mentors representing the actual ACME executives for ultimate professionalism
  const EXECUTIVE_MENTORS: { [key: string]: any } = {
    tope: {
      mentorId: 'tope',
      mentorName: 'Mr. Aromire Temitope. A.',
      title: 'Executive Director & Strategic Enterprise Dean',
      department: 'Executive Committee / Directorate General',
      credentials: 'ACA, TRCN, M.Sc in Accounting, B.Sc Economics',
      bio: 'Pioneers the systemic development framework across ACME. Specializes in advising school proprietors, setting up institutional compliance, strategic financial auditing, and human capital roadmap deployment.',
      recommendedDivision: 'ACME School Consultancy Unit & Leadership Academy',
      recommendedProgram: 'ACME Future Leaders Project',
      avatar: '/src/assets/images/ceo_avatar_1781217574071.jpg',
      fallbackIcon: Users,
      checklist: [
        'Schedule an Institutional Feasibility Audit session with the CEO Office.',
        'Review state ministry school compliance registration directives.',
        'Enroll in the Executive Business Management diagnostic seminar.',
        'Map out your corporate 5-year school development roadmap.'
      ]
    },
    evelyn: {
      mentorId: 'evelyn',
      mentorName: 'Dr. Evelyn Amadi',
      title: 'Dean of Academic Pedagogy & Prep Success',
      department: 'ACME Academic Academy & University Preparatories',
      credentials: 'Ph.D in Curriculum Studies & Educational Foundations',
      bio: 'Renowned expert in West African secondary curriculum structures. Leads our preparatory tutor vetting for WAEC, JAMB, GCE, and international A-Levels tests prep Zoom pathways.',
      recommendedDivision: 'ACME Academic Academy',
      recommendedProgram: 'Interactive Online Exam Masterclass & Zoom Tutoring',
      avatar: '/src/assets/images/academic_director_1781255922640.jpg',
      fallbackIcon: GraduationCap,
      checklist: [
        'Take a timed CBT mock diagnostic benchmark exam.',
        'Arrange a small-group live Zoom tutoring timetable.',
        'Get annotated past-examinations workbooks from ACME Publishing House.',
        'Identify specific difficult topics to target via 1-on-1 private mentoring.'
      ]
    },
    ibrahim: {
      mentorId: 'ibrahim',
      mentorName: 'Prof. Ibrahim Danjuma',
      title: 'Dean of Professional Credentials & Workplace Leadership',
      department: 'ACME Professional Institute & Leadership Academies',
      credentials: 'Prof. of Management Studies, Chartered HR Strategist',
      bio: 'Enthusiastic leader devoted to post-graduate upskilling. Specializes in guiding candidates through rigorous ACCA, CITN, and GMAT pathways while fostering administrative workforce capacity.',
      recommendedDivision: 'ACME Professional Institute',
      recommendedProgram: 'ACME Graduate Employability Program (GEP)',
      avatar: '/src/assets/images/training_director_1781255937721.jpg',
      fallbackIcon: Award,
      checklist: [
        'Assess professional credential syllabus guidelines for GMAT/ACCA.',
        'Register for the intensive 12-Week Graduate Employability cohort.',
        'Optimize professional CV alignment through mock jury trials.',
        'Establish direct professional connection hooks with the corporate registry.'
      ]
    },
    chioma: {
      mentorId: 'chioma',
      mentorName: 'Dr. Chioma Nwachukwu',
      title: 'Chief Academic Research Advisor & Statistics consultant',
      department: 'ACME Research & R&D Centre & Consultancy Unit',
      credentials: 'Ph.D in Quantitative Educational Research Methods',
      bio: 'Brings peerless analytical expertise to postgraduate and institutional researchers. Expert in quantitative analysis packages, monitoring & evaluation frameworks, and thesis drafting.',
      recommendedDivision: 'ACME Research & Development Centre',
      recommendedProgram: 'Postgraduate Dissertation & Empirical Research Track',
      avatar: '/src/assets/images/research_director_1781255951167.jpg',
      fallbackIcon: LineChart,
      checklist: [
        'Schedule a 30-minute academic thesis methodology audit.',
        'Submit research questions and current dataset drafts for quantitative diagnostics.',
        'Draft a structured Monitoring & Evaluation framework survey.',
        'Coordinate an educational policy audit overview blueprint.'
      ]
    },
    seyi: {
      mentorId: 'seyi',
      mentorName: 'Mr. Seyi Faloseyi',
      title: 'Dean of Digital Skills Hub & Emerging Tech Lab',
      department: 'Corporate Operations & Digital Hub Support',
      credentials: 'M.Sc in Information Systems, Certified Tech Educator',
      bio: 'A technology vanguard who manages modern computer appreciation, responsive design, graphics styling, and practical machine learning applications in our Digital Skills Hub.',
      recommendedDivision: 'ACME Digital Skills Hub',
      recommendedProgram: 'ACME STEM Innovation Program',
      avatar: '/src/assets/images/operations_director_1781255962986.jpg',
      fallbackIcon: Cpu,
      checklist: [
        'Select target digital track (Web Development, Graphics, or AI Tools).',
        'Book hands-on workstation setup in the regional ACME computer lab.',
        'Review current portfolio project parameters for client presentation.',
        'Formulate a 90-day continuous skills building curriculum blueprint.'
      ]
    },
    fatima: {
      mentorId: 'fatima',
      mentorName: 'Mrs. Fatima Umar, FCA',
      title: 'Dean of Finance & Business Administration',
      department: 'Financial Administrative Control Unit',
      credentials: 'Fellow of the Institute of Chartered Accountants (FCA)',
      bio: 'Strategic administrative dean handling professional accounting credential prep (ACCA, CITN), and advising corporate clients on administrative budgeting frameworks.',
      recommendedDivision: 'ACME Professional Institute & Accountancy Unit',
      recommendedProgram: 'ACME Professional Bookkeeping & Finance Training',
      avatar: '/src/assets/images/finance_director_1781255977372.jpg',
      fallbackIcon: ShieldCheck,
      checklist: [
        'Review ACCA mock syllabus targets for Accounting papers.',
        'Verify professional bookkeeping certification prerequisite registries.',
        'Prepare corporate budgeting strategy draft sheets.',
        'Leverage dynamic ACME group payment discounts and scholarship packages.'
      ]
    },
    chinedu: {
      mentorId: 'chinedu',
      mentorName: 'Mr. Chinedu Okafor',
      title: 'Senior Study-Abroad advisor & Partnership Coordinator',
      department: 'International Education Desk & Regional Partnerships',
      credentials: 'M.Int-Relations, Certified Study-Abroad Advisor',
      bio: 'Connects scholars with global high-potential institutions. Guides students through IELTS/TOEFL masterclasses, application profiles, scholarship strategies, and study visa matching.',
      recommendedDivision: 'ACME International Education Desk',
      recommendedProgram: 'Study Abroad Advisory & IELTS Preparation Desk',
      avatar: '/src/assets/images/partnerships_director_1781255992323.jpg',
      fallbackIcon: Compass,
      checklist: [
        'Identify matching universities across target countries (Canada, Europe, USA).',
        'Enroll in IELTS / TOEFL intensive mock exam prep.',
        'Assess and proofread academic statement of purpose drafts.',
        'Review prerequisite documentation checklists for fast-track admissions.'
      ]
    }
  };

  const getPreMatchedMentorId = () => {
    if (!persona) return null;
    const { goal, stage } = persona;
    if (goal === 'exams') {
      return 'evelyn'; // Dr. Evelyn Amadi
    } else if (goal === 'research') {
      return 'chioma'; // Dr. Chioma Nwachukwu
    } else { // goal === 'career'
      if (stage === 'student') return 'seyi'; // Mr. Seyi Faloseyi
      if (stage === 'graduate') return 'ibrahim'; // Prof. Ibrahim Danjuma
      return 'tope'; // Mr. Aromire Temitope A.
    }
  };

  const handleApplyPersonaMatch = () => {
    const mentorId = getPreMatchedMentorId();
    if (!mentorId) return;
    setIsMatching(true);
    setCurrentStep(MULTISTEP_QUESTIONS.length);
    setTimeout(() => {
      const mentorDetails = EXECUTIVE_MENTORS[mentorId];
      setMatchedReport({
        mentorId: mentorDetails.mentorId,
        mentorName: mentorDetails.mentorName,
        title: mentorDetails.title,
        matchScore: 99, // Perfect Match based on Persona Selection
        avatar: mentorDetails.avatar,
        department: mentorDetails.department,
        credentials: mentorDetails.credentials,
        bio: mentorDetails.bio,
        recommendedDivision: mentorDetails.recommendedDivision,
        recommendedProgram: mentorDetails.recommendedProgram,
        checklist: mentorDetails.checklist
      });
      setIsMatching(false);
    }, 600);
  };

  // 3. Navigation between questionnaire steps
  const handleStart = () => {
    setCurrentStep(0);
    setAnswers({});
    setMatchedReport(null);
    setIsBooked(false);
  };

  const handleSelectOption = (questionId: string, value: string) => {
    setAnswers(prev => ({ ...prev, [questionId]: value }));
    
    if (currentStep < MULTISTEP_QUESTIONS.length - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      // Finalize question and run matching engine simulation
      triggerMatchingProcess();
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    } else if (currentStep === 0) {
      setCurrentStep(-1);
    }
  };

  // 4. Match computation algorithm based on score matrices
  const triggerMatchingProcess = () => {
    setIsMatching(true);
    
    setTimeout(() => {
      // Calculate best mentor
      const finalScores: { [key: string]: number } = {
        tope: 0,
        evelyn: 0,
        ibrahim: 0,
        chioma: 0,
        seyi: 0,
        fatima: 0,
        chinedu: 0
      };

      // Loop through all collected answers
      MULTISTEP_QUESTIONS.forEach(q => {
        const chosenVal = answers[q.id];
        const option = q.options.find(opt => opt.value === chosenVal);
        if (option && option.scores) {
          Object.keys(option.scores).forEach(mentorKey => {
            finalScores[mentorKey] += (option.scores[mentorKey] || 0);
          });
        }
      });

      // Find key with max score
      let winnerKey = 'tope';
      let maxScore = -1;
      Object.keys(finalScores).forEach(key => {
        if (finalScores[key] > maxScore) {
          maxScore = finalScores[key];
          winnerKey = key;
        }
      });

      // Fallback adjustments based on stage to make matches extremely logical
      const currentStage = answers['current_stage'];
      const highestGoal = answers['primary_goal'];
      
      if (highestGoal === 'study_abroad') {
        winnerKey = 'chinedu';
      } else if (highestGoal === 'digital_skills' || highestGoal === 'tutorials' && currentStage === 'graduate') {
        if (highestGoal === 'digital_skills') winnerKey = 'seyi';
      } else if (highestGoal === 'thesis') {
        winnerKey = 'chioma';
      } else if (currentStage === 'secondary' && highestGoal === 'tutorials') {
        winnerKey = 'evelyn';
      } else if (currentStage === 'professional' && highestGoal === 'tutorials') {
        winnerKey = 'fatima';
      }

      // Safeguard winner
      const mentorDetails = EXECUTIVE_MENTORS[winnerKey] || EXECUTIVE_MENTORS['tope'];

      // Match rate percentage calculation mapping
      const basePercentage = 78;
      const computedMatchPercent = Math.min(99, basePercentage + (maxScore * 4));

      setMatchedReport({
        mentorId: mentorDetails.mentorId,
        mentorName: mentorDetails.mentorName,
        title: mentorDetails.title,
        matchScore: computedMatchPercent,
        avatar: mentorDetails.avatar,
        department: mentorDetails.department,
        credentials: mentorDetails.credentials,
        bio: mentorDetails.bio,
        recommendedDivision: mentorDetails.recommendedDivision,
        recommendedProgram: mentorDetails.recommendedProgram,
        checklist: mentorDetails.checklist
      });

      setIsMatching(false);
      setCurrentStep(MULTISTEP_QUESTIONS.length); // Render matched dashboard
    }, 1800);
  };

  // Clipboard copy helper
  const handleCopyChecklist = () => {
    if (!matchedReport) return;
    const text = `ACME Academic & Career Mentorship Roadmap Matcher Report\n-------------------------------------------------\nMatched Mentor: ${matchedReport.mentorName} (${matchedReport.title})\nDepartment: ${matchedReport.department}\nMatch Security Index: ${matchedReport.matchScore}%\nRecommended Program: ${matchedReport.recommendedProgram}\n\nYour Customized Roadmap:\n` + 
                 matchedReport.checklist.map((item, id) => `${id + 1}. [ ] ${item}`).join('\n');
    
    navigator.clipboard.writeText(text).then(() => {
      setCopiedChecklist(true);
      setTimeout(() => setCopiedChecklist(false), 2000);
    });
  };

  // Mock consultation scheduler
  const handleBookConsultation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingDate || !bookingTime) {
      alert("Please designate preferred date and hour before booking.");
      return;
    }
    setIsBooked(true);
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10" id="mentorship-matcher-section">
      
      {/* Intro Header */}
      <div className="text-center max-w-2xl mx-auto mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-full text-xs font-mono tracking-widest uppercase mb-1 font-bold">
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          <span>Interactive Academy Guidance Hub</span>
        </div>
        <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-150 text-slate-100 tracking-tight leading-none">
          Academic &amp; Career Mentorship Matcher
        </h1>
        <p className="text-sm font-medium text-slate-400 mt-2 leading-relaxed">
          Struggling with exam guidelines, accounting boards, coding parameters, or research layout setups? Connect dynamically with the right ACME deans to speed up your learning curve.
        </p>
      </div>

      <div className="max-w-4xl mx-auto bg-slate-900 border border-slate-705/80 rounded-2xl shadow-2xl relative overflow-hidden">
        
        {/* Sleek Ambient Decorative background bars */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-600 via-emerald-500 to-amber-500" />
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

        {/* CONTAINER INTRO LEVEL */}
        <AnimatePresence mode="wait">
          {currentStep === -1 && (
            <motion.div
              key="intro"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="p-6 sm:p-10 text-center space-y-8"
            >
              <div className="w-16 h-16 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-2xl flex items-center justify-center mx-auto shadow-inner shadow-emerald-500/5">
                <Users className="w-8 h-8 text-emerald-450 text-emerald-400" />
              </div>

              {persona && EXECUTIVE_MENTORS[getPreMatchedMentorId() || ''] && (
                <div className="max-w-xl mx-auto bg-slate-950/60 p-5 rounded-xl border border-emerald-500/20 text-left space-y-3 relative overflow-hidden shadow-lg shadow-slate-950/40">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-2xl pointer-events-none" />
                  <div className="flex items-center justify-between gap-2.5">
                    <div className="flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                      <span className="font-mono text-[9px] uppercase tracking-widest text-emerald-400 font-bold block">Personalized Matching Engine Active</span>
                    </div>
                    <button 
                      onClick={onOpenSurvey}
                      className="text-[10px] font-mono text-slate-400 hover:text-white underline cursor-pointer"
                    >
                      Update Persona
                    </button>
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-sm text-white">
                      Suggested Academic Dean: <span className="text-emerald-400">{EXECUTIVE_MENTORS[getPreMatchedMentorId() || '']?.mentorName}</span>
                    </h4>
                    <p className="text-[11px] text-slate-400 leading-relaxed font-light mt-1">
                      Based on your priorities for <span className="text-slate-200 font-medium">{persona.goal === 'exams' ? 'certification prep' : persona.goal === 'research' ? 'thesis R&D guidance' : 'career growth'}</span> at the <span className="text-slate-200 font-medium">{persona.stage}</span> level, we mapped your profile instantly.
                    </p>
                  </div>
                  <div className="pt-2">
                    <button 
                      onClick={handleApplyPersonaMatch}
                      className="px-4 py-2.5 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white font-extrabold text-[10px] uppercase tracking-wider rounded-lg transition-all cursor-pointer flex items-center justify-center gap-1.5 shadow-md shadow-teal-950/20"
                    >
                      <span>Claim Tailored Roadmap Directly</span>
                      <ArrowRight className="w-3.5 h-3.5 animate-pulse" />
                    </button>
                  </div>
                </div>
              )}

              <div className="max-w-md mx-auto space-y-3">
                <h2 className="font-display font-extrabold text-xl text-slate-100 uppercase tracking-tight">
                  Design Your Customized Academic Blueprint
                </h2>
                <p className="text-slate-400 text-sm leading-relaxed">
                  In just 4 fast-paced conceptual steps, our matching engine diagnoses your operational aspirations and designates a mapped consultation layout with the ACME Executive Board.
                </p>
              </div>

              {/* Highlight Perks Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto pt-2">
                {[
                  { title: "Personalised Advisor", desc: "Paired with verified leaders including Ph.D professors & FCA charterholders." },
                  { title: "Direct Syllabus Target", desc: "Matched explicitly to WAEC, ACCA, GRE, GMAT, or Digital skills." },
                  { title: "Tailored Checklist", desc: "Download study blueprints, checklists, and active milestone dates." }
                ].map((perk, key) => (
                  <div key={key} className="bg-slate-950/60 p-4 rounded-xl border border-slate-850 text-left space-y-1">
                    <h3 className="font-display font-bold text-xs text-white flex items-center gap-1.5 uppercase font-mono tracking-wider">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
                      <span>{perk.title}</span>
                    </h3>
                    <p className="text-[11px] text-slate-500 leading-relaxed font-medium">{perk.desc}</p>
                  </div>
                ))}
              </div>

              <div className="pt-4">
                <button
                  onClick={handleStart}
                  className="px-8 py-3.5 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white font-extrabold text-xs tracking-wider uppercase rounded-xl border border-teal-500/20 hover:border-teal-400/40 transition-all cursor-pointer shadow-lg shadow-teal-900/20 flex items-center justify-center mx-auto gap-2"
                >
                  <span>Launch Advisor Matching Engine</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          )}

          {/* QUESTION LEVEL MULTISTEP */}
          {currentStep >= 0 && currentStep < MULTISTEP_QUESTIONS.length && (
            <motion.div
              key={`question-${currentStep}`}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
              className="p-6 sm:p-10 space-y-6"
            >
              {/* Question progress indices */}
              <div className="flex justify-between items-center text-xs font-mono font-bold tracking-widest text-slate-500">
                <span className="uppercase">STEP {currentStep + 1} OF {MULTISTEP_QUESTIONS.length}</span>
                <span className="text-emerald-400">{Math.round(((currentStep + 1) / MULTISTEP_QUESTIONS.length) * 100)}% COMPLETE</span>
              </div>

              {/* Progress bars indicators */}
              <div className="w-full h-1.5 bg-slate-950 rounded-full overflow-hidden flex gap-1">
                {MULTISTEP_QUESTIONS.map((_, idx) => (
                  <div
                    key={idx}
                    className={`h-full flex-grow transition-all duration-300 rounded-full ${
                      idx <= currentStep ? 'bg-gradient-to-r from-emerald-500 to-teal-500' : 'bg-slate-800'
                    }`}
                  />
                ))}
              </div>

              <div className="space-y-1">
                <h3 className="font-display font-extrabold text-lg sm:text-xl text-slate-100 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-mono font-bold flex items-center justify-center">
                    ?
                  </span>
                  <span>{MULTISTEP_QUESTIONS[currentStep].text}</span>
                </h3>
                <p className="text-xs text-slate-405 text-slate-400">Select the option that matches your current framework requirement.</p>
              </div>

              {/* Options selection stack */}
              <div className="grid grid-cols-1 gap-3.5 pt-2">
                {MULTISTEP_QUESTIONS[currentStep].options.map((option) => {
                  const OptIcon = option.icon || GraduationCap;
                  const isSelected = answers[MULTISTEP_QUESTIONS[currentStep].id] === option.value;
                  return (
                    <button
                      key={option.value}
                      onClick={() => handleSelectOption(MULTISTEP_QUESTIONS[currentStep].id, option.value)}
                      className={`text-left p-4 rounded-xl border transition-all duration-200 cursor-pointer flex items-start gap-4 group/opt ${
                        isSelected 
                          ? 'bg-emerald-950/20 border-emerald-500 shadow-md shadow-emerald-500/5' 
                          : 'bg-slate-950 hover:bg-slate-950/80 border-slate-800/80 hover:border-slate-700/80'
                      }`}
                    >
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 transition-all ${
                        isSelected 
                          ? 'bg-emerald-500/10 text-emerald-450 border border-emerald-500/20 text-emerald-400' 
                          : 'bg-slate-900 border border-slate-800 text-slate-400 group-hover/opt:text-slate-200'
                      }`}>
                        <OptIcon className="w-5 h-5 shrink-0" />
                      </div>
                      <div className="flex-grow space-y-1">
                        <div className="flex justify-between items-center">
                          <h4 className={`text-xs font-extrabold uppercase tracking-wide transition-colors ${
                            isSelected ? 'text-emerald-450 text-emerald-400' : 'text-slate-200 group-hover/opt:text-white'
                          }`}>
                            {option.label}
                          </h4>
                          <span className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 transition-all ${
                            isSelected ? 'border-emerald-500 bg-emerald-500' : 'border-slate-800 bg-transparent'
                          }`}>
                            {isSelected && <Check className="w-2.5 h-2.5 text-slate-955 text-slate-950 font-bold" />}
                          </span>
                        </div>
                        <p className="text-[11.5px] leading-relaxed text-slate-500 group-hover/opt:text-slate-400 font-medium">
                          {option.desc}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Navigation Back Panel */}
              <div className="flex justify-between items-center pt-4 border-t border-slate-805/85 border-slate-800">
                <button
                  onClick={handleBack}
                  className="px-4 py-2 text-xs font-mono font-bold tracking-widest text-slate-400 hover:text-white transition-colors cursor-pointer flex items-center gap-1.5"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>BACK</span>
                </button>
                <div className="text-[10px] font-mono text-slate-500">
                  WAT Operations Vetted &copy; 2026 ACME
                </div>
              </div>
            </motion.div>
          )}

          {/* SIMULATED MATCHING ALIGNING SCREEN */}
          {isMatching && (
            <motion.div
              key="matching"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="p-10 py-16 text-center space-y-8 flex flex-col items-center justify-center"
            >
              <div className="relative w-20 h-20">
                {/* Circular glowing animations */}
                <span className="absolute inset-0 rounded-full border-4 border-emerald-500/20" />
                <span className="absolute inset-0 rounded-full border-4 border-t-emerald-500 border-r-amber-500 animate-spin" />
                <div className="absolute inset-2 bg-slate-950 rounded-full flex items-center justify-center">
                  <Cpu className="w-7 h-7 text-emerald-400 animate-pulse" />
                </div>
              </div>

              <div className="space-y-2 max-w-sm">
                <h3 className="font-display font-extrabold text-lg text-slate-100 uppercase tracking-tight">
                  Analyzing Your Academic Profile
                </h3>
                <p className="text-slate-500 text-xs leading-relaxed font-medium">
                  We are correlating your curriculum milestones, target exams (WAEC/JAMB/ACCA/GMAT), hurdles, and schedule styles against our Executive leadership directories...
                </p>
              </div>

              <div className="w-56 h-1 bg-slate-950 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-emerald-600 to-amber-500 animate-[pulse_1s_infinite] w-full" />
              </div>
            </motion.div>
          )}

          {/* MATCHED ADVISOR DASHBOARD */}
          {currentStep === MULTISTEP_QUESTIONS.length && matchedReport && !isMatching && (
            <motion.div
              key="matched-dashboard"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className="p-4 sm:p-8 space-y-8"
            >
              
              {/* Premium matched layout header */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center p-6 bg-slate-950 rounded-xl border border-emerald-900/30 relative overflow-hidden">
                <div className="absolute top-0 right-0 px-3 py-1 bg-gradient-to-l from-emerald-500/20 to-emerald-800/10 text-[9px] font-mono tracking-widest text-emerald-400 border-b border-l border-emerald-500/25 uppercase font-black">
                  MATCH INDEX: {matchedReport.matchScore}%
                </div>

                {/* Avatar layout */}
                <div className="md:col-span-3 text-center md:text-left">
                  <div className="relative inline-block w-24 h-24 rounded-full p-1.5 bg-gradient-to-br from-emerald-600 via-emerald-500 to-amber-500 shadow-xl">
                    <div className="w-full h-full rounded-full overflow-hidden bg-slate-900 border border-slate-850">
                      {matchedReport.avatar ? (
                        <img 
                          src={matchedReport.avatar} 
                          alt={matchedReport.mentorName} 
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            // Fallback to Icon component layout
                            (e.target as any).style.display = 'none';
                            const parent = (e.target as any).parentNode;
                            const newIcon = document.createElement('div');
                            newIcon.className = "w-full h-full flex items-center justify-center text-emerald-400 bg-slate-950 uppercase font-mono text-xl";
                            newIcon.innerText = matchedReport.mentorName.slice(0, 2);
                            parent.appendChild(newIcon);
                          }}
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-emerald-400">
                          <Users className="w-8 h-8" />
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Bio text */}
                <div className="md:col-span-9 space-y-3 shrink-0">
                  <div className="space-y-0.5">
                    <span className="text-[9.5px] font-mono tracking-wide uppercase font-bold text-slate-500">
                      YOUR RECOMMENDED ACME ADVISOR
                    </span>
                    <h3 className="font-display font-extrabold text-lg text-slate-100 flex flex-wrap items-center gap-2">
                      <span>{matchedReport.mentorName}</span>
                      <span className="text-xs font-mono font-bold text-amber-500 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20 uppercase">
                        {matchedReport.credentials}
                      </span>
                    </h3>
                    <p className="text-xs text-emerald-400 font-bold tracking-tight uppercase">
                      {matchedReport.title}
                    </p>
                  </div>
                  <p className="text-slate-400 text-xs leading-relaxed font-medium">
                    {matchedReport.bio}
                  </p>
                  <div className="text-[10px] font-mono text-slate-500 border-t border-slate-800/60 pt-2 flex items-center gap-1.5">
                    <Layers className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Focus Pillar: {matchedReport.department}</span>
                  </div>
                </div>
              </div>

              {/* RECOMMENDED FRAMEWORK BLOCKS GRID */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                
                {/* 1. Pathways report checklist */}
                <div className="bg-slate-950 rounded-xl p-5 border border-slate-850 space-y-4">
                  <div className="flex justify-between items-center border-b border-slate-900 pb-3">
                    <h4 className="font-display font-extrabold text-xs tracking-wider text-slate-100 uppercase flex items-center gap-1.5">
                      <BookmarkCheck className="w-4 h-4 text-emerald-400" />
                      <span>Customized Action Checklist</span>
                    </h4>
                    <div className="flex gap-1.5">
                      <button
                        onClick={handleCopyChecklist}
                        className="p-1 px-2.5 bg-slate-900 border border-slate-800 hover:border-slate-700 hover:text-white rounded text-[10px] font-mono flex items-center gap-1 transition-all"
                        title="Copy to clipboard"
                      >
                        {copiedChecklist ? (
                          <>
                            <Check className="w-3 h-3 text-emerald-400" />
                            <span className="text-emerald-400">Copied!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3 text-slate-405 text-slate-400" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  <div className="space-y-3.5">
                    {matchedReport.checklist.map((task, idx) => (
                      <div key={idx} className="flex gap-3 text-xs leading-relaxed items-start">
                        <span className="w-5 h-5 rounded bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-mono font-bold flex items-center justify-center shrink-0 mt-0.5">
                          {idx + 1}
                        </span>
                        <div>
                          <p className="text-slate-355 text-slate-300 font-semibold">{task}</p>
                          <span className="hidden text-[10px] text-slate-500">Uncompleted</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Program matching box */}
                  <div className="bg-slate-900 rounded-xl p-3.5 border border-slate-800/80 space-y-1.5">
                    <span className="text-[9px] font-mono tracking-widest text-[#6c7482] uppercase font-bold block">
                      RECOMMENDED TRAINING COHORT
                    </span>
                    <div className="flex gap-2 items-center text-xs">
                      <Cpu className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span className="font-bold text-white uppercase">{matchedReport.recommendedProgram}</span>
                    </div>
                    <p className="text-[10px] text-slate-500 font-medium leading-relaxed">
                      This curriculum track is aligned to bypass your strategic hurdles under structural direction from your matched mentor.
                    </p>
                  </div>
                </div>

                {/* 2. Interactive simulated consultation scheduler */}
                <div className="bg-slate-950 rounded-xl p-5 border border-slate-850 space-y-4">
                  <div className="border-b border-slate-900 pb-3">
                    <h4 className="font-display font-extrabold text-xs tracking-wider text-slate-100 uppercase flex items-center gap-1.5">
                      <Calendar className="w-4 h-4 text-amber-500" />
                      <span>Instantly Book Consultation</span>
                    </h4>
                    <p className="text-[10px] text-slate-405 text-slate-400 font-medium mt-0.5">Secure a live WAT Zoom slot to clarify syllabus goals.</p>
                  </div>

                  <AnimatePresence mode="wait">
                    {!isBooked ? (
                      <motion.form
                        key="booking-form"
                        initial={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onSubmit={handleBookConsultation}
                        className="space-y-3.5"
                      >
                        <div className="grid grid-cols-2 gap-3">
                          <div className="space-y-1">
                            <label className="block text-[9.5px] font-mono font-bold text-slate-405 text-slate-400 uppercase tracking-widest">
                              Select Date
                            </label>
                            <input
                              type="date"
                              required
                              value={bookingDate}
                              onChange={(e) => setBookingDate(e.target.value)}
                              min="2026-06-18"
                              className="w-full bg-slate-900 border border-slate-800 rounded px-2.5 py-1.5 text-xs text-slate-100 focus:outline-none focus:border-emerald-500 font-mono"
                            />
                          </div>

                          <div className="space-y-1">
                            <label className="block text-[9.5px] font-mono font-bold text-slate-405 text-slate-400 uppercase tracking-widest">
                              Select Session WAT
                            </label>
                            <select
                              required
                              value={bookingTime}
                              onChange={(e) => setBookingTime(e.target.value)}
                              className="w-full bg-slate-900 border border-slate-800 rounded px-2.5 py-1.5 text-xs text-slate-100 focus:outline-none focus:border-emerald-500 font-mono"
                            >
                              <option value="">Choose Time</option>
                              <option value="09:00">09:00 WAT (Morning)</option>
                              <option value="11:30">11:30 WAT (Midday)</option>
                              <option value="14:00">14:00 WAT (Afternoon)</option>
                              <option value="16:00">16:00 WAT (Evening)</option>
                            </select>
                          </div>
                        </div>

                        <div className="space-y-1">
                          <label className="block text-[9.5px] font-mono font-bold text-slate-405 text-slate-400 uppercase tracking-widest">
                            Video Channel
                          </label>
                          <div className="grid grid-cols-3 gap-2">
                            {(['Zoom', 'TeamChat', 'Phone'] as const).map((ch) => (
                              <button
                                key={ch}
                                type="button"
                                onClick={() => setBookingChannel(ch)}
                                className={`py-1 rounded text-[10.5px] font-mono tracking-wide font-black uppercase text-center border cursor-pointer ${
                                  bookingChannel === ch 
                                    ? 'bg-amber-500/10 text-amber-400 border-amber-500/45' 
                                    : 'bg-slate-900 border-slate-805 border-slate-800 text-slate-500 hover:text-slate-300'
                                }`}
                              >
                                {ch}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div className="space-y-1">
                          <label className="block text-[9.5px] font-mono font-bold text-slate-405 text-slate-400 uppercase tracking-widest">
                            Key Goals / Hurdles Notes
                          </label>
                          <textarea
                            value={bookingNotes}
                            onChange={(e) => setBookingNotes(e.target.value)}
                            placeholder="Write exam target milestones (e.g. JAMB CBT, GMAT quant scoring, ACCA paper prep hurdles) or school consulting requirements..."
                            rows={2}
                            maxLength={300}
                            className="w-full bg-slate-900 border border-slate-800 rounded px-2.5 py-1.5 text-xs text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-emerald-500"
                          />
                        </div>

                        <button
                          type="submit"
                          className="w-full py-2.5 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white font-extrabold text-[10.5px] font-mono tracking-widest uppercase rounded border border-emerald-400/20 transition-all flex items-center justify-center gap-2 cursor-pointer shadow shadow-emerald-950/40"
                        >
                          <Send className="w-3.5 h-3.5" />
                          <span>Dispatch Consultation Request</span>
                        </button>
                      </motion.form>
                    ) : (
                      <motion.div
                        key="booking-success"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="py-6 px-4 bg-emerald-950/20 border border-emerald-500/30 rounded-xl space-y-4 text-center"
                      >
                        <div className="w-12 h-12 rounded-full bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center mx-auto text-emerald-400 animate-bounce">
                          <UserCheck className="w-6 h-6" />
                        </div>
                        <div className="space-y-1.5">
                          <h5 className="font-display font-extrabold text-white text-xs uppercase tracking-wide">
                            Consultation Dispatched
                          </h5>
                          <p className="text-slate-400 text-[11px] leading-relaxed max-w-xs mx-auto font-medium">
                            Your matching consultation is verified with <span className="font-bold text-emerald-400">{matchedReport.mentorName}</span>. A coordinator will dispatch the formal calendar invite for <span className="font-bold text-amber-400">{bookingDate}</span> at <span className="font-bold text-amber-400">{bookingTime} WAT</span> via <span className="font-bold text-emerald-400">{bookingChannel}</span>.
                          </p>
                        </div>
                        
                        <div className="bg-slate-950 p-2.5 rounded border border-slate-850 text-[10px] font-mono text-slate-500 flex justify-between gap-2 max-w-xs mx-auto">
                          <span>REGISTRY STAMP:</span>
                          <span className="text-emerald-400 font-bold">ACME-MNT-${Math.floor(1000 + Math.random() * 9000)}</span>
                        </div>

                        <button
                          onClick={() => setIsBooked(false)}
                          className="text-[10px] font-mono tracking-widest uppercase font-bold text-amber-500 hover:text-amber-400 cursor-pointer pt-1"
                        >
                          Change Date or Time
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              {/* RETRY ACTIONS BAR */}
              <div className="flex flex-col sm:flex-row justify-between items-center bg-slate-950/50 rounded-xl p-4 border border-slate-850 gap-4 mt-2">
                <div className="text-left">
                  <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block font-bold">Want to explore another corporate specialty area?</span>
                  <p className="text-[11px] text-slate-400 font-medium">Reset the matching engine questionnaire block and select alternate stages.</p>
                </div>

                <button
                  onClick={handleStart}
                  className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-slate-200 hover:text-white rounded-lg border border-slate-800/80 hover:border-slate-700 font-mono tracking-widest text-[10px] font-black uppercase transition-all duration-200 cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Restart Matcher Questionnaire</span>
                </button>
              </div>

            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
