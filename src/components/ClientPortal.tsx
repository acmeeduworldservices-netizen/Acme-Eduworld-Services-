/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import VideoPlayer, { TranscriptLine } from './VideoPlayer';
import StudentDashboard from './StudentDashboard';
import { 
  Lock, 
  ShieldCheck, 
  User, 
  Users,
  Mail, 
  Phone, 
  ArrowRight, 
  Sparkles, 
  Award, 
  CreditCard, 
  HelpCircle, 
  MessageSquare, 
  Download, 
  FileText, 
  CheckCircle, 
  BookOpen, 
  Video, 
  Plus, 
  Minus,
  Trash, 
  Eye, 
  Check, 
  ExternalLink, 
  FileDown, 
  Briefcase, 
  Key, 
  QrCode, 
  LogOut, 
  Menu, 
  Grid, 
  Search, 
  File, 
  Folder, 
  UserCheck, 
  Bell, 
  Send,
  Calendar,
  Layers,
  CheckCircle2,
  LockKeyhole,
  RefreshCw,
  Clock,
  ChevronRight,
  TrendingUp
} from 'lucide-react';

// Define the roles available for preview
type PortalRole = 'student' | 'parent' | 'teacher' | 'school' | 'corporate';

interface Course {
  id: string;
  name: string;
  progress: number;
  grade: string;
  tutor: string;
  nextClass: string;
}

interface ActivityLog {
  time: string;
  event: string;
  ip: string;
  device: string;
}

export default function ClientPortal() {
  // Navigation & Authentication states
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [activeRole, setActiveRole] = useState<PortalRole>('student');
  const [activeSubTab, setActiveSubTab] = useState<string>('dashboard');

  // Student info state & derived calculations
  const [studentSubjects, setStudentSubjects] = useState([
    { name: "Mathematics", score: 92 },
    { name: "English Language", score: 88 },
    { name: "Physics", score: 85 },
    { name: "Chemistry", score: 90 },
    { name: "Biology", score: 87 },
    { name: "Computer Science", score: 95 }
  ]);

  const [studentGoals, setStudentGoals] = useState([
    { id: 1, text: "Complete remaining courses", completed: true },
    { id: 2, text: "Maintain average score above 85%", completed: true },
    { id: 3, text: "Earn Advanced Certification", completed: true },
    { id: 4, text: "Participate in Leadership Program", completed: true },
    { id: 5, text: "Submit thesis summary draft", completed: false }
  ]);

  const [studentPerformance, setStudentPerformance] = useState({
    attendanceRate: 96,
    assignmentsTotal: 25,
    assignmentsCompleted: 24,
    coursesTotal: 10,
    coursesCompleted: 8,
    certificatesEarned: 5,
  });

  const computedAverageScore = Math.round(
    studentSubjects.reduce((total, sub) => total + sub.score, 0) / studentSubjects.length
  );

  const getPerformanceDetails = (score: number) => {
    if (score >= 80) return { label: "Excellent", color: "text-emerald-400", bg: "bg-emerald-500/10", border: "border-emerald-500/20", indicator: "🟢", dot: "bg-emerald-500" };
    if (score >= 70) return { label: "Good", color: "text-blue-400", bg: "bg-blue-500/10", border: "border-blue-500/20", indicator: "🔵", dot: "bg-blue-500" };
    if (score >= 50) return { label: "Fair", color: "text-amber-400", bg: "bg-amber-500/10", border: "border-amber-500/20", indicator: "🟡", dot: "bg-amber-500" };
    return { label: "Needs Improvement", color: "text-rose-400", bg: "bg-rose-500/10", border: "border-rose-500/20", indicator: "🔴", dot: "bg-rose-500" };
  };

  const performanceObj = getPerformanceDetails(computedAverageScore);
  const computedGoalProgress = Math.round(
    (studentGoals.filter(g => g.completed).length / studentGoals.length) * 100
  );
  
  // Login form values
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  
  // Registration form values
  const [isRegistering, setIsRegistering] = useState(false);
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regRole, setRegRole] = useState<PortalRole>('student');
  const [regPassword, setRegPassword] = useState('');
  const [regAgreed, setRegAgreed] = useState(true);

  // General Interactive States
  const [security2FA, setSecurity2FA] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Student specific mock actions
  const [assignments, setAssignments] = useState([
    { id: 1, title: "Advanced Calculus Thesis Synopsis", due: "June 25, 2026", status: "Submitted", grade: "A+" },
    { id: 2, title: "English Grammar Pedagogy Reflection", due: "June 29, 2026", status: "Pending", grade: "-" }
  ]);
  const [assignmentTitle, setAssignmentTitle] = useState('');
  const [isUploading, setIsUploading] = useState(false);

  // Live Class Simulated Webcam/Session state
  const [isWebinarOpen, setIsWebinarOpen] = useState(false);
  const [isWebinarMuted, setIsWebinarMuted] = useState(false);
  const [webinarMediaTab, setWebinarMediaTab] = useState<'video' | 'whiteboard'>('video');

  // Teacher specific score updater state
  const [studentGrades, setStudentGrades] = useState([
    { id: 1, name: "Tunde Bakare", WAECMath: 84, JAMBEnglish: 78, attend: "94%" },
    { id: 2, name: "Chisom Igwe", WAECMath: 91, JAMBEnglish: 85, attend: "100%" },
    { id: 3, name: "Aisha Mohammed", WAECMath: 75, JAMBEnglish: 88, attend: "98%" }
  ]);
  const [editGradeId, setEditGradeId] = useState<number | null>(null);
  const [editScoreMath, setEditScoreMath] = useState(80);
  const [editScoreEng, setEditScoreEng] = useState(80);

  // Teacher Lesson Notes file uploader
  const [lessonNotes, setLessonNotes] = useState([
    { id: 1, title: "Postgraduate Thesis Formulation.pdf", type: "PDF", size: "2.4 MB", date: "June 10, 2026" },
    { id: 2, title: "WAEC English Syntax Syllabus.xlsx", type: "XLS", size: "1.1 MB", date: "June 08, 2026" }
  ]);
  const [newLessonTitle, setNewLessonTitle] = useState('');

  // Parent specific communication state
  const [parentMessages, setParentMessages] = useState([
    { sender: "Tutor (Dr. Sarah)", text: "Good afternoon, your child is making incredible strides in our quantitative math masterclass. His analytical rate has shot up.", time: "10:14 AM" }
  ]);
  const [newParentMsg, setNewParentMsg] = useState('');

  // Corporate staff registration list
  const [staffRoster, setStaffRoster] = useState([
    { id: 1, name: "Ibrahim Lawal", unit: "Finance Team", course: 'Excel Advanced Modeling', status: 'In Training' },
    { id: 2, name: "Amara Nwachukwu", unit: "Sovereign Audits", course: 'Pedagogical Quality Review', status: 'Completed' }
  ]);
  const [newStaffName, setNewStaffName] = useState('');
  const [newStaffUnit, setNewStaffUnit] = useState('Executive Operations');
  const [newStaffCourse, setNewStaffCourse] = useState('Accounting Compliance');

  // School Partner Project progress roadmap
  const [schoolMilestones, setSchoolMilestones] = useState([
    { title: "Initial Structural Diagnostic Audit", date: "June 01, 2026", status: "Complete" },
    { title: "Curriculum Adaptation Roadmap Review", date: "June 08, 2026", status: "Complete" },
    { title: "Staff Continuous Pedagogy Seminars", date: "June 15, 2026", status: "In Progress" },
    { title: "Ministry Licenciate Compliance Audit", date: "July 12, 2026", status: "Scheduled" }
  ]);

  // Certificate printing generator variables
  const [certName, setCertName] = useState('Adeola Akinyemi');
  const [certType, setCertType] = useState('Professional Certification');
  const [certCourse, setCertCourse] = useState('Academic Research Methodology & Thesis Development');
  const [certGenerated, setCertGenerated] = useState(false);

  // Payment center inputs
  const [paymentAmount, setPaymentAmount] = useState('120000');
  const [paymentCourse, setPaymentCourse] = useState('Postgraduate Methodology (Abuja Hub)');
  const [paymentHistory, setPaymentHistory] = useState([
    { ref: "TXN-10948293", desc: "First Installment WAEC Prep Class", date: "May 25, 2026", amount: "₦45,000", status: "Paid" },
    { ref: "TXN-10948301", desc: "Interactive Training Guide Materials", date: "June 01, 2026", amount: "₦15,000", status: "Paid" }
  ]);
  const [payCardNum, setPayCardNum] = useState('');
  const [payCardExpiry, setPayCardExpiry] = useState('');
  const [payCardCvv, setPayCardCvv] = useState('');
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);

  // Helpdesk support state
  const [supportTickets, setSupportTickets] = useState([
    { id: "TKT-8293", title: "Missing login parameters for digital WAEC testing console", status: "Open", date: "June 11, 2026" }
  ]);
  const [ticketSubject, setTicketSubject] = useState('');

  // Future Upgrades: Exam simulator state
  const [examStarted, setExamStarted] = useState(false);
  const [examScore, setExamScore] = useState<number | null>(null);
  const [examAnswers, setExamAnswers] = useState<any>({});
  const examQuestions = [
    { id: 1, q: "ACME EduWorld Services is primarily focused on scaling what core asset?", options: ["Primary study games", "Regional human capital development, training, research, and advisory audits", "Aviation machinery", "Crypto token trading"], ans: 1 },
    { id: 2, q: "Which division of ACME supports postgraduate thesis formulation audits?", options: ["Division of Primary Care", "Postgraduate Academic Empirical Research Support unit", "The Executive Catering unit", "Mobile app developer hub"], ans: 1 }
  ];

  // Future Upgrades: Result Checker
  const [resultCode, setResultCode] = useState('');
  const [checkedResult, setCheckedResult] = useState<any>(null);

  // Future Upgrades: AI Assistant
  const [aiChatLogs, setAiChatLogs] = useState([
    { sender: "ai", text: "Welcome to ACME IntelliConsult. Seek advice on syllabus standards, training models, or institutional audit frameworks." }
  ]);
  const [aiInput, setAiInput] = useState('');
  const [aiTyping, setAiTyping] = useState(false);

  // Security activity log state
  const [activityLogs, setActivityLogs] = useState<ActivityLog[]>([
    { time: "June 11, 15:52 WAT", event: "Successful portal verification session launched", ip: "102.89.44.182", device: "Chrome / Windows Desktop" },
    { time: "June 10, 08:14 WAT", event: "Academic Report PDF Download Attempt", ip: "102.89.44.182", device: "Chrome / Windows Desktop" }
  ]);

  // Handle toast timers
  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  // Helper quick preset loggers
  const handleQuickLogin = (role: PortalRole) => {
    setActiveRole(role);
    setLoginEmail(`${role}@acmeeduworldservices.com`);
    setLoginPassword('SecretPass123!');
    
    // Auto login
    const userMap: Record<PortalRole, string> = {
      student: "Adeola Akinyemi Junior (Candidate ID: ST-4402)",
      parent: "Mr. Adeola Akinyemi Senior",
      teacher: "Dr. Sarah Thompson (Senior Pedagogy Lead)",
      school: "Dominion International High (Ahmad Bello Way, Abuja)",
      corporate: "Lagos Enterprise Steel Corp (Employee Training Division)"
    };
    
    setTimeout(() => {
      setCurrentUser(userMap[role]);
      setIsLoggedIn(true);
      setActiveSubTab('dashboard');
      triggerToast(`Successfully authenticated as ${role.toUpperCase()}`);
    }, 150);
  };

  const handleManualLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginEmail || !loginPassword) {
      triggerToast("Please provide legal authentication parameters");
      return;
    }
    
    setCurrentUser("ACME Certified Portal Stakeholder");
    setIsLoggedIn(true);
    setActiveSubTab('dashboard');
    triggerToast(`Authenticated successfully as ${activeRole.toUpperCase()}`);
  };

  const handleManualRegistration = (e: React.FormEvent) => {
    e.preventDefault();
    if (!regName || !regEmail || !regPassword) {
      triggerToast("Missing profile requirements. Complete all fields.");
      return;
    }
    
    if (!regAgreed) {
      triggerToast("Confirm standard regulatory communication consent.");
      return;
    }

    // Capture registration
    setActiveRole(regRole);
    setCurrentUser(regName);
    setIsLoggedIn(true);
    setIsRegistering(false);
    setActiveSubTab('dashboard');
    triggerToast("Registration approved. Welcome aboard!");
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentUser(null);
    setLoginEmail('');
    setLoginPassword('');
    triggerToast("Secured session detached. Logout safe.");
  };

  // Student specific submit assignment handler
  const handleAddAssignment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!assignmentTitle.trim()) return;

    setIsUploading(true);
    setTimeout(() => {
      setAssignments(prev => [
        ...prev, 
        { id: prev.length + 1, title: assignmentTitle, due: "Review in progress", status: "Submitted", grade: "Pending" }
      ]);
      setAssignmentTitle('');
      setIsUploading(false);
      triggerToast("Syllabus assignment uploaded into system directory.");
    }, 1000);
  };

  // Teacher specific grade editor save hook
  const handleSaveGrade = (id: number) => {
    setStudentGrades(prev => prev.map(s => {
      if (s.id === id) {
        return { ...s, WAECMath: editScoreMath, JAMBEnglish: editScoreEng };
      }
      return s;
    }));
    setEditGradeId(null);
    triggerToast("Student database values updated live.");
  };

  // Add lesson notes
  const handleAddLessonNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLessonTitle.trim()) return;
    setLessonNotes(prev => [
      ...prev,
      { id: prev.length + 1, title: newLessonTitle + '.pdf', type: "PDF", size: "1.8 MB", date: "June 11, 2026" }
    ]);
    setNewLessonTitle('');
    triggerToast("New lesson curriculum booklet posted.");
  };

  // Parent Message send
  const handleSendParentMsg = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newParentMsg.trim()) return;
    setParentMessages(prev => [...prev, { sender: "You (Parent)", text: newParentMsg, time: "Just now" }]);
    setNewParentMsg('');
    triggerToast("Message securely routed to Academic Counselor.");
  };

  // Corporate Staff registry
  const handleAddStaff = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStaffName.trim()) return;
    setStaffRoster(prev => [
      ...prev,
      { id: prev.length + 1, name: newStaffName, unit: newStaffUnit, course: newStaffCourse, status: 'In Training' }
    ]);
    setNewStaffName('');
    triggerToast("Corporate employee enrolled into training model.");
  };

  // Payment mock execution
  const executePayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!payCardNum || !payCardExpiry || !payCardCvv) {
      triggerToast("Complete card payment form securely.");
      return;
    }
    setIsProcessingPayment(true);
    setTimeout(() => {
      const generatedTxn = `TXN-${Math.floor(10000000 + Math.random() * 90000000)}`;
      const formattedAmt = `₦${Number(paymentAmount).toLocaleString()}`;
      setPaymentHistory(prev => [
        { ref: generatedTxn, desc: `Tuition / Consultancy: ${paymentCourse}`, date: "June 11, 2026", amount: formattedAmt, status: "Paid" },
        ...prev
      ]);
      setIsProcessingPayment(false);
      setPayCardNum('');
      setPayCardExpiry('');
      setPayCardCvv('');
      triggerToast("Transaction cleared. Secured remittance successful.");
    }, 1500);
  };

  // Submit Support Ticket
  const handleAddTicket = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ticketSubject.trim()) return;
    const generatedId = `TKT-${Math.floor(8000 + Math.random() * 1900)}`;
    setSupportTickets(prev => [
      ...prev,
      { id: generatedId, title: ticketSubject, status: "Open", date: "June 11, 2026" }
    ]);
    setTicketSubject('');
    triggerToast("Ticket successfully added to emergency queue queue.");
  };

  // AI Assistant Response generator
  const handleSendAiMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiInput.trim()) return;
    
    const userText = aiInput;
    setAiChatLogs(prev => [...prev, { sender: "user", text: userText }]);
    setAiInput('');
    setAiTyping(true);

    const responses: Record<string, string> = {
      syllabus: "ACME academic syllabus integrates certified WAEC matrices with West-African high school boards, structured by core national counselors.",
      math: "For quantitative engineering maths support, our focus centers on vector space formulation, mathematical analysis, and advanced matrix geometry solutions.",
      cert: "All certifications issued from the ACME Certificate Centre feature cryptographic verification IDs mapped to regulatory corporate registries registered under registration number RC 1948293.",
      audit: "ACME facilitates high-fidelity school audit manuals evaluating curriculum integrity, tutor competence parameters, and digital safety frameworks.",
      default: "Your consult has been ingested by the ACME IntelliConsult model. Our corporate academic advisory board is indexing resources on this topic."
    };

    setTimeout(() => {
      let match = responses.default;
      const lower = userText.toLowerCase();
      if (lower.includes('syllabus') || lower.includes('class')) match = responses.syllabus;
      else if (lower.includes('math') || lower.includes('calculus')) match = responses.math;
      else if (lower.includes('cert') || lower.includes('diploma')) match = responses.cert;
      else if (lower.includes('audit') || lower.includes('accreditation')) match = responses.audit;

      setAiChatLogs(prev => [...prev, { sender: "ai", text: match }]);
      setAiTyping(false);
    }, 1000);
  };

  // Result checker query
  const handleCheckResult = (e: React.FormEvent) => {
    e.preventDefault();
    if (!resultCode.trim()) return;

    if (resultCode.toUpperCase() === 'WAEC-2026') {
      setCheckedResult({
        candidate: currentUser || "Adeola Akinyemi Junior",
        exam: "WAEC General Certificate Session",
        year: "2026",
        results: [
          { subject: "Mathematics", grade: "A1 (Excellent)" },
          { subject: "English Language", grade: "B2 (Very Good)" },
          { subject: "Civic Education", grade: "A1 (Excellent)" },
          { subject: "Physics", grade: "B3 (Good)" },
          { subject: "Chemistry", grade: "C4 (Credit)" }
        ]
      });
      triggerToast("Examination results loaded.");
    } else {
      triggerToast("Unrecognized registration roll number. Try code: WAEC-2026");
    }
  };

  // Quiz submission
  const handleQuizAnswer = (qId: number, optionIdx: number) => {
    setExamAnswers(prev => ({ ...prev, [qId]: optionIdx }));
  };

  const handleGradeQuiz = () => {
    let score = 0;
    examQuestions.forEach(q => {
      if (examAnswers[q.id] === q.ans) score += 50;
    });
    setExamScore(score);
    triggerToast(`Quiz completed! You scored ${score}%`);
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col font-sans relative overflow-hidden" id="client-portal-root">
      {/* Background Decorative Matrix meshes */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_20%_20%,rgba(16,185,129,0.06),transparent_40%)] pointer-events-none z-0" />
      <div className="absolute bottom-0 right-0 w-full h-full bg-[radial-gradient(circle_at_80%_80%,rgba(245,158,11,0.02),transparent_40%)] pointer-events-none z-0" />

      {/* Floating System Notification popup */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div 
            initial={{ opacity: 0, y: -40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -40 }}
            className="fixed top-6 left-1/2 -translate-x-1/2 bg-amber-500 text-slate-950 font-mono font-bold text-xs px-5 py-3 rounded-full shadow-2xl z-50 flex items-center gap-2 border border-amber-400"
          >
            <Sparkles className="w-4 h-4 text-slate-950 animate-pulse" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* PORTAL OUTER BOARD */}
      {!isLoggedIn ? (
        <div className="flex-grow flex items-center justify-center py-16 px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="w-full max-w-4xl bg-slate-950 rounded-3xl overflow-hidden border border-slate-800 shadow-2xl flex flex-col lg:flex-row min-h-[580px]">
            
            {/* Branding Sidebar Info */}
            <div className="lg:w-5/12 bg-gradient-to-br from-slate-950 via-slate-950 to-emerald-950 p-8 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-slate-850 relative">
              <div className="absolute top-0 right-0 w-48 h-48 bg-emerald-500 rounded-full blur-3xl opacity-10 pointer-events-none" />
              
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <img 
                    src="/src/assets/images/corporate_logo_1781217592456.jpg" 
                    alt="ACME Logo" 
                    referrerPolicy="no-referrer"
                    className="w-11 h-11 rounded-full object-cover border border-slate-800 shadow-sm"
                  />
                  <div>
                    <span className="font-display font-black text-lg text-white block tracking-tight">ACME EDUWORLD</span>
                    <span className="text-[10px] font-mono tracking-widest text-[#10b981] font-bold block uppercase">Client Portal Hub</span>
                  </div>
                </div>

                <div className="space-y-3.5">
                  <h2 className="font-display font-black text-xl sm:text-2xl text-white tracking-tight leading-snug">
                    Your Learning Journey, Progress, and Achievements — All in One Place.
                  </h2>
                  <p className="text-slate-400 text-xs sm:text-[12.5px] leading-relaxed">
                    Access courses, attendance worksheets, credentials verification, research audit rosters, corporate invoicing parameters, and direct support services inside West Africa's premium centralized platform.
                  </p>
                </div>

                <div className="pt-2">
                  <span className="text-[9px] font-mono tracking-widest text-slate-500 uppercase font-bold block">
                    Secured Infrastructure Elements:
                  </span>
                  <div className="grid grid-cols-2 gap-2 mt-2 text-[11px] text-slate-300 font-medium">
                    <div className="flex items-center gap-1.5"><ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" /> <span>Encrypted Safe</span></div>
                    <div className="flex items-center gap-1.5"><LockKeyhole className="w-3.5 h-3.5 text-emerald-400 shrink-0" /> <span>2FA Gateway</span></div>
                  </div>
                </div>
              </div>

              {/* Quick Login Assist Trigger */}
              <div className="mt-8 pt-6 border-t border-slate-850">
                <p className="text-[10px] font-mono tracking-wider text-slate-400 font-bold mb-3 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  <span>DEMO ACCOUNT PRESETS (ONE-CLICK LOGIN)</span>
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {[
                    { role: 'student', label: 'Student' },
                    { role: 'parent', label: 'Parent' },
                    { role: 'teacher', label: 'Teacher' },
                    { role: 'school', label: 'School Partner' },
                    { role: 'corporate', label: 'Corp Corp Office' }
                  ].map((pres) => (
                    <button
                      key={pres.role}
                      onClick={() => handleQuickLogin(pres.role as PortalRole)}
                      className="bg-slate-900 hover:bg-emerald-950/40 hover:border-emerald-500/30 text-slate-300 hover:text-emerald-400 text-[10px] font-extrabold uppercase py-2 px-2.5 rounded-lg border border-slate-800 transition-all cursor-pointer text-center"
                    >
                      {pres.label}
                    </button>
                  ))}
                </div>
              </div>

            </div>

            {/* Login / Register Forms panel */}
            <div className="lg:w-7/12 p-8 sm:p-10 flex flex-col justify-center bg-slate-950 relative">
              <AnimatePresence mode="wait">
                {!isRegistering ? (
                  <motion.div
                    key="login-view"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-6"
                  >
                    <div>
                      <h3 className="font-display font-black text-xl text-white">Portal Login</h3>
                      <p className="text-slate-400 text-xs mt-1.5">Secure legal access to ACME corporate information matrices.</p>
                    </div>

                    <form onSubmit={handleManualLogin} className="space-y-4">
                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-slate-350 block">Email Address</label>
                        <div className="relative">
                          <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                          <input
                            type="email"
                            required
                            placeholder="e.g. parent@domain.com"
                            value={loginEmail}
                            onChange={(e) => setLoginEmail(e.target.value)}
                            className="w-full bg-slate-900 border border-slate-800 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 rounded-xl pl-11 pr-4 py-3 text-xs text-white placeholder-slate-500 focus:outline-none transition-all font-mono"
                          />
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-slate-350 block">Password</label>
                        <div className="relative">
                          <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                          <input
                            type="password"
                            required
                            placeholder="••••••••••••"
                            value={loginPassword}
                            onChange={(e) => setLoginPassword(e.target.value)}
                            className="w-full bg-slate-900 border border-slate-800 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 rounded-xl pl-11 pr-4 py-3 text-xs text-white placeholder-slate-500 focus:outline-none transition-all font-mono"
                          />
                        </div>
                      </div>

                      {/* Remember & forgot */}
                      <div className="flex items-center justify-between text-[11px] pt-1 select-none">
                        <label className="flex items-center gap-2 cursor-pointer text-slate-400">
                          <input
                            type="checkbox"
                            checked={rememberMe}
                            onChange={(e) => setRememberMe(e.target.checked)}
                            className="w-4 h-4 rounded text-emerald-555 focus:ring-emerald-500 border-slate-800 accent-emerald-600 bg-slate-900"
                          />
                          <span>Remember Me</span>
                        </label>
                        <button
                          type="button"
                          onClick={() => triggerToast("Credential recovery instructions routed to your registration contacts.")}
                          className="text-emerald-400 hover:text-emerald-350 font-bold underline"
                        >
                          Forgot Password?
                        </button>
                      </div>

                      {/* Manual login button */}
                      <div className="pt-2">
                        <button
                          type="submit"
                          className="w-full bg-emerald-600 hover:bg-emerald-700 text-slate-950 font-sans font-black text-xs tracking-widest uppercase py-3.5 rounded-xl transition-all cursor-pointer flex items-center justify-center gap-2"
                        >
                          <span>LOGIN SECURELY</span>
                          <ArrowRight className="w-3.5 h-3.5 text-slate-950" />
                        </button>
                      </div>

                      <div className="text-center pt-2 text-[11px] text-slate-400">
                        Don't have an account?{' '}
                        <button
                          type="button"
                          onClick={() => {
                            setRegName('');
                            setRegEmail('');
                            setRegPassword('');
                            setIsRegistering(true);
                          }}
                          className="text-[#10b981] font-bold underline cursor-pointer"
                        >
                          REGISTER NEW ACCOUNT
                        </button>
                      </div>
                    </form>
                  </motion.div>
                ) : (
                  <motion.div
                    key="register-view"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-6"
                  >
                    <div>
                      <h3 className="font-display font-black text-xl text-white">Register Portal Account</h3>
                      <p className="text-slate-400 text-xs mt-1.5">Enlist yourself to begin exploring courses, metrics and training schedules.</p>
                    </div>

                    <form onSubmit={handleManualRegistration} className="space-y-4">
                      {/* Name */}
                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-slate-350 block">Full Name</label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Ibrahim Lawal Abuja"
                          value={regName}
                          onChange={(e) => setRegName(e.target.value)}
                          className="w-full bg-slate-900 border border-slate-800 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none transition-all"
                        />
                      </div>

                      {/* Email & Phone grid */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-xs font-semibold text-slate-350 block">Email Address</label>
                          <input
                            type="email"
                            required
                            placeholder="e.g. ibrahim@outlook.com"
                            value={regEmail}
                            onChange={(e) => setRegEmail(e.target.value)}
                            className="w-full bg-slate-900 border border-slate-800 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none transition-all font-mono"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-xs font-semibold text-slate-350 block">Phone Number (Optional)</label>
                          <input
                            type="tel"
                            placeholder="e.g. +234 813 468 6081"
                            value={regPhone}
                            onChange={(e) => setRegPhone(e.target.value)}
                            className="w-full bg-slate-900 border border-slate-800 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none transition-all font-mono"
                          />
                        </div>
                      </div>

                      {/* Role selection & Password */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-xs font-semibold text-slate-350 block">Select Portal Role</label>
                          <select
                            value={regRole}
                            onChange={(e) => setRegRole(e.target.value as PortalRole)}
                            className="w-full bg-slate-900 border border-slate-800 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none transition-all"
                          >
                            <option value="student">Student Account</option>
                            <option value="parent">Parent Account</option>
                            <option value="teacher">Teacher Account</option>
                            <option value="school">Partner School Admin</option>
                            <option value="corporate">Corporate HR Office</option>
                          </select>
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-xs font-semibold text-slate-350 block">Create Password</label>
                          <input
                            type="password"
                            required
                            placeholder="••••••••••••"
                            value={regPassword}
                            onChange={(e) => setRegPassword(e.target.value)}
                            className="w-full bg-slate-900 border border-slate-800 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none transition-all font-mono"
                          />
                        </div>
                      </div>

                      {/* Agreement */}
                      <div className="pt-1">
                        <label className="flex items-start gap-2.5 cursor-pointer text-[11px] text-slate-400 select-none">
                          <input
                            type="checkbox"
                            checked={regAgreed}
                            onChange={(e) => setRegAgreed(e.target.checked)}
                            className="mt-0.5 w-4 h-4 rounded text-emerald-500 focus:ring-emerald-500 border-slate-800 accent-emerald-600 bg-slate-900"
                          />
                          <span>I agree to receive newsletters, certifications templates, and secure updates from ACME EduWorld Services.</span>
                        </label>
                      </div>

                      {/* Submit */}
                      <div className="pt-2">
                        <button
                          type="submit"
                          className="w-full bg-emerald-600 hover:bg-emerald-700 text-slate-950 font-sans font-black text-xs tracking-widest uppercase py-3.5 rounded-xl transition-all cursor-pointer flex items-center justify-center gap-2"
                        >
                          <span>CREATE SECURE ACCOUNT</span>
                          <Check className="w-4 h-4 text-slate-950" />
                        </button>
                      </div>

                      <div className="text-center pt-1 text-[11px] text-slate-400">
                        Already have a portal workspace?{' '}
                        <button
                          type="button"
                          onClick={() => setIsRegistering(false)}
                          className="text-[#10b981] font-bold underline cursor-pointer"
                        >
                          Secured Login Panel
                        </button>
                      </div>
                    </form>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

          </div>
        </div>
      ) : (
        // PORTAL INNER WORKSPACE PANEL
        <div className="flex-grow flex flex-col relative z-10">
          
          {/* Inner Header Area */}
          <div className="bg-slate-950 border-b border-slate-850 px-4 sm:px-6 lg:px-8 py-4.5">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
              
              {/* Brand and Active Logged user details */}
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-600 to-teal-850 flex items-center justify-center text-white font-black font-mono shadow-md border-2 border-emerald-500/30">
                  {activeRole.toUpperCase()[0]}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-display font-black text-[#10b981] text-sm uppercase">ACME Interactive Dashboard</span>
                    <span className="px-2 py-0.5 text-[9px] font-mono font-bold tracking-wider bg-slate-800 text-slate-350 rounded border border-slate-700 uppercase">
                      {activeRole}
                    </span>
                  </div>
                  <h2 className="text-slate-100 font-bold text-base mt-0.5 flex items-center gap-1.5">
                    <span>Welcome, {currentUser || 'Consultant'}</span>
                  </h2>
                </div>
              </div>

              {/* Status and Actions block */}
              <div className="flex flex-wrap items-center gap-3">
                
                {/* 2FA mini status */}
                <span className="inline-flex items-center gap-1.5 bg-slate-900 border border-slate-800 rounded-full px-3 py-1.5 text-[10.5px] font-mono text-slate-350">
                  <span className={`w-2 h-2 rounded-full ${security2FA ? 'bg-emerald-500 animate-pulse' : 'bg-red-500'}`} />
                  <span>2FA: {security2FA ? 'Secured Active' : 'Off'}</span>
                </span>

                {/* Switcher dropdown for demonstration testing */}
                <div className="flex items-center bg-slate-900 border border-slate-800 rounded-lg p-1 gap-1">
                  <span className="text-[9.5px] text-slate-500 font-mono px-1.5 font-bold uppercase">Role:</span>
                  {(['student', 'parent', 'teacher', 'school', 'corporate'] as PortalRole[]).map((r) => (
                    <button
                      key={r}
                      onClick={() => {
                        setActiveRole(r);
                        triggerToast(`Switched active environment: ${r.toUpperCase()}`);
                      }}
                      className={`text-[9.5px] font-mono font-extrabold uppercase py-1 px-2.5 rounded transition-all cursor-pointer ${
                        activeRole === r 
                          ? 'bg-[#10b981] text-slate-950 font-black' 
                          : 'text-slate-400 hover:text-white hover:bg-slate-800'
                      }`}
                    >
                      {r.replace('corporate', 'corp')}
                    </button>
                  ))}
                </div>

                {/* Logout */}
                <button
                  onClick={handleLogout}
                  className="bg-slate-900 hover:bg-rose-950/20 hover:border-rose-500/30 text-rose-450 hover:text-rose-400 font-mono font-bold text-[10.5px] border border-slate-800 py-1.5 px-3 rounded-lg flex items-center gap-1.5 transition-all cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Logout</span>
                </button>

              </div>

            </div>
          </div>

          {/* Main workspace division: Sidebar & Content Panel */}
          <div className="flex-grow flex flex-col lg:flex-row max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 gap-8 items-start">
            
            {/* Sidebar controller */}
            <aside className="w-full lg:w-3/12 space-y-4">
              <div className="bg-slate-950 border border-slate-850 rounded-2xl p-4.5 space-y-1.5 w-full">
                <p className="text-[9px] font-mono uppercase tracking-widest text-slate-500 font-bold px-3 pb-2 border-b border-slate-850">
                  Client Navigation Panel
                </p>
                
                {[
                  { id: 'dashboard', label: activeRole === 'student' ? 'Student Dashboard' : 'Primary Desk', icon: Grid },
                  { id: 'certificates', label: 'Certificate Centre', icon: Award },
                  { id: 'payments', label: 'Payment Centre', icon: CreditCard },
                  { id: 'resources', label: 'Resources Library', icon: Folder },
                  { id: 'ai-assistant', label: 'AI Learning Model', icon: Sparkles },
                  { id: 'security', label: 'Security & Integrity', icon: ShieldCheck },
                  { id: 'support', label: 'Support Centre', icon: MessageSquare }
                ].map((tab) => {
                  const isCurTab = activeSubTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveSubTab(tab.id)}
                      className={`w-full flex items-center justify-between px-3.5 py-3 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                        isCurTab 
                          ? 'bg-slate-900 text-[#10b981] border-l-3 border-[#10b981] shadow-xs font-black' 
                          : 'text-slate-400 hover:text-white hover:bg-slate-900/50'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <tab.icon className={`w-4 h-4 ${isCurTab ? 'text-[#10b981]' : 'text-slate-500'}`} />
                        <span>{tab.label}</span>
                      </div>
                      {isCurTab && <ChevronRight className="w-3.5 h-3.5 text-[#10b981]" />}
                    </button>
                  );
                })}
              </div>

              {/* Sidebar Quick Alert / Announcement Block */}
              <div className="bg-gradient-to-br from-slate-950 to-slate-900 border border-slate-850 rounded-2xl p-5 text-slate-400 text-xs leading-relaxed space-y-3.5">
                <div className="flex items-center gap-1.5 text-[#10b981] font-mono text-[9px] font-bold tracking-widest uppercase">
                  <Bell className="w-3.5 h-3.5 shrink-0" />
                  <span>HQ Global Notices</span>
                </div>
                <div>
                  <p className="text-slate-200 font-bold text-[11.5px]">JAMB & WAEC Preparation Seminars</p>
                  <p className="text-[10.5px] text-slate-400 mt-1">Our physical classroom cohorts in Abuja and Lagos start certification reviews this Friday. Check materials folder.</p>
                </div>
                <div className="pt-2.5 border-t border-slate-850 font-mono text-[9.5px] italic text-amber-400 flex items-center gap-1.5 justify-center">
                  <span>"Your Learning Journey, Progress, and Achievements"</span>
                </div>
              </div>
            </aside>

            {/* Inner Dashboard Content Block */}
            <main className="w-full lg:w-9/12 bg-slate-950 border border-slate-850 rounded-2xl p-6 sm:p-8 min-h-[500px]">
              
              <AnimatePresence mode="wait">
                
                {/* SUB TAB: 1. CORE DASHBOARDS PAGE */}
                {activeSubTab === 'dashboard' && (
                  <motion.div
                    key="tab-dashboard"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="space-y-6"
                  >
                    {/* Welcome banner with state indicator */}
                    <div className="border-b border-slate-850 pb-5">
                      <span className="text-[10px] font-mono tracking-widest text-[#10b981] uppercase font-bold bg-emerald-500/10 border border-emerald-500/15 px-3 py-1 rounded-sm">
                        Verified {activeRole.toUpperCase()} Environment
                      </span>
                      <h3 className="font-display font-black text-2xl text-white mt-3">{activeRole === 'student' ? 'Student Workspace Desk' : activeRole === 'parent' ? 'Parent Supervision Bureau' : activeRole === 'teacher' ? 'Pedagogy & Gradebook Desk' : activeRole === 'school' ? 'Partner Schools Administration' : 'Corporate HR Master Portal'}</h3>
                      <p className="text-slate-400 text-xs sm:text-[12.5px] mt-1.5 leading-relaxed">
                        Assess specialized actions, records lists, scheduling tools and empirical outputs tailored to your account.
                      </p>
                    </div>

                    {/* RENDER STUDENTS COMPONENT */}
                    {activeRole === 'student' && (
                      <StudentDashboard currentUser={currentUser} triggerGlobalToast={triggerToast} />
                    )}

                    {/* RENDER PARENTS COMPONENT */}
                    {activeRole === 'parent' && (
                      <div className="space-y-6">
                        
                        {/* Parent specific KPI metrics */}
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                          <div className="bg-slate-900 border border-slate-800 p-4.5 rounded-xl">
                            <span className="text-[10px] font-mono text-slate-500 uppercase block">Monitored Candidate</span>
                            <span className="font-display font-bold text-slate-200 text-sm mt-1 block">Adeola Akinyemi Junior</span>
                            <span className="text-[10px] text-emerald-400 font-mono mt-1 block">Class Roll Code: ST-4402</span>
                          </div>
                          <div className="bg-slate-900 border border-slate-800 p-4.5 rounded-xl">
                            <span className="text-[10px] font-mono text-slate-500 uppercase block">Curriculum Engagement</span>
                            <span className="font-display font-bold text-[#10b981] text-2xl mt-1 block">94.8%</span>
                            <span className="text-[10px] text-slate-400 font-mono mt-1 block">Based on 18 cohorts audited</span>
                          </div>
                          <div className="bg-slate-900 border border-slate-800 p-4.5 rounded-xl">
                            <span className="text-[10px] font-mono text-slate-500 uppercase block">Total Tuition Paid</span>
                            <span className="font-display font-medium text-slate-200 text-base mt-2 block flex items-center justify-between">
                              <span>₦60,000</span>
                              <span className="text-[10px] font-mono text-emerald-400">Clear</span>
                            </span>
                          </div>
                        </div>

                        {/* Attendance Tracker */}
                        <div className="border border-slate-850 rounded-2xl p-5.5 space-y-4">
                          <h4 className="font-display font-bold text-slate-100 text-sm flex items-center gap-2">
                            <Calendar className="w-4 h-4 text-[#10b981]" />
                            <span>Attendance & Timetable Compliance Reports</span>
                          </h4>
                          
                          <div className="bg-slate-950 p-4 rounded-xl border border-slate-850 text-xs text-slate-400 space-y-3">
                            <div className="flex justify-between items-center text-[10.5px] font-mono tracking-wider text-slate-500 outline-b pb-1">
                              <span>SESSION TOPIC</span>
                              <span>STATUS METRIC</span>
                            </div>
                            <div className="flex justify-between items-center">
                              <span>Calculus Limits and Mathematical Continuity Session (June 09)</span>
                              <span className="text-emerald-400 font-mono font-bold">✓ PRESENT</span>
                            </div>
                            <div className="flex justify-between items-center">
                              <span>Scientific Literature Formulation Workshop (June 05)</span>
                              <span className="text-emerald-400 font-mono font-bold">✓ PRESENT</span>
                            </div>
                            <div className="flex justify-between items-center">
                              <span>WAEC Past Papers Review Vol 4 Math (May 29)</span>
                              <span className="text-emerald-400 font-mono font-bold">✓ PRESENT</span>
                            </div>
                          </div>
                        </div>

                        {/* Dialogues with Educators - Parents Chat */}
                        <div className="border border-slate-850 rounded-2xl p-5.5 space-y-4">
                          <h4 className="font-display font-bold text-sm text-slate-100 flex items-center gap-1.5">
                            <MessageSquare className="w-4.5 h-4.5 text-[#10b981]" />
                            <span>Academic Counselor Liaison Hub</span>
                          </h4>
                          
                          {/* Chat space */}
                          <div className="bg-slate-950 rounded-xl p-4 border border-slate-850 h-44 overflow-y-auto space-y-3">
                            {parentMessages.map((msg, i) => (
                              <div key={i} className={`p-3 rounded-lg text-xs leading-relaxed max-w-[85%] ${
                                msg.sender.includes('Tutor') ? 'bg-slate-900 text-slate-200 self-start' : 'bg-emerald-950/40 text-emerald-300 border border-emerald-500/10 ml-auto'
                              }`}>
                                <p className="text-[9.5px] font-mono text-slate-500 uppercase select-none mb-1">{msg.sender} ({msg.time})</p>
                                <p className="font-medium">{msg.text}</p>
                              </div>
                            ))}
                          </div>

                          <form onSubmit={handleSendParentMsg} className="flex gap-2">
                            <input
                              type="text"
                              value={newParentMsg}
                              onChange={(e) => setNewParentMsg(e.target.value)}
                              placeholder="Type private message to your child's math/english advisor..."
                              className="flex-grow bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-550 focus:outline-none focus:border-[#10b981]"
                            />
                            <button
                              type="submit"
                              className="bg-[#10b981] hover:bg-emerald-600 text-slate-950 font-extrabold text-xs px-5 rounded-xl cursor-pointer"
                            >
                              Send
                            </button>
                          </form>
                        </div>

                      </div>
                    )}

                    {/* RENDER TEACHERS COMPONENT */}
                    {activeRole === 'teacher' && (
                      <div className="space-y-6">
                        
                        {/* Course administration score editor */}
                        <div className="border border-slate-850 rounded-2xl p-5.5 space-y-4">
                          <h4 className="font-display font-medium text-sm text-slate-100 uppercase tracking-wide flex items-center gap-2">
                            <Users className="w-4.5 h-4.5 text-[#10b981]" />
                            <span>Student Performance Tracker & Gradebook</span>
                          </h4>
                          <p className="text-slate-400 text-xs">
                            Select a record index to override student math or english results live in the central educational schema file.
                          </p>

                          <div className="overflow-x-auto">
                            <table className="w-full text-left text-xs text-slate-400">
                              <thead>
                                <tr className="border-b border-slate-800 text-[10px] uppercase font-mono text-slate-500">
                                  <th className="py-2.5 px-3">Candidate Name</th>
                                  <th className="py-2.5 px-3 text-center">WAEC Math Score</th>
                                  <th className="py-2.5 px-3 text-center">JAMB English Score</th>
                                  <th className="py-2.5 px-3 text-center">Attendance Comp</th>
                                  <th className="py-2.5 px-3 text-right">Database Action</th>
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-slate-850">
                                {studentGrades.map((std) => (
                                  <tr key={std.id} className="hover:bg-slate-900/40">
                                    <td className="py-3 px-3 font-bold text-slate-205">{std.name}</td>
                                    <td className="py-3 px-3 text-center font-mono font-bold text-emerald-400">{std.WAECMath} / 100</td>
                                    <td className="py-3 px-3 text-center font-mono font-bold text-emerald-400">{std.JAMBEnglish} / 100</td>
                                    <td className="py-3 px-3 text-center font-mono">{std.attend}</td>
                                    <td className="py-3 px-3 text-right">
                                      {editGradeId === std.id ? (
                                        <div className="flex items-center gap-1.5 justify-end">
                                          <input 
                                            type="number" 
                                            value={editScoreMath} 
                                            onChange={(e) => setEditScoreMath(Number(e.target.value))}
                                            className="w-12 bg-slate-950 border border-slate-700 text-center text-xs py-0.5 rounded"
                                          />
                                          <input 
                                            type="number" 
                                            value={editScoreEng} 
                                            onChange={(e) => setEditScoreEng(Number(e.target.value))}
                                            className="w-12 bg-slate-950 border border-slate-700 text-center text-xs py-0.5 rounded"
                                          />
                                          <button 
                                            onClick={() => handleSaveGrade(std.id)}
                                            className="bg-emerald-600 text-slate-950 text-[10px] font-bold py-0.5 px-2 rounded"
                                          >
                                            Save
                                          </button>
                                        </div>
                                      ) : (
                                        <button
                                          onClick={() => {
                                            setEditGradeId(std.id);
                                            setEditScoreMath(std.WAECMath);
                                            setEditScoreEng(std.JAMBEnglish);
                                          }}
                                          className="text-[#10b981] hover:underline font-mono text-[10.5px] font-bold"
                                        >
                                          Edit Marks
                                        </button>
                                      )}
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        </div>

                        {/* Lesson notes upload directory */}
                        <div className="border border-slate-850 rounded-2xl p-5.5 space-y-4">
                          <h4 className="font-display font-black text-[#10b981] text-xs uppercase tracking-widest">
                            Upload lesson plans & training booklets
                          </h4>
                          
                          <form onSubmit={handleAddLessonNote} className="flex gap-2">
                            <input
                              type="text"
                              required
                              placeholder="e.g. Masterclass Lecture 4 - Qualitative Matrices Study PDF"
                              value={newLessonTitle}
                              onChange={(e) => setNewLessonTitle(e.target.value)}
                              className="flex-grow bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-[#10b981]"
                            />
                            <button
                              type="submit"
                              className="bg-[#10b981] text-slate-950 font-bold px-4 py-2 rounded-xl text-xs hover:bg-emerald-600 transition-all cursor-pointer"
                            >
                              Post File
                            </button>
                          </form>

                          <div className="space-y-2">
                            {lessonNotes.map((note) => (
                              <div key={note.id} className="bg-slate-950 p-3.5 rounded-xl border border-slate-850 flex items-center justify-between gap-4 text-xs font-mono">
                                <div className="flex items-center gap-2">
                                  <File className="w-4 h-4 text-emerald-500" />
                                  <span className="text-slate-200 font-sans">{note.title}</span>
                                </div>
                                <div className="text-slate-500 text-[10px]">
                                  <span>{note.size} | Uploaded: {note.date}</span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                      </div>
                    )}

                    {/* RENDER PARTNER HIGH SCHOOLS COMPONENT */}
                    {activeRole === 'school' && (
                      <div className="space-y-6">
                        
                        {/* Audit roadmap indicators */}
                        <div className="border border-slate-850 rounded-2xl p-5.5 space-y-4">
                          <h4 className="font-display font-black text-sm text-slate-205 flex items-center gap-1.5 uppercase">
                            <Layers className="w-4.5 h-4.5 text-[#10b981]" />
                            <span>Liaison Licensing & Accreditation Roadmap</span>
                          </h4>
                          <p className="text-slate-400 text-xs">
                            ACME EduWorld supports partner private founders in achieving official regulatory compliance, training curricula accreditation, and technical advisory reports.
                          </p>

                          <div className="space-y-3 pt-2">
                            {schoolMilestones.map((ms, index) => (
                              <div key={index} className="flex items-center gap-3.5 bg-slate-900/80 border border-slate-850 p-4 rounded-xl text-xs">
                                <div className={`w-6 h-6 rounded-full flex items-center justify-center font-mono font-bold text-[10px] shrink-0 ${
                                  ms.status === 'Complete' ? 'bg-emerald-950 text-emerald-400 border border-emerald-500/20' : ms.status === 'In Progress' ? 'bg-amber-950 text-amber-400 border border-amber-500/20' : 'bg-slate-950 text-slate-500 border border-slate-800'
                                }`}>
                                  {index + 1}
                                </div>
                                <div className="flex-grow">
                                  <p className="font-bold text-slate-200">{ms.title}</p>
                                  <p className="text-[10px] text-slate-500 font-mono mt-0.5">Execution timeline target: {ms.date}</p>
                                </div>
                                <span className={`text-[10px] uppercase font-mono px-2.5 py-0.5 rounded-sm font-extrabold pb-1 border ${
                                  ms.status === 'Complete' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : ms.status === 'In Progress' ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' : 'bg-slate-950 text-slate-500 border-slate-800'
                                }`}>
                                  {ms.status}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Submit audit request query */}
                        <div className="bg-slate-900 border border-slate-850 rounded-xl p-5 space-y-3">
                          <h4 className="font-display font-medium text-slate-100 text-xs uppercase tracking-wider">Submit School Advisory Audit Request</h4>
                          <p className="text-slate-405 text-[11px] leading-relaxed">Let our regulatory board assist with curriculum modifications or staff capacity audits.</p>
                          <button
                            onClick={() => {
                              setActiveSubTab('support');
                              setTicketSubject(`Auditing consultation for ${currentUser}`);
                              triggerToast("Redirected to query queue.");
                            }}
                            className="bg-emerald-600 hover:bg-emerald-700 text-slate-950 text-[10.5px] font-black uppercase tracking-wider py-2 px-4 rounded-lg cursor-pointer inline-flex items-center gap-1.5"
                          >
                            <span>Open Advisory Proposal Ticket</span>
                            <ArrowRight className="w-3.5 h-3.5 text-slate-950" />
                          </button>
                        </div>

                      </div>
                    )}

                    {/* RENDER CORPORATE HR TRAINING PORTAL */}
                    {activeRole === 'corporate' && (
                      <div className="space-y-6">
                        
                        {/* Batched staff registry form */}
                        <div className="border border-slate-850 rounded-2xl p-5.5 space-y-4">
                          <h4 className="font-display font-bold text-sm text-slate-105 uppercase tracking-wide flex items-center gap-2">
                            <Briefcase className="w-4.5 h-4.5 text-[#10b981]" />
                            <span>Employee capacity training roster</span>
                          </h4>
                          <p className="text-slate-400 text-xs">
                            Add, monitor, and configure corporate employee participants enrolled into our certified professional modules.
                          </p>

                          <form onSubmit={handleAddStaff} className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                            <input
                              type="text"
                              required
                              placeholder="Employee Full Name"
                              value={newStaffName}
                              onChange={(e) => setNewStaffName(e.target.value)}
                              className="bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-[#10b981]"
                            />
                            <input
                              type="text"
                              placeholder="Department / Unit"
                              value={newStaffUnit}
                              onChange={(e) => setNewStaffUnit(e.target.value)}
                              className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-[#10b981]"
                            />
                            <select
                              value={newStaffCourse}
                              onChange={(e) => setNewStaffCourse(e.target.value)}
                              className="bg-slate-950 border border-slate-800 rounded-xl px-2 py-2.5 text-xs text-white focus:outline-none focus:border-[#10b981]"
                            >
                              <option value="Accounting & Finance Standards">Accounting Standards</option>
                              <option value="Pedagogical Quality Review">Pedagogical Rigour</option>
                              <option value="Excel Advanced Modeling">Excel Modeling</option>
                              <option value="Project Management Ethics">PM Ethics</option>
                            </select>
                            <button
                              type="submit"
                              className="bg-[#10b981] text-slate-950 font-black text-xs py-2 rounded-xl hover:bg-emerald-600 transition-all cursor-pointer"
                            >
                              Enroll Staff
                            </button>
                          </form>

                          {/* List of active employees */}
                          <div className="overflow-x-auto pt-2">
                            <table className="w-full text-left text-xs text-slate-400">
                              <thead>
                                <tr className="border-b border-slate-800 text-[10px] uppercase font-mono text-slate-500">
                                  <th className="py-2 px-3">Staff Name</th>
                                  <th className="py-2 px-3">HR Department</th>
                                  <th className="py-2 px-3">Assigned Program Module</th>
                                  <th className="py-2 px-3 text-right">Acquisition State</th>
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-slate-850">
                                {staffRoster.map((st) => (
                                  <tr key={st.id} className="hover:bg-slate-900/40">
                                    <td className="py-3 px-3 font-bold text-slate-200">{st.name}</td>
                                    <td className="py-3 px-3">{st.unit}</td>
                                    <td className="py-3 px-3 font-mono text-emerald-400 text-[11px]">{st.course}</td>
                                    <td className="py-3 px-3 text-right">
                                      <span className={`px-2 py-0.5 text-[9.5px] font-mono rounded-sm border ${
                                        st.status === 'Completed' ? 'bg-emerald-500/10 text-[#10b981] border-emerald-500/20' : 'bg-slate-900 text-slate-400 border-slate-800'
                                      }`}>
                                        {st.status}
                                      </span>
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        </div>

                      </div>
                    )}

                  </motion.div>
                )}

                {/* SUB TAB: 2. CERTIFICATE CENTRE */}
                {activeSubTab === 'certificates' && (
                  <motion.div
                    key="tab-certificates"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="space-y-6"
                  >
                    <div className="border-b border-slate-850 pb-5">
                      <span className="text-[10px] font-mono tracking-widest text-emerald-400 uppercase font-black">
                        CENTRALIZED CREDENTIAL DIRECTORY
                      </span>
                      <h3 className="font-display font-black text-2xl text-white mt-3">ACME Interactive Certificate System</h3>
                      <p className="text-slate-450 text-xs leading-relaxed mt-1">
                        Input details below to generate a real-time cryptographic visual preview of course diplomas, capacity workshop certs, or expert badges.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                      
                      {/* Form panel */}
                      <div className="lg:col-span-5 bg-slate-900 border border-slate-850 p-5 rounded-2xl space-y-4">
                        <div className="space-y-1.5">
                          <label className="text-xs font-semibold text-slate-350 block">Recipient Name on Diploma</label>
                          <input
                            type="text"
                            value={certName}
                            onChange={(e) => setCertName(e.target.value)}
                            className="w-full bg-slate-950 border border-slate-800 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 rounded-xl px-4 py-2.5 text-xs text-white"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="text-xs font-semibold text-slate-350 block">Authorization Seal Type</label>
                          <select
                            value={certType}
                            onChange={(e) => setCertType(e.target.value)}
                            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none"
                          >
                            <option value="Professional Certification">Professional Certification</option>
                            <option value="Academic Course Diploma">Academic Course Diploma</option>
                            <option value="Workshop Attendance Certificate">Workshop Attendance Certificate</option>
                            <option value="Training Completion Certificate">Training Completion Certificate</option>
                            <option value="Technical Digital Badge">Accredited Digital Badge</option>
                          </select>
                        </div>

                        <div className="space-y-1.5">
                          <label className="text-xs font-semibold text-slate-350 block">Syllabus Subject Domain</label>
                          <select
                            value={certCourse}
                            onChange={(e) => setCertCourse(e.target.value)}
                            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none"
                          >
                            <option value="Academic Research Methodology & Thesis Development">Academic Research & Thesis Development</option>
                            <option value="Executive MBA Capacity Masterclass">Executive MBA Capacity Masterclass</option>
                            <option value="Advanced English Grammar & Pedagogy Standards">English Pedagogy Standards</option>
                            <option value="Quantitative Calculus & Advanced Math Prep">Quantitative Calculus & Calculus Prep</option>
                          </select>
                        </div>

                        <button
                          onClick={() => {
                            setCertGenerated(true);
                            triggerToast("Cryptographic signature parameters mapped successfully.");
                          }}
                          className="w-full bg-[#10b981] hover:bg-emerald-600 text-slate-950 font-sans font-black text-xs tracking-widest uppercase py-3 rounded-xl cursor-pointer"
                        >
                          GENERATE SECURITY PREVIEW
                        </button>
                      </div>

                      {/* Rendering Canvas area */}
                      <div className="lg:col-span-7 space-y-5">
                        
                        {certGenerated ? (
                          <div id="certificate-preview-card" className="bg-amber-50 rounded-2xl p-6 border-8 border-emerald-900 shadow-xl text-slate-900 space-y-6 relative overflow-hidden">
                            {/* Watermark patterns */}
                            <div className="absolute inset-0 bg-transparent bg-[radial-gradient(ellipse_at_center,rgba(16,185,129,0.03),transparent_70%)] pointer-events-none" />
                            <div className="absolute top-4 right-4 text-emerald-900/10 font-bold font-mono text-3xl">SECURED PORTAL DIRECTORY</div>
                            
                            <div className="text-center space-y-1">
                              <span className="font-display font-black text-xs tracking-widest uppercase text-emerald-800">ACME EduWorld Services</span>
                              <p className="text-[10px] text-slate-500 font-mono tracking-widest uppercase">Federal Registration Security Seal RC: 1948293</p>
                              <div className="w-24 h-0.5 bg-emerald-700 mx-auto mt-2" />
                            </div>

                            <div className="text-center space-y-4">
                              <span className="text-[11px] font-sans font-medium uppercase tracking-widest text-[#caa05a] block">This legal document attests that</span>
                              
                              <h4 className="font-serif font-black text-xl italic border-b border-dashed border-slate-300 pb-2 max-w-sm mx-auto text-emerald-950">
                                {certName || 'Adeola Akinyemi'}
                              </h4>

                              <p className="text-xs text-slate-650 max-w-md mx-auto leading-relaxed">
                                has successfully pursued the curriculum guidelines, submitted required evaluation essays, and achieved absolute performance parameters in our certified workshop and course curriculum:
                              </p>

                              <p className="font-display font-black text-[13px] uppercase text-slate-900 tracking-tight">
                                {certCourse}
                              </p>

                              <p className="text-[10.5px] text-slate-500 font-mono">
                                Category Index: <span className="font-bold text-emerald-800">{certType}</span>
                              </p>
                            </div>

                            <div className="pt-4 border-t border-slate-200/60 flex justify-between items-end text-[9px] font-mono text-slate-400">
                              <div>
                                <span className="block font-bold text-slate-700">Abuja Headquarters, West Africa</span>
                                <span>Verification ID Code: ACME-8293-F9</span>
                              </div>
                              <div className="text-right">
                                <span className="block text-emerald-805 font-bold uppercase">ACME REGULATORY SEAL</span>
                                <span>Dated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                              </div>
                            </div>

                            <div className="pt-2 flex justify-center">
                              <button
                                onClick={() => {
                                  window.print();
                                }}
                                className="bg-slate-900 hover:bg-slate-950 text-white font-mono text-[10.5px] px-4 py-2 rounded shadow-md flex items-center gap-1.5 cursor-pointer"
                              >
                                <Download className="w-3.5 h-3.5" />
                                <span>Print / Download PDF Diploma</span>
                              </button>
                            </div>

                          </div>
                        ) : (
                          <div className="h-64 bg-slate-900 border border-dashed border-slate-800 rounded-2xl flex flex-col items-center justify-center text-slate-500 gap-2">
                            <Award className="w-12 h-12 text-slate-700 animate-pulse" />
                            <p className="text-xs font-medium font-mono">Fill recipient credentials to render interactive PDF seal.</p>
                          </div>
                        )}

                        {/* List other default certificates ready */}
                        <div className="bg-slate-900/60 border border-slate-850 p-4 rounded-xl space-y-2.5">
                          <h5 className="text-[10px] font-mono uppercase text-slate-450 tracking-wider">Available for quick download:</h5>
                          <ul className="text-xs space-y-2">
                            <li className="flex justify-between items-center text-slate-300 font-mono bg-slate-950 p-2 rounded">
                              <span>✓ Workshop Attendance Certificate (Parent Pedagogy Forum)</span>
                              <button onClick={() => { setCertName('Adeola Akinyemi'); setCertType('Workshop Attendance Certificate'); setCertCourse('Advanced English Grammar & Pedagogy Standards'); setCertGenerated(true); }} className="text-emerald-400 hover:underline">Render</button>
                            </li>
                            <li className="flex justify-between items-center text-slate-300 font-mono bg-slate-950 p-2 rounded">
                              <span>✓ Course Completion Diploma (Professional Excel Analysis)</span>
                              <button onClick={() => { setCertName('Ibrahim Lawal'); setCertType('Professional Certification'); setCertCourse('Executive MBA Capacity Masterclass'); setCertGenerated(true); }} className="text-emerald-400 hover:underline">Render</button>
                            </li>
                          </ul>
                        </div>

                      </div>

                    </div>
                  </motion.div>
                )}

                {/* SUB TAB: 3. PAYMENT CENTRE */}
                {activeSubTab === 'payments' && (
                  <motion.div
                    key="tab-payments"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="space-y-6"
                  >
                    <div className="border-b border-slate-850 pb-5">
                      <span className="text-[10px] font-mono tracking-widest text-[#10b981] uppercase font-bold bg-emerald-500/10 px-3 py-1 rounded">
                        Secure Remittance Console
                      </span>
                      <h3 className="font-display font-black text-2xl text-white mt-3">ACME central payment registry</h3>
                      <p className="text-slate-455 text-xs mt-1">Manage course tuition payments, consultancy diagnostic program audits, and view transaction audits parameters.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
                      
                      {/* Remit form */}
                      <form onSubmit={executePayment} className="md:col-span-6 bg-slate-900 border border-slate-850 p-6 rounded-2xl space-y-4">
                        <h4 className="font-display font-extrabold text-[#11b981] text-sm uppercase tracking-wider flex items-center gap-1.5 pb-2 border-b border-slate-800">
                          <CreditCard className="w-4 h-4" />
                          <span>Interactive Credit Card Portal</span>
                        </h4>

                        <div className="space-y-1.5">
                          <label className="text-xs font-semibold text-slate-300 block">Syllabus Program / Invoiced Service</label>
                          <select
                            value={paymentCourse}
                            onChange={(e) => setPaymentCourse(e.target.value)}
                            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-white"
                          >
                            <option value="Postgraduate Methodology (Abuja Hub)">Postgraduate Methodology & Thesis Core - ₦120,000</option>
                            <option value="JAMB / WAEC Prep Classes Complete">JAMB / WAEC Prep Complete Syllabus - ₦45,000</option>
                            <option value="Custom Private Institution Diagnostic Audit">Founder Administration Consulting Diagnostic - ₦250,000</option>
                          </select>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div className="space-y-1.5">
                            <label className="text-xs font-semibold text-slate-305 block">Tuition Deposit (₦)</label>
                            <input
                              type="number"
                              value={paymentAmount}
                              onChange={(e) => setPaymentAmount(e.target.value)}
                              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white font-mono"
                            />
                          </div>
                          <div className="space-y-1.5">
                            <label className="text-xs font-semibold text-slate-305 block">Credit Card Number</label>
                            <input
                              type="text"
                              required
                              placeholder="4111 2222 3333 4444"
                              value={payCardNum}
                              onChange={(e) => setPayCardNum(e.target.value)}
                              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white font-mono"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div className="space-y-1.5">
                            <label className="text-xs font-semibold text-slate-305 block">Expiry (MM/YY)</label>
                            <input
                              type="text"
                              required
                              placeholder="12/28"
                              value={payCardExpiry}
                              onChange={(e) => setPayCardExpiry(e.target.value)}
                              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white font-mono"
                            />
                          </div>
                          <div className="space-y-1.5">
                            <label className="text-xs font-semibold text-slate-305 block">Security CVV</label>
                            <input
                              type="password"
                              required
                              placeholder="•••"
                              value={payCardCvv}
                              onChange={(e) => setPayCardCvv(e.target.value)}
                              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white font-mono"
                            />
                          </div>
                        </div>

                        <button
                          type="submit"
                          disabled={isProcessingPayment}
                          className="w-full bg-emerald-600 hover:bg-emerald-700 text-slate-950 font-sans font-black text-xs tracking-widest uppercase py-3.5 rounded-xl cursor-pointer transition-all flex items-center justify-center gap-2"
                        >
                          {isProcessingPayment ? (
                            <span>Verifying Merchant Gateway...</span>
                          ) : (
                            <>
                              <span>SUBMIT SECURE REMITTANCE</span>
                              <CheckCircle className="w-4 h-4 text-slate-950" />
                            </>
                          )}
                        </button>
                      </form>

                      {/* Payment history list */}
                      <div className="md:col-span-6 space-y-4">
                        <h4 className="font-display font-medium text-slate-105 text-xs uppercase tracking-widest font-mono">
                          LATEST CORPORATE TRANSACTIONS REGISTER
                        </h4>

                        <div className="space-y-2">
                          {paymentHistory.map((pt, i) => (
                            <div key={i} className="bg-slate-900 border border-slate-850 rounded-xl p-4 text-xs font-mono space-y-2">
                              <div className="flex justify-between items-center">
                                <span className="text-[#10b981] font-bold">{pt.ref}</span>
                                <span className="text-[10px] bg-emerald-500/10 text-[#10b981] border border-emerald-500/20 rounded px-1.5 font-sans font-bold uppercase">{pt.status}</span>
                              </div>
                              <p className="text-slate-200 font-sans font-bold">{pt.desc}</p>
                              <div className="flex justify-between items-center text-slate-500 text-[10px]">
                                <span>Remitted: {pt.date}</span>
                                <span className="text-white font-bold">{pt.amount}</span>
                              </div>
                            </div>
                          ))}
                        </div>

                        <div className="bg-slate-900/40 border border-slate-850 p-4 rounded-xl text-xs space-y-2">
                          <p className="font-bold text-slate-300">Need corporate invoice or tuition installment plan adjustments?</p>
                          <p className="text-slate-400 text-[11px] leading-relaxed">Please message our administrative compliance directory desk for legal installment schedules.</p>
                        </div>
                      </div>

                    </div>
                  </motion.div>
                )}

                {/* SUB TAB: 4. RESOURCES LIBRARY */}
                {activeSubTab === 'resources' && (
                  <motion.div
                    key="tab-resources"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="space-y-6"
                  >
                    <div className="border-b border-slate-850 pb-5">
                      <span className="text-[10px] font-mono tracking-widest text-[#10b981] uppercase font-bold bg-emerald-500/10 px-2.5 py-1 rounded">
                        Central Digital Repository
                      </span>
                      <h3 className="font-display font-black text-2xl text-white mt-3">Empirical Resource Matrices</h3>
                      <p className="text-slate-455 text-xs mt-1">Download syllabuses, teacher capacity handbook modules, exam codes lists and regulatory corporate diagnostic guidelines.</p>
                    </div>

                    {/* Resources Folders grid */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      
                      {[
                        { title: "WAEC Preparatory Guides", count: "8 Syllabuses", path: "syllabus/", color: "text-[#10b981]" },
                        { title: "Thesis Support Manuals", count: "12 Empirical Papers", path: "research/", color: "text-amber-400" },
                        { title: "Auditing & Consultancy", count: "4 Advisory Toolkits", path: "governance/", color: "text-sky-400" }
                      ].map((fol, idx) => (
                        <div key={idx} className="bg-slate-900 border border-slate-850 hover:border-emerald-500/40 p-5 rounded-2xl transition-all space-y-3 shrink-0">
                          <div className="flex justify-between items-start">
                            <Folder className={`w-8 h-8 ${fol.color}`} />
                            <span className="text-slate-500 font-mono text-[10px]/tight">{fol.count}</span>
                          </div>
                          <div>
                            <h4 className="font-display font-extrabold text-[#edeef0] text-sm">{fol.title}</h4>
                            <p className="text-[10px] text-slate-500 font-mono mt-1">Directory pathway: /{fol.path}</p>
                          </div>
                        </div>
                      ))}

                    </div>

                    {/* Quick files index list */}
                    <div className="border border-slate-850 rounded-2xl p-5 space-y-4">
                      <h4 className="font-display font-bold text-xs text-slate-105 uppercase tracking-wider font-mono">
                        GLOBAL READILY DOWNLOADABLE CURRICULUM SCHEMAS
                      </h4>

                      <div className="space-y-2">
                        {[
                          { name: "2026 ACME Teacher Training Excellence Handbook.pdf", type: "PDF Booklet", size: "4.8 MB" },
                          { name: "Postgraduate Thesis Formulation Master Methods Step-by-Step.docx", type: "DOCX Guide", size: "1.9 MB" },
                          { name: "WAEC Quantitative Mathematics Past papers 10-Year Compilation.pdf", type: "PDF Preparation Sheet", size: "12.4 MB" }
                        ].map((fl, i) => (
                          <div key={i} className="bg-slate-950 p-4 rounded-xl border border-slate-850 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs">
                            <div className="flex items-center gap-2.5 text-slate-205">
                              <FileText className="w-5 h-5 text-emerald-505 shrink-0" />
                              <span className="font-medium">{fl.name}</span>
                            </div>
                            <div className="flex items-center gap-4 text-[10.5px] font-mono text-slate-500 self-end sm:self-auto">
                              <span>{fl.type} | {fl.size}</span>
                              <button
                                onClick={() => triggerToast(`Beginning secured download sequence for document: ${fl.name.substring(0,25)}...`)}
                                className="text-emerald-400 hover:text-emerald-300 font-bold underline"
                              >
                                Download
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                  </motion.div>
                )}

                {/* SUB TAB: 5. AI INTELLECTIVE MODEL ASSISTANT */}
                {activeSubTab === 'ai-assistant' && (
                  <motion.div
                    key="tab-ai-assistant"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="space-y-6"
                  >
                    <div className="border-b border-slate-850 pb-5">
                      <span className="text-[10px] font-mono tracking-widest text-amber-400 uppercase font-black bg-amber-500/10 px-2.5 py-1 rounded">
                        AI INTEGRATIVE FUTURE UPGRADE
                      </span>
                      <h3 className="font-display font-black text-2xl text-white mt-3">ACME IntelliConsult Assistant</h3>
                      <p className="text-slate-455 text-xs mt-1">Interact with our predictive pedagogical model regarding WAEC preparations, curriculum adaptations, or accreditation requirements.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
                      
                      {/* AI Chatbox Widget */}
                      <div className="md:col-span-8 bg-slate-900 border border-slate-850 rounded-2xl p-4 sm:p-5 space-y-4">
                        <div className="bg-slate-950 rounded-xl p-4 border border-slate-850 h-64 overflow-y-auto space-y-3">
                          {aiChatLogs.map((log, key) => (
                            <div key={key} className={`p-3 rounded-lg text-xs leading-relaxed max-w-[85%] ${
                              log.sender === 'ai' ? 'bg-slate-900 text-slate-200' : 'bg-emerald-950/40 text-emerald-300 border border-emerald-500/10 ml-auto'
                            }`}>
                              <p className="text-[9.5px] font-mono text-slate-505 uppercase mb-1">{log.sender === 'ai' ? '🤖 ACME Advisory Core' : 'User'}</p>
                              <p className="font-medium">{log.text}</p>
                            </div>
                          ))}
                          {aiTyping && (
                            <div className="bg-slate-900 text-slate-400 p-3 rounded-lg text-xs animate-pulse">
                              <span>AI Advisor indexing databases...</span>
                            </div>
                          )}
                        </div>

                        <form onSubmit={handleSendAiMessage} className="flex gap-2">
                          <input
                            type="text"
                            required
                            value={aiInput}
                            onChange={(e) => setAiInput(e.target.value)}
                            placeholder="Consult on: 'syllabus', 'mathematics support', 'certifications verification'..."
                            className="flex-grow bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-550 focus:outline-none focus:border-amber-400"
                          />
                          <button
                            type="submit"
                            className="bg-[#10b981] hover:bg-emerald-600 text-slate-950 font-black text-xs px-5 rounded-xl cursor-pointer"
                          >
                            Query
                          </button>
                        </form>
                      </div>

                      {/* Diagnostic Exam / Quiz element */}
                      <div className="md:col-span-4 bg-slate-900 border border-slate-850 rounded-2xl p-5 space-y-4">
                        <h4 className="font-display font-medium text-xs text-amber-400 uppercase tracking-wider font-mono">
                          ACCREDITATION REHEARSAL QUIZ
                        </h4>
                        
                        {!examStarted ? (
                          <div className="space-y-3">
                            <p className="text-slate-400 text-xs leading-relaxed">Take a rapid diagnostic test to evaluate alignment with current ACME educational standards.</p>
                            <button
                              onClick={() => {
                                setExamStarted(true);
                                setExamAnswers({});
                                setExamScore(null);
                              }}
                              className="bg-slate-950 hover:bg-slate-850 text-amber-400 text-[10px] font-bold uppercase tracking-wider px-4 py-2.5 rounded border border-slate-800 block text-center w-full"
                            >
                              START DIAGNOSTIC TEST
                            </button>
                          </div>
                        ) : (
                          <div className="space-y-4">
                            {examScore === null ? (
                              <div className="space-y-4 text-xs font-mono">
                                {examQuestions.map((q) => (
                                  <div key={q.id} className="space-y-2 border-b border-slate-850 pb-2.5">
                                    <p className="font-sans font-bold text-slate-200">{q.q}</p>
                                    <div className="space-y-1">
                                      {q.options.map((opt, i) => (
                                        <label key={i} className="flex items-center gap-2 cursor-pointer text-slate-400 text-[11px] leading-relaxed">
                                          <input
                                            type="radio"
                                            name={`q-${q.id}`}
                                            checked={examAnswers[q.id] === i + 1}
                                            onChange={() => handleQuizAnswer(q.id, i + 1)}
                                            className="w-3.5 h-3.5"
                                          />
                                          <span>{opt}</span>
                                        </label>
                                      ))}
                                    </div>
                                  </div>
                                ))}
                                <button
                                  onClick={handleGradeQuiz}
                                  className="w-full bg-[#10b981] text-slate-950 font-black py-2 rounded text-[10.5px] uppercase"
                                >
                                  Submit Answers
                                </button>
                              </div>
                            ) : (
                              <div className="text-center py-4 space-y-3.5">
                                <span className="text-4xl font-display font-black text-amber-400 block">{examScore}%</span>
                                <p className="text-xs text-slate-400">Diagnostic performance metrics reported successfully.</p>
                                <button
                                  onClick={() => setExamStarted(false)}
                                  className="text-[10px] text-emerald-450 hover:underline"
                                >
                                  Reset Quiz
                                </button>
                              </div>
                            )}
                          </div>
                        )}

                        {/* Result checker */}
                        <div className="border-t border-slate-800 pt-4 space-y-3.5">
                          <h4 className="font-display font-bold text-xs text-slate-205 uppercase tracking-wide">RESULT CHECKER</h4>
                          <p className="text-slate-450 text-[11px] leading-relaxed">Enter examination query code to fetch WAEC results from the central database vault.</p>
                          <form onSubmit={handleCheckResult} className="flex gap-1.5">
                            <input
                              type="text"
                              required
                              value={resultCode}
                              onChange={(e) => setResultCode(e.target.value)}
                              placeholder="e.g. WAEC-2026"
                              className="w-full bg-slate-950 border border-slate-800 rounded px-2.5 py-2 text-xs text-white placeholder-slate-550 focus:outline-none"
                            />
                            <button className="bg-slate-955 text-emerald-400 border border-slate-800 font-bold px-3 py-2 text-xs rounded">
                              Check
                            </button>
                          </form>

                          {checkedResult && (
                            <div className="bg-slate-950 p-3.5 rounded border border-slate-850 font-mono text-[10.5px]">
                              <p className="text-amber-400 font-bold uppercase">{checkedResult.exam}</p>
                              <div className="space-y-1 mt-2 text-slate-350">
                                {checkedResult.results.map((res: any, key: number) => (
                                  <div key={key} className="flex justify-between items-center text-[10px]">
                                    <span>{res.subject}:</span>
                                    <span className="text-[#10b981] font-bold">{res.grade}</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>

                      </div>

                    </div>
                  </motion.div>
                )}

                {/* SUB TAB: 6. SECURITY & INTEGRITY */}
                {activeSubTab === 'security' && (
                  <motion.div
                    key="tab-security"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="space-y-6"
                  >
                    <div className="border-b border-slate-850 pb-5">
                      <span className="text-[10px] font-mono tracking-widest text-[#10b981] uppercase font-bold bg-emerald-500/10 px-3 py-1 rounded">
                        Central Identity Shield
                      </span>
                      <h3 className="font-display font-black text-2xl text-white mt-3">Portal Integrity & Security Features</h3>
                      <p className="text-slate-455 text-xs mt-1">Configure multi-factor credentials mechanisms, audit automated access logs, and confirm secure database encryption profiles.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
                      
                      {/* Configuration board */}
                      <div className="md:col-span-6 bg-slate-900 border border-slate-850 p-6 rounded-2xl space-y-4">
                        <h4 className="font-display font-bold text-xs text-slate-105 uppercase tracking-wider">SECURE CONFIGURATION MATRIX</h4>
                        
                        <div className="space-y-4">
                          <div className="flex items-center justify-between border-b border-slate-850 pb-3">
                            <div>
                              <p className="text-xs text-slate-202 font-bold flex items-center gap-1.5">
                                <QrCode className="w-4 h-4 text-emerald-400 shrink-0" />
                                <span>Two-Factor Authentication (2FA)</span>
                              </p>
                              <p className="text-[10px] text-slate-505 leading-relaxed mt-0.5">Encrypt sessions by binding mobile authenticator OTPs on login sequence.</p>
                            </div>
                            <label className="relative inline-flex items-center cursor-pointer select-none">
                              <input 
                                type="checkbox" 
                                checked={security2FA} 
                                onChange={(e) => {
                                  setSecurity2FA(e.target.checked);
                                  triggerToast(e.target.checked ? "2-Factor Authenticator linked securely." : "MFA protection disabled.");
                                }}
                                className="sr-only peer" 
                              />
                              <div className="w-11 h-6 bg-slate-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-600" />
                            </label>
                          </div>

                          <div className="flex items-center justify-between border-b border-slate-850 pb-3">
                            <div>
                              <p className="text-xs text-slate-202 font-bold flex items-center gap-1.5">
                                <Key className="w-4 h-4 text-emerald-400 shrink-0" />
                                <span>Database Encryption Profile</span>
                              </p>
                              <p className="text-[10px] text-slate-550 mt-0.5">AES-256 system credentials encryption level mapping.</p>
                            </div>
                            <span className="text-[10.5px] font-mono text-emerald-400 uppercase font-black">ACTIVE (AES-256)</span>
                          </div>

                          <div className="flex items-center justify-between pt-1">
                            <div>
                              <p className="text-xs text-slate-202 font-bold flex items-center gap-1.5">
                                <UserCheck className="w-4 h-4 text-[#10b981] shrink-0" />
                                <span>Activity Audit Telemetry</span>
                              </p>
                              <p className="text-[10px] text-slate-500 mt-0.5 font-sans">Automated server logs auditing.</p>
                            </div>
                            <span className="text-[10.5px] font-mono text-emerald-450 uppercase font-black">ENABLED</span>
                          </div>
                        </div>

                        {/* Reset password console trigger */}
                        <div className="pt-4 border-t border-slate-800">
                          <button
                            onClick={() => triggerToast("Security token sent to administrator console.")}
                            className="bg-slate-955 text-slate-350 hover:text-white border border-slate-800 text-[10.5px] uppercase font-bold tracking-wider py-2 px-4 rounded w-full"
                          >
                            TRIGGER PASSWORD RECOVERY SYNC
                          </button>
                        </div>
                      </div>

                      {/* Active sessions list */}
                      <div className="md:col-span-6 space-y-4">
                        <h4 className="font-display font-medium text-slate-105 text-xs uppercase tracking-widest font-mono">
                          ACTIVE ACCOUNT SECURED TELEMETRY LOGS
                        </h4>

                        <div className="space-y-2.5">
                          {activityLogs.map((log, i) => (
                            <div key={i} className="bg-slate-900 border border-slate-850 rounded-xl p-3.5 text-xs font-mono space-y-1 text-slate-350">
                              <p className="text-[#10b981] font-bold">{log.event}</p>
                              <div className="flex justify-between items-center text-[10px] text-slate-505 pt-1.5">
                                <span>IP: {log.ip}</span>
                                <span>Logs: {log.time}</span>
                              </div>
                              <p className="text-[10px] text-slate-500 font-sans mt-0.5">{log.device}</p>
                            </div>
                          ))}
                        </div>
                      </div>

                    </div>
                  </motion.div>
                )}

                {/* SUB TAB: 7. SUPPORT HUB AND TICKETS */}
                {activeSubTab === 'support' && (
                  <motion.div
                    key="tab-support"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="space-y-6"
                  >
                    <div className="border-b border-slate-850 pb-5">
                      <span className="text-[10px] font-mono tracking-widest text-[#10b981] uppercase font-bold bg-emerald-500/10 px-3 py-1 rounded">
                        Central Emergency Liaison Bureau
                      </span>
                      <h3 className="font-display font-black text-2xl text-white mt-3">Central Support Hub</h3>
                      <p className="text-slate-455 text-xs mt-1">Submit technical support inquiries, contact administrative counselors, or query operational parameters.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
                      
                      {/* Ticket submission form */}
                      <div className="md:col-span-6 bg-slate-900 border border-slate-850 p-5 rounded-2xl space-y-4">
                        <h4 className="font-display font-bold text-slate-100 text-xs uppercase tracking-wider font-mono">
                          SUBMIT SECURED SUPPORT TICKET
                        </h4>

                        <form onSubmit={handleAddTicket} className="space-y-3">
                          <div className="space-y-1">
                            <label className="text-xs text-slate-350 font-semibold block">Inquiry / Subject Title</label>
                            <input
                              type="text"
                              required
                              placeholder="e.g. Inquiry regarding math worksheet standards"
                              value={ticketSubject}
                              onChange={(e) => setTicketSubject(e.target.value)}
                              className="w-full bg-slate-955 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white"
                            />
                          </div>

                          <div className="space-y-1">
                            <label className="text-xs text-slate-350 font-semibold block">Core message body info</label>
                            <textarea
                              rows={3}
                              placeholder="Describe your credentials query or platform request in detail here..."
                              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2 text-xs text-white focus:outline-none"
                            />
                          </div>

                          <div className="bg-slate-950 px-3 py-2 rounded text-[10px] font-mono text-slate-500">
                            🔒 Telemetry response times: <span className="text-[#10b981] font-bold">Within 24 Hours</span>.
                          </div>

                          <button
                            type="submit"
                            className="bg-emerald-600 hover:bg-emerald-700 text-slate-950 font-sans font-black text-xs uppercase tracking-wider py-2.5 px-4 rounded-xl cursor-pointer block w-full text-center"
                          >
                            SUBMIT SUPPORT TICKET
                          </button>
                        </form>
                      </div>

                      {/* Contact metadata info list */}
                      <div className="md:col-span-6 space-y-4">
                        <h4 className="font-display font-medium text-slate-105 text-xs uppercase tracking-widest font-mono">
                          LATEST ACTIVE SUPPORT QUEUE EVENTS
                        </h4>

                        {supportTickets.length > 0 ? (
                          <div className="space-y-2">
                            {supportTickets.map((t) => (
                              <div key={t.id} className="bg-slate-900 border border-slate-850 rounded-xl p-4 text-xs font-mono">
                                <div className="flex justify-between items-center text-[10.5px]">
                                  <span className="text-[#10b981] font-bold">{t.id}</span>
                                  <span className="text-[10px] font-sans font-bold bg-amber-500/10 text-amber-500 px-2 rounded">{t.status}</span>
                                </div>
                                <h5 className="font-bold text-slate-205 font-sans mt-2">{t.title}</h5>
                                <p className="text-[10px] text-slate-550 mt-1">Logged metric date: {t.date}</p>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <div className="h-24 bg-slate-900 border border-dashed border-slate-850 rounded flex items-center justify-center text-slate-500">
                            <p className="text-xs font-mono">No active support claims indexing.</p>
                          </div>
                        )}

                        {/* Direct Support anchors */}
                        <div className="bg-slate-900 border border-slate-850 p-5 rounded-2xl space-y-3.5">
                          <h4 className="font-display font-bold text-slate-100 text-xs uppercase tracking-wider font-mono">ACME IMMEDIATE ANCHORS</h4>
                          
                          <div className="space-y-2.5 text-xs">
                            <p className="flex items-center gap-2 text-slate-400">
                              <Mail className="w-4 h-4 text-emerald-400 shrink-0" />
                              <span className="font-mono">support@acmeeduworldservices.com</span>
                            </p>
                            <p className="flex items-center gap-2 text-slate-400">
                              <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                              <a href="https://wa.me/2348022358009" target="_blank" rel="noopener noreferrer" className="font-mono text-emerald-400 hover:text-emerald-300 font-bold underline">
                                WhatsApp Live Support Link
                              </a>
                            </p>
                          </div>
                        </div>

                      </div>

                    </div>
                  </motion.div>
                )}

              </AnimatePresence>

            </main>

          </div>

        </div>
      )}

      {/* Corporate Solid Micro Footer */}
      <div className="bg-slate-950 border-t border-slate-850 py-4 px-4 sm:px-6 lg:px-8 relative z-10 font-mono text-[10px] text-slate-500">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <span>Enterprise Portal Code base | Version 2.4-A</span>
          <span className="text-[#10b981]">SECURE RSA-4096 ENCRYPTED CONSOLE CONNECTED</span>
        </div>
      </div>

    </div>
  );
}
