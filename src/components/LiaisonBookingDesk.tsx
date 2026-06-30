/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Calendar, 
  Clock, 
  Users, 
  Sparkles, 
  UserCheck, 
  CheckCircle, 
  FileText, 
  Search, 
  Building2, 
  Phone, 
  Mail, 
  AlertCircle, 
  Download, 
  Trash2, 
  Check, 
  ArrowRight,
  ShieldCheck,
  ChevronRight,
  GraduationCap,
  Globe,
  Briefcase,
  Monitor,
  LineChart,
  BookOpen,
  Compass,
  CornerDownRight,
  User,
  Video
} from 'lucide-react';
import GoogleMeetController from './GoogleMeetController';
import { jsPDF } from 'jspdf';
import { BUSINESS_DIVISIONS } from '../data';

// Structuring individual Liaison representatives
interface LiaisonOfficer {
  id: string;
  name: string;
  role: string;
  email: string;
  phone: string;
  avatar: string;
  bio: string;
  credentials: string[];
}

// Map each business division code to its dedicated, curated Liaison Officer
const LIAISON_OFFICERS: Record<string, LiaisonOfficer> = {
  'academic-academy': {
    id: 'chioma-nwachukwu',
    name: 'Dr. Chioma Nwachukwu',
    role: 'Senior Academic Superintendent',
    email: 'c.nwachukwu@acmeeduworld.com',
    phone: '+234 (0) 803 249 5501',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=150',
    bio: 'Over 15 years overseeing national curricula compliance for senior secondary schools, specializing in high-stakes preparatory methodology, adaptive learning pathways, and test analytics.',
    credentials: ['PhD in Educational Management', 'Certified WASSCE Curriculum Auditor']
  },
  'professional-institute': {
    id: 'seyi-alabi',
    name: 'Mr. Seyi Alabi, ACCA, CITN',
    role: 'Professional Certifications Coordinator',
    email: 's.alabi@acmeeduworld.com',
    phone: '+234 (0) 812 411 9928',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150',
    bio: 'Accredited accounting expert managing corporate finance pathways, bookkeeping frameworks, and coaching models for ACCA, GMAT, and CITN professional candidates.',
    credentials: ['ACCA Fellow member', 'Senior Fellow at Institute of Financial Administrators Nigeria']
  },
  'school-consultancy': {
    id: 'amina-yusuf',
    name: 'Mrs. Amina Yusuf',
    role: 'Institutional Compliance Auditor',
    email: 'a.yusuf@acmeeduworld.com',
    phone: '+234 (0) 905 882 1109',
    avatar: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&q=80&w=150',
    bio: 'Expert strategic advisor helping private institutional founders establish compliant school models, register with state ministries, and recruit qualified teachers.',
    credentials: ['Master of Educational Policy & leadership', 'Regulatory Compliance Consultant']
  },
  'research-dev': {
    id: 'kenneth-obi',
    name: 'Prof. Kenneth Obi',
    role: 'Senior Quantitative Analytics Advisor',
    email: 'k.obi@acmeeduworld.com',
    phone: '+234 (0) 806 142 3340',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150',
    bio: 'Dedicated analytics pioneer guiding postgraduate methodology design, statistical distributions, M&E survey operations, and academic thesis structures.',
    credentials: ['Professor of Financial Econometrics', 'Senior Fellow Nigerian Statistical Association']
  },
  'digital-skills': {
    id: 'victor-bassey',
    name: 'Mr. Victor Bassey',
    role: 'Creative Technologies Director',
    email: 'v.bassey@acmeeduworld.com',
    phone: '+234 (0) 817 990 4241',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150',
    bio: 'Seasoned software architect and UI/UX expert, designing modern computer appreciation courses, coding bootcamps, and digital content workshops.',
    credentials: ['Former Lead Developer at Intertech Labs', 'Certified Scrum Master']
  },
  'publishing-house': {
    id: 'funmi-harrison',
    name: 'Mrs. Funmi Harrison',
    role: 'Educational & Scholarly Editor-in-Chief',
    email: 'f.harrison@acmeeduworld.com',
    phone: '+234 (0) 802 114 9052',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150',
    bio: 'Specialist book designer collaborating with secondary researchers to package, print, and distribute national textbook editions, worksheets, and online study archives.',
    credentials: ['MA in Publishing Studies (UCL)', 'President of West African Authors Guild']
  },
  'leadership-entrepreneurship': {
    id: 'gabriel-adeleye',
    name: 'Dr. Gabriel Adeleye',
    role: 'Venture & Incubator Coordinator',
    email: 'g.adeleye@acmeeduworld.com',
    phone: '+234 (0) 813 550 7215',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150',
    bio: 'Incubates high-impact enterprises and youth leadership bootcamps, training emerging startup founders in pitch structures, value frameworks, and public presentation.',
    credentials: ['Doctor of Business Administration', 'Fellow Member of Lagos Venture Hub']
  },
  'international-education': {
    id: 'sharon-mcdaniel',
    name: 'Ms. Sharon McDaniel',
    role: 'Study Abroad Program Director',
    email: 's.mcdaniel@acmeeduworld.com',
    phone: '+234 (0) 902 701 4452',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=150',
    bio: 'Oversees seamless study abroad applications, visa strategy checklists, and IELTS preparatory testing benchmarks for top international institutions.',
    credentials: ['Certified IELTS Master Coach', 'International Student Guild Registrar']
  }
};

// Structural typing for persistence
interface Appointment {
  id: string;
  divisionId: string;
  divisionName: string;
  officerName: string;
  officerEmail: string;
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  bookingFocus: string;
  meetingDate: string;
  timeSlot: string;
  priority: 'normal' | 'urgent' | 'strategic';
  isConfirmed: boolean;
  timestamp: string;
}

export default function LiaisonBookingDesk() {
  // Navigation hook
  const [selectedDivId, setSelectedDivId] = useState<string>(BUSINESS_DIVISIONS[0].id);
  
  // Storage hooks
  const [appointments, setAppointments] = useState<Appointment[]>(() => {
    try {
      const saved = localStorage.getItem('acme_liaison_appointments');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Client values hooks
  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [bookingFocus, setBookingFocus] = useState('General Consultation on Division Services');
  const [meetingDate, setMeetingDate] = useState(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  });
  const [timeSlot, setTimeSlot] = useState('11:30 AM - 01:30 PM (Midday Session)');
  const [priority, setPriority] = useState<'normal' | 'urgent' | 'strategic'>('normal');

  // Interactive statuses
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [recentBooking, setRecentBooking] = useState<Appointment | null>(null);
  const [bookingSuccessBanner, setBookingSuccessBanner] = useState(false);

  // Sync to database
  useEffect(() => {
    localStorage.setItem('acme_liaison_appointments', JSON.stringify(appointments));
  }, [appointments]);

  const activeDivision = useMemo(() => {
    return BUSINESS_DIVISIONS.find(d => d.id === selectedDivId) || BUSINESS_DIVISIONS[0];
  }, [selectedDivId]);

  const activeOfficer = useMemo(() => {
    return LIAISON_OFFICERS[selectedDivId] || LIAISON_OFFICERS['academic-academy'];
  }, [selectedDivId]);

  // Division select icon mapping helper
  const getDivIcon = (id: string, className: string = "w-4 h-4") => {
    switch (id) {
      case 'academic-academy': return <GraduationCap className={className} />;
      case 'professional-institute': return <Briefcase className={className} />;
      case 'school-consultancy': return <Building2 className={className} />;
      case 'research-dev': return <LineChart className={className} />;
      case 'digital-skills': return <Monitor className={className} />;
      case 'publishing-house': return <BookOpen className={className} />;
      case 'leadership-entrepreneurship': return <Compass className={className} />;
      case 'international-education': return <Globe className={className} />;
      default: return <User className={className} />;
    }
  };

  // Trigger appointment submission
  const handleCreateAppointment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName.trim() || !clientEmail.trim() || !clientPhone.trim()) {
      alert('Please fill out all contact fields before scheduling.');
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      const newBooking: Appointment = {
        id: `APPT-${Math.floor(100000 + Math.random() * 900000)}`,
        divisionId: activeDivision.id,
        divisionName: activeDivision.name,
        officerName: activeOfficer.name,
        officerEmail: activeOfficer.email,
        clientName: clientName.trim(),
        clientEmail: clientEmail.trim(),
        clientPhone: clientPhone.trim(),
        bookingFocus: bookingFocus.trim(),
        meetingDate,
        timeSlot,
        priority,
        isConfirmed: true,
        timestamp: new Date().toLocaleString()
      };

      setAppointments(prev => [newBooking, ...prev]);
      setRecentBooking(newBooking);
      setBookingSuccessBanner(true);
      setIsSubmitting(false);

      // Reset client details (keep e-mail/phone for easy sequential bookings if needed)
      setClientName('');
      setBookingFocus('General Consultation on Division Services');
      
      // Auto close success notification after 5 seconds
      setTimeout(() => {
        setBookingSuccessBanner(false);
      }, 6000);
    }, 800);
  };

  const handleCancelAppointment = (id: string) => {
    if (confirm('Are you certain you wish to cancel this scheduled Liaison meeting?')) {
      setAppointments(prev => prev.filter(appt => appt.id !== id));
      if (recentBooking?.id === id) {
        setRecentBooking(null);
      }
    }
  };

  // Compile high-fidelity cryptographic PDF receipt using jsPDF
  const handleDownloadReceipt = (appt: Appointment) => {
    const doc = new jsPDF();
    const margin = 20;

    // Outer Dark Slate Title Header block
    doc.setFillColor(15, 23, 42); 
    doc.rect(0, 0, 210, 38, 'F');

    // Corporate info
    doc.setTextColor(251, 191, 36); // Amber
    doc.setFont('Helvetica', 'bold');
    doc.setFontSize(9);
    doc.text('ACME EDUWORLD SERVICES LTD  (RC: 1948293)', margin, 13);

    doc.setTextColor(255, 255, 255);
    doc.setFontSize(14);
    doc.text('OFFICIAL LIAISON COUNSEL BOOKING CARD', margin, 24);

    let yPos = 52;
    doc.setTextColor(15, 23, 42);
    doc.setFontSize(13);
    doc.setFont('Helvetica', 'bold');
    doc.text(`REFERENCE ID: ${appt.id}`, margin, yPos);
    
    yPos += 8;
    doc.setFillColor(248, 250, 252);
    doc.rect(margin, yPos, 170, 30, 'F');
    
    doc.setTextColor(71, 85, 105);
    doc.setFontSize(9);
    doc.text(`Scheduled Department : ${appt.divisionName}`, margin + 5, yPos + 8);
    doc.text(`Assigned Representative: ${appt.officerName}`, margin + 5, yPos + 15);
    doc.text(`Official Liaison Email : ${appt.officerEmail}`, margin + 5, yPos + 22);

    yPos += 38;
    doc.setTextColor(15, 23, 42);
    doc.setFontSize(10.5);
    doc.setFont('Helvetica', 'bold');
    doc.text('CLIENT REGISTRATION DIRECTORY:', margin, yPos);

    yPos += 6;
    doc.setTextColor(51, 65, 85);
    doc.setFont('Helvetica', 'normal');
    doc.setFontSize(9.5);
    doc.text(`Client Name : ${appt.clientName}`, margin, yPos);
    yPos += 5.5;
    doc.text(`Contact info: ${appt.clientEmail}  |  ${appt.clientPhone}`, margin, yPos);
    yPos += 5.5;
    doc.text(`Session Urgency Priority: ${appt.priority.toUpperCase()}`, margin, yPos);

    yPos += 12;
    doc.setTextColor(15, 23, 42);
    doc.setFont('Helvetica', 'bold');
    doc.setFontSize(10.5);
    doc.text('APPOINTMENT DATE & TRANSIT TIME SLOTS:', margin, yPos);

    yPos += 6;
    doc.setTextColor(79, 70, 229); // Indigo
    doc.setFontSize(12);
    doc.text(`${appt.meetingDate.toUpperCase()}`, margin, yPos);
    yPos += 6;
    doc.setFontSize(10);
    doc.text(`${appt.timeSlot}`, margin, yPos);

    yPos += 12;
    doc.setTextColor(15, 23, 42);
    doc.setFont('Helvetica', 'bold');
    doc.setFontSize(10.5);
    doc.text('CONSULTATION MEMO STRATEGY FOCUS:', margin, yPos);

    yPos += 6;
    doc.setTextColor(51, 65, 85);
    doc.setFont('Helvetica', 'normal');
    doc.setFontSize(9.5);
    const memoLines = doc.splitTextToSize(appt.bookingFocus, 170);
    doc.text(memoLines, margin, yPos);

    yPos += (memoLines.length * 5) + 14;
    doc.setFillColor(236, 253, 245);
    doc.rect(margin, yPos, 170, 16, 'F');
    doc.setTextColor(6, 95, 70); // Dark Green
    doc.setFont('Helvetica', 'bold');
    doc.setFontSize(8);
    doc.text('REGULATORY COMPLIANCE SYSTEM VERIFIED:', margin + 6, yPos + 6);
    doc.setFont('Helvetica', 'normal');
    doc.text('An automated Google Zoom calendar link has been dispatched to your validated client address inbox.', margin + 6, yPos + 11);

    // Bottom banner signature
    doc.setFillColor(15, 23, 42);
    doc.rect(margin, 268, 170, 0.5, 'F');
    doc.setFontSize(7.5);
    doc.setTextColor(148, 163, 184);
    doc.text(`SYSTEM SECURED METRIC TIMESTAMP: ${appt.timestamp}  |  ACME DIVISION AUDIT TEAM`, margin, 275);

    doc.save(`ACME_Liaison_Appointment_${appt.id}.pdf`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      
      {/* SECTION 1: ELEGANT TITLE BLOCK */}
      <div className="bg-slate-900 rounded-3xl p-8 sm:p-12 relative overflow-hidden border border-slate-800 shadow-xl text-center sm:text-left">
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl -z-10" />
        <div className="absolute -bottom-10 -left-10 w-72 h-72 bg-emerald-500/5 rounded-full blur-2xl -z-10" />
        <div className="absolute top-6 right-8 opacity-10 pointer-events-none select-none">
          <Building2 className="w-56 h-56 text-white animate-pulse" />
        </div>

        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-500/15 text-emerald-300 text-xs font-bold uppercase tracking-wider rounded-lg border border-emerald-500/20 font-mono">
            <UserCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span>Interactive Corporate Liaison Center</span>
          </div>
          <h1 className="font-display font-black text-3xl sm:text-5xl text-white tracking-tight leading-[1.1]">
            Division Liaison<br className="hidden sm:inline"/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 via-emerald-400 to-amber-300">
              Booking Desk
            </span>
          </h1>
          <p className="text-slate-350 text-sm sm:text-base font-medium leading-relaxed">
            Schedule prioritized administrative meetings or academic diagnostic audits directly with veteran divisional leaders. Build structural briefs, pick verified slots, and download cryptographic receipt confirmation cards instantly.
          </p>
        </div>
      </div>

      {/* SECTION 2: LIVE BOOKING FEEDBACK BANNER (DISMISSIBLE TOAST) */}
      <AnimatePresence>
        {bookingSuccessBanner && recentBooking && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="bg-emerald-50 border border-emerald-250 p-6 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-sm">
              <div className="flex gap-3 items-start">
                <div className="p-2.5 bg-emerald-100 text-emerald-800 rounded-xl shrink-0">
                  <CheckCircle className="w-5 h-5 text-emerald-600" />
                </div>
                <div className="space-y-1 text-slate-800">
                  <span className="text-[10px] font-mono font-black text-emerald-800 uppercase block tracking-widest">Appointment Confirmed</span>
                  <h4 className="text-sm font-extrabold font-display uppercase tracking-tight">
                    Locked Slot with {recentBooking.officerName} ({recentBooking.id})
                  </h4>
                  <p className="text-xs text-slate-500 font-medium leading-relaxed">
                    A confirmed Google Calendar invite has been scheduled for <strong className="text-emerald-900 font-bold">{recentBooking.meetingDate}</strong> on <span className="font-mono">{recentBooking.timeSlot}</span>. Outlines dispatched.
                  </p>
                </div>
               </div>

              <div className="flex gap-2 w-full sm:w-auto shrink-0 pt-2 sm:pt-0">
                <button
                  onClick={() => handleDownloadReceipt(recentBooking)}
                  className="flex-1 sm:flex-initial px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-mono font-bold text-xs uppercase tracking-wider rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1.5 shadow-sm"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download receipt (PDF)</span>
                </button>
                <button
                  onClick={() => setBookingSuccessBanner(false)}
                  className="px-3.5 py-2.5 border border-slate-200 hover:bg-slate-100 text-slate-600 font-mono text-xs uppercase rounded-xl transition-colors cursor-pointer"
                >
                  Dismiss
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* SECTION 3: BOOKING BUILDER LAYOUT */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COLUMN: 8 DIVISION SIDEBAR MATRIX (4 COLS) */}
        <div className="lg:col-span-4 space-y-4">
          
          <div className="bg-white border border-slate-200 rounded-2xl p-3.5 shadow-sm space-y-3">
            <div className="px-3 py-1.5">
              <span className="text-[9.5px] font-mono uppercase text-slate-450 block font-black">Strategic Hubs</span>
              <h3 className="text-sm font-black text-slate-900 uppercase">Select Target Division</h3>
            </div>

            <div className="space-y-1.5" role="tablist" aria-label="Target business divisions selection">
              {BUSINESS_DIVISIONS.map((div) => {
                const isSelected = div.id === selectedDivId;
                return (
                  <button
                    key={div.id}
                    role="tab"
                    aria-selected={isSelected}
                    aria-label={`Select Liaison Officer for: ${div.name}`}
                    onClick={() => {
                      setSelectedDivId(div.id);
                      setBookingSuccessBanner(false);
                    }}
                    className={`w-full text-left p-3 rounded-xl border flex items-center justify-between transition-all cursor-pointer select-none ${
                      isSelected
                        ? 'bg-gradient-to-r from-slate-900 to-emerald-950 text-white border-transparent shadow-md font-bold'
                        : 'bg-white hover:bg-slate-50 border-slate-150 text-slate-700'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className={`p-2 rounded-lg transition-colors shrink-0 ${
                        isSelected ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-500'
                      }`}>
                        {getDivIcon(div.id, "w-4 h-4")}
                      </div>
                      <div className="min-w-0">
                        <span className="text-[12px] font-bold block truncate tracking-wide uppercase leading-none">{div.name.replace('ACME ', '')}</span>
                        <span className={`text-[10px] font-mono tracking-widest ${isSelected ? 'text-amber-400' : 'text-slate-400'}`}>
                          LIAISON READY
                        </span>
                      </div>
                    </div>
                    <ChevronRight className={`w-4 h-4 shrink-0 transition-transform ${
                      isSelected ? 'text-white translate-x-0.5' : 'text-slate-400'
                    }`} />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Secure compliance notice */}
          <div className="bg-emerald-950 text-emerald-250 rounded-2xl p-5 border border-emerald-900 relative overflow-hidden shadow-sm space-y-2 text-[12.5px] leading-relaxed">
            <ShieldCheck className="w-12 h-12 text-emerald-400 absolute right-3 bottom-3 opacity-10 rotate-12" />
            <h4 className="font-mono text-xs font-black text-amber-400 uppercase tracking-widest leading-none">Vetted Compliance Log</h4>
            <p className="font-medium text-slate-350">
              Session bookings secure high-priority channels with administrative liaisons. Urgent or strategic cases are cross-audited for rapid response metrics.
            </p>
          </div>

        </div>

        {/* RIGHT COLUMN: DIVISION OFFICER DETAIL & SLOT BUILDER SCHEDULE FORM (8 COLS) */}
        <div className="lg:col-span-8 space-y-6">
          
          <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm space-y-6">
            
            {/* LIAISON CHOSEN PERSONNEL SPEC DETAILS */}
            <div className="bg-slate-50/60 border border-slate-200 rounded-2xl p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-5 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-48 h-48 bg-emerald-50 rounded-full blur-2xl -z-10" />

              <div className="flex gap-4.5 items-start">
                <img 
                  src={activeOfficer.avatar} 
                  alt={activeOfficer.name} 
                  className="w-16 h-16 rounded-2xl object-cover shrink-0 border border-slate-300 shadow-md ring-2 ring-white" 
                />
                <div className="space-y-1">
                  <span className="text-[9.5px] font-mono uppercase bg-emerald-50 border border-emerald-150 px-2 py-0.5 text-emerald-700 font-extrabold rounded tracking-wider">
                    Assigned Divisional Officer
                  </span>
                  <h3 className="font-display font-black text-[#111827] text-base uppercase leading-tight pt-1">
                    {activeOfficer.name}
                  </h3>
                  <p className="text-xs text-slate-500 font-bold leading-none">{activeOfficer.role}</p>

                  <div className="flex flex-wrap gap-2.5 pt-2 text-[11px] font-mono text-slate-500 font-bold">
                    <span className="flex items-center gap-1.5 leading-none">
                      <Mail className="w-3.5 h-3.5 text-slate-400" />
                      <span>{activeOfficer.email}</span>
                    </span>
                    <span className="text-slate-300">&bull;</span>
                    <span className="flex items-center gap-1.5 leading-none">
                      <Phone className="w-3.5 h-3.5 text-emerald-600" />
                      <span>{activeOfficer.phone}</span>
                    </span>
                  </div>
                </div>
              </div>

              <div className="w-full md:w-44 border-t md:border-t-0 md:border-l border-slate-200 pt-3.5 md:pt-0 md:pl-4 space-y-1.5 shrink-0 text-left">
                <span className="text-[9.5px] font-mono text-slate-500 uppercase tracking-widest block font-black leading-none">Credentials Vetted</span>
                <div className="space-y-1">
                  {activeOfficer.credentials.map((cred, cIdx) => (
                    <div key={cIdx} className="text-[10px] text-slate-650 font-bold flex gap-1 items-start leading-tight">
                      <Check className="w-3 h-3 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{cred}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* BIO BRIEFING */}
            <div className="text-xs text-slate-650 font-medium leading-relaxed bg-white border border-slate-200 p-4 rounded-xl space-y-1.5">
              <span className="text-[10px] font-mono tracking-wider font-extrabold uppercase text-slate-450 block leading-none">Liaison Bio Portfolio:</span>
              <p className="italic">"{activeOfficer.bio}"</p>
            </div>

            {/* DYNAMIC COMPREHENSIVE BOOKING FORM */}
            <form onSubmit={handleCreateAppointment} className="space-y-6">
              
              <div className="border-t border-slate-100 pt-5">
                <h4 className="font-display font-black text-[#111827] text-sm uppercase tracking-wide flex items-center gap-2 mb-4">
                  <Calendar className="w-4 h-4 text-emerald-600" />
                  <span>Schedule Consultation Parameters</span>
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  
                  {/* Meeting target date picker */}
                  <div className="space-y-1.5">
                    <label className="block text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest leading-none">Desired Meeting Date</label>
                    <div className="relative">
                      <input
                        type="date"
                        value={meetingDate}
                        onChange={(e) => setMeetingDate(e.target.value)}
                        className="w-full bg-white border border-slate-200 rounded-xl py-2 px-3.5 text-xs text-slate-800 focus:outline-none focus:border-emerald-500 font-bold font-mono"
                        required
                      />
                    </div>
                  </div>

                  {/* Hour slots picker */}
                  <div className="space-y-1.5">
                    <label className="block text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest leading-none">Transit Time Slot</label>
                    <select
                      value={timeSlot}
                      onChange={(e) => setTimeSlot(e.target.value)}
                      className="w-full bg-white border border-slate-200 rounded-xl py-2 px-3 text-xs text-slate-800 focus:outline-none focus:border-emerald-500 font-bold"
                    >
                      <option value="09:00 AM - 11:00 AM (Morning Session)">09:00 AM - 11:00 AM (Morning Session)</option>
                      <option value="11:30 AM - 01:30 PM (Midday Session)">11:30 AM - 01:30 PM (Midday Session)</option>
                      <option value="02:00 PM - 04:00 PM (Afternoon Session)">02:00 PM - 04:00 PM (Afternoon Session)</option>
                      <option value="04:30 PM - 06:00 PM (Executive Late Board)">04:30 PM - 06:00 PM (Executive Late Board)</option>
                    </select>
                  </div>

                </div>
              </div>

              {/* Priority and Strategy memo */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                
                {/* Priority Selector */}
                <div className="space-y-1.5">
                  <label className="block text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest leading-none font-sans">Priority Horizon</label>
                  <div className="flex gap-2">
                    {['normal', 'urgent', 'strategic'].map((p) => (
                      <button
                        key={p}
                        type="button"
                        onClick={() => setPriority(p as any)}
                        className={`flex-1 py-2 text-[10px] font-mono uppercase font-black tracking-wiest border rounded-xl cursor-pointer transition-all ${
                          priority === p
                            ? p === 'urgent'
                              ? 'bg-rose-50 border-rose-350 text-rose-800 ring-1 ring-rose-200'
                              : p === 'strategic'
                              ? 'bg-amber-50 border-amber-300 text-amber-800 ring-1 ring-amber-200'
                              : 'bg-emerald-50 border-emerald-300 text-emerald-850 ring-1 ring-emerald-200'
                            : 'bg-white border-slate-200 text-slate-550 hover:bg-slate-50'
                        }`}
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Consultation detailed subject focus */}
                <div className="sm:col-span-2 space-y-1.5">
                  <label className="block text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest leading-none text-sans">Specific Consultation Focus Outline</label>
                  <input
                    type="text"
                    value={bookingFocus}
                    onChange={(e) => setBookingFocus(e.target.value)}
                    placeholder="e.g. Request support auditing educational compliance guidelines / pastpapers..."
                    className="w-full bg-white border border-slate-200 rounded-xl py-2 px-3 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-emerald-500 font-semibold"
                    required
                  />
                </div>

              </div>

              {/* CLIENT IDENTITY SPEC MODULE */}
              <div className="bg-slate-50 p-4 sm:p-5 rounded-2xl border border-slate-150 space-y-4">
                
                <div className="space-y-0.5">
                  <span className="text-[10px] font-mono text-emerald-700 font-extrabold uppercase tracking-wider block">Identity Block</span>
                  <h5 className="text-[12px] font-sans font-black uppercase text-slate-[#111827]">CLIENT CONTACT DETAILS</h5>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                  
                  {/* Name */}
                  <div className="space-y-1.5">
                    <label className="block text-[9.5px] font-mono font-bold text-slate-650 uppercase leading-none">Full Name</label>
                    <input
                      type="text"
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      placeholder="e.g. David Alao"
                      className="w-full bg-white border border-slate-250 border-slate-200 rounded-lg py-1.5 px-3 uppercase text-xs focus:outline-none focus:border-emerald-500 font-bold"
                      required
                    />
                  </div>

                  {/* Mail */}
                  <div className="space-y-1.5">
                    <label className="block text-[9.5px] font-mono font-bold text-slate-650 uppercase leading-none">Email Address</label>
                    <input
                      type="email"
                      value={clientEmail}
                      onChange={(e) => setClientEmail(e.target.value)}
                      placeholder="e.g. david.alao@gmail.com"
                      className="w-full bg-white border border-slate-250 border-slate-200 rounded-lg py-1.5 px-3 text-xs focus:outline-none focus:border-emerald-500 font-bold"
                      required
                    />
                  </div>

                  {/* Phone */}
                  <div className="space-y-1.5">
                    <label className="block text-[9.5px] font-mono font-bold text-slate-650 uppercase leading-none">Mobile Phone Number</label>
                    <input
                      type="tel"
                      value={clientPhone}
                      onChange={(e) => setClientPhone(e.target.value)}
                      placeholder="e.g. +234 8023 99401"
                      className="w-full bg-white border border-slate-250 border-slate-200 rounded-lg py-1.5 px-3 text-xs focus:outline-none focus:border-emerald-500 font-bold"
                      required
                    />
                  </div>

                </div>

              </div>

              {/* SUBMIT BOOKING BUTTON */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4.5 bg-slate-900 hover:bg-slate-950 text-white font-mono font-black text-xs tracking-wider uppercase rounded-xl transition-all shadow-md cursor-pointer flex items-center justify-center gap-2 select-none"
              >
                {isSubmitting ? (
                  <>
                    <span className="w-3.5 h-3.5 rounded-full border border-white/20 border-t-white animate-spin shrink-0" />
                    <span>SYNCHRONIZING SECURE CALENDAR...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 text-amber-300 animate-[bounce_2s_infinite]" />
                    <span>SECURE BOOKING SLOT IN LEDGER</span>
                  </>
                )}
              </button>

            </form>

          </div>

        </div>

      </div>

      {/* SECTION 4: APPOINTMENTS LEDGER ARCHIVE ON BOOKING DESK */}
      <div className="bg-slate-50 border border-slate-200 rounded-3xl p-6 sm:p-10 space-y-6">
        <div>
          <span className="text-[10px] font-mono tracking-widest uppercase font-bold text-slate-500 block">Digital Loggers</span>
          <h3 className="font-display font-black text-slate-950 text-xl tracking-tight uppercase">Your Division Appointment Ledger</h3>
          <p className="text-xs text-slate-550 leading-relaxed font-semibold">Verify preceding bookings, reschedule dates, cancel allocations, or reprint official compliance booklets.</p>
        </div>

        {appointments.length === 0 ? (
          <div className="bg-white border border-dashed border-slate-200 rounded-2xl py-12 text-center space-y-4">
            <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center mx-auto text-slate-400">
              <Calendar className="w-5 h-5 text-slate-400" />
            </div>
            <div className="space-y-1">
              <h4 className="text-xs font-black text-slate-900 uppercase">NO RESERVED MEETINGS FOUND</h4>
              <p className="text-[11px] text-slate-450 max-w-xs mx-auto leading-relaxed">
                You currently have no active consultation ledger bookings. Pick any division on the sidebar above to coordinate coordinates!
              </p>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {appointments.map((appt) => {
              return (
                <div 
                  key={appt.id} 
                  className="bg-white border border-slate-150 rounded-2xl p-5 hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    
                    {/* Header */}
                    <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-3">
                      <div className="space-y-0.5">
                        <span className="text-[9.5px] font-mono font-black text-emerald-700 bg-emerald-50 border border-emerald-100 rounded px-1.5 py-0.5 block w-fit">
                          {appt.id}
                        </span>
                        <span className="text-[9.5px] font-mono text-slate-450 block truncate max-w-[130px]">{appt.timestamp}</span>
                      </div>

                      <div className="flex items-center gap-1">
                        <span className={`text-[8.5px] font-mono font-black uppercase rounded-full px-2 py-0.5 border ${
                          appt.priority === 'urgent'
                            ? 'bg-rose-50 border-rose-200 text-rose-700'
                            : appt.priority === 'strategic'
                            ? 'bg-amber-50 border-amber-200 text-amber-700'
                            : 'bg-emerald-50 border-emerald-250 text-emerald-800'
                        }`}>
                          {appt.priority}
                        </span>
                      </div>
                    </div>

                    {/* Officer info */}
                    <div className="space-y-2">
                      <div className="space-y-0.5">
                        <span className="text-[8px] font-mono text-slate-400 uppercase font-black leading-none block">Divisional Liaison</span>
                        <h4 className="text-xs font-black text-slate-900 uppercase leading-none">{appt.officerName}</h4>
                        <span className="text-[10px] text-slate-500 font-bold block leading-relaxed line-clamp-1">{appt.divisionName}</span>
                      </div>

                      {/* client detail list */}
                      <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-150 space-y-1">
                        <div className="flex justify-between text-[10px] font-semibold text-slate-550 leading-tight">
                          <span>Client:</span>
                          <strong className="text-slate-800 uppercase font-bold">{appt.clientName}</strong>
                        </div>
                        <div className="flex justify-between text-[9.5px] font-medium text-slate-500 leading-tight">
                          <span>Date:</span>
                          <span className="font-mono text-emerald-800 font-bold">{appt.meetingDate}</span>
                        </div>
                        <div className="flex justify-between text-[9px] font-medium text-slate-450 leading-tight">
                          <span>Slot:</span>
                          <span className="truncate max-w-[140px] font-semibold">{appt.timeSlot.split(' ')[0]} {appt.timeSlot.split(' ')[1]}</span>
                        </div>
                      </div>

                      {/* session focus */}
                      <p className="text-[11px] text-slate-500 italic line-clamp-2 leading-relaxed">
                        "{appt.bookingFocus}"
                      </p>
                    </div>

                  </div>

                  {/* Actions */}
                  <div className="flex gap-2 border-t border-slate-100 pt-3.5 mt-4">
                    <GoogleMeetController appointmentId={appt.id} />
                    <button
                      onClick={() => handleDownloadReceipt(appt)}
                      className="flex-1 py-1.5 bg-slate-900 hover:bg-emerald-600 transition-colors text-white font-mono text-[9px] font-black tracking-widest uppercase rounded-lg cursor-pointer flex items-center justify-center gap-1 shadow-xs"
                    >
                      <Download className="w-3 h-3 text-emerald-400 shrink-0" />
                      <span>REPRINT PDF</span>
                    </button>
                    <button
                      onClick={() => handleCancelAppointment(appt.id)}
                      className="p-1.5 border border-slate-200 text-slate-400 hover:text-rose-650 hover:border-rose-250 rounded-lg transition-colors cursor-pointer"
                      title="Cancel appointment allocation"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

    </div>
  );
}
