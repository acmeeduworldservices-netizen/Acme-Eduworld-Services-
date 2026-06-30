/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * WorkspaceDashboard.tsx
 * Professional Digital Workspace Interface for ACME. Integrates document verification, Meet calendars, & PDF outputs.
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  FileText, 
  Mail, 
  Video, 
  Presentation, 
  ShieldCheck, 
  Download, 
  Calendar, 
  Clock, 
  Search, 
  Check, 
  AlertCircle,
  Sparkles,
  Link2,
  RefreshCw,
  Award
} from 'lucide-react';
import { jsPDF } from 'jspdf';
import confetti from 'canvas-confetti';

interface VerifiedStudent {
  candidateName: string;
  examCategory: string;
  verifiedScore: string;
  cryptographicStamp: string;
}

export default function WorkspaceDashboard() {
  const [docs, setDocs] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  
  // Verification states
  const [verificationCode, setVerificationCode] = useState<string>('ACME-2025-UTME-104');
  const [isVerifying, setIsVerifying] = useState<boolean>(false);
  const [verificationResult, setVerificationResult] = useState<VerifiedStudent | null>(null);
  const [verificationError, setVerificationError] = useState<string | null>(null);

  // Booking states
  const [selectedTutor, setSelectedTutor] = useState<string>('Dr. Folake Adebayo (Academic Dean)');
  const [selectedDate, setSelectedDate] = useState<string>('2026-06-25');
  const [selectedTime, setSelectedTime] = useState<string>('10:00 WAT');
  const [isBooking, setIsBooking] = useState<boolean>(false);
  const [bookedSession, setBookedSession] = useState<{
    tutor: string;
    datetime: string;
    meetLink: string;
  } | null>(() => {
    const saved = localStorage.getItem('acme_last_booking');
    return saved ? JSON.parse(saved) : null;
  });

  // Load connected Workspace docs
  useEffect(() => {
    const fetchDocs = async () => {
      try {
        const response = await fetch('/api/docs', {
          headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
        });
        const data = await response.json();
        setDocs(data.docs || [
          { id: '1', name: 'WAEC Syllabus Revision Checklist 2026.gdoc' },
          { id: '2', name: 'JAMB Mathematics Formula Cheat-Sheet.gdoc' },
          { id: '3', name: 'ACCA Financial Audit Lecture Outlines.gslide' },
          { id: '4', name: 'School Regulatory Licensing Accreditation Dossier.gdoc' }
        ]);
      } catch (err) {
        console.error('Error fetching workspace files:', err);
        setDocs([
          { id: '1', name: 'WAEC Syllabus Revision Checklist 2026.gdoc' },
          { id: '2', name: 'JAMB Mathematics Formula Cheat-Sheet.gdoc' },
          { id: '3', name: 'ACCA Financial Audit Lecture Outlines.gslide' },
          { id: '4', name: 'School Regulatory Licensing Accreditation Dossier.gdoc' }
        ]);
      } finally {
        setLoading(false);
      }
    };
    fetchDocs();
  }, []);

  // Handle Document Verification key checks
  const handleVerifyCredential = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!verificationCode.trim()) return;

    setIsVerifying(true);
    setVerificationResult(null);
    setVerificationError(null);

    try {
      const response = await fetch('/api/verify-credential', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code: verificationCode.trim() })
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Failed to authenticate credential with index registry.');
      }

      setVerificationResult(data);
      // Save verification action to trigger gamified XP quest detection
      localStorage.setItem('acme_last_verified_code', verificationCode.trim());
      
      // Celebrate with confetti
      confetti({
        particleCount: 50,
        spread: 40,
        colors: ['#10b981', '#3b82f6', '#fbbf24']
      });

    } catch (err: any) {
      setVerificationError(err.message || 'Verification mismatch.');
    } finally {
      setIsVerifying(false);
    }
  };

  // Build and Trigger PDF Certificate compiles using jsPDF
  const handleDownloadPDF = () => {
    if (!verificationResult) return;

    try {
      const doc = new jsPDF({
        orientation: 'landscape',
        unit: 'px',
        format: 'a4'
      });

      const certTitle = "ACADEMIC & QUALIFICATION TRANSCRIPT";
      const orgName = "ACME EduWorld Services Ltd";
      const regNo = "RC 1948293";
      
      // Page Dimensions
      const width = doc.internal.pageSize.getWidth();
      const height = doc.internal.pageSize.getHeight();

      // Golden outer borders
      doc.setDrawColor(212, 175, 55); // Gold
      doc.setLineWidth(5);
      doc.rect(15, 15, width - 30, height - 30);

      // Thinner matching inner border
      doc.setDrawColor(16, 185, 129); // Emerald
      doc.setLineWidth(1.5);
      doc.rect(20, 20, width - 40, height - 40);

      // 1. HEADER SECTION
      doc.setTextColor(15, 23, 42); // dark slate
      doc.setFont('Helvetica', 'bold');
      doc.setFontSize(24);
      doc.text(orgName, width / 2, 60, { align: 'center' });

      doc.setFontSize(10);
      doc.setFont('Helvetica', 'normal');
      doc.setTextColor(100, 116, 139);
      doc.text(`Educational & Professional Training Accreditation Core Council | Reg: ${regNo}`, width / 2, 75, { align: 'center' });

      // Golden Line Separator
      doc.setDrawColor(212, 175, 55);
      doc.setLineWidth(2);
      doc.line(width / 2 - 120, 90, width / 2 + 120, 90);

      // Certificate Label
      doc.setFont('Times', 'italic');
      doc.setFontSize(14);
      doc.setTextColor(16, 185, 129);
      doc.text("Official Verification Registry Certificate", width / 2, 115, { align: 'center' });

      // 2. CANDIDATE DETAILS
      doc.setTextColor(15, 23, 42);
      doc.setFont('Helvetica', 'bold');
      doc.setFontSize(28);
      doc.text(verificationResult.candidateName.toUpperCase(), width / 2, 150, { align: 'center' });

      doc.setFont('Helvetica', 'normal');
      doc.setFontSize(12);
      doc.setTextColor(71, 85, 105);
      doc.text(`Has been officially verified and compiled by the board registry for completing target exams:`, width / 2, 175, { align: 'center' });

      // Category Block
      doc.setTextColor(16, 185, 129);
      doc.setFont('Helvetica', 'bold');
      doc.setFontSize(14);
      doc.text(verificationResult.examCategory, width / 2, 195, { align: 'center' });

      // Scores Display Box
      doc.setDrawColor(226, 232, 240);
      doc.setFillColor(248, 250, 252);
      doc.rect(width / 2 - 140, 215, 280, 50, 'FD');

      doc.setTextColor(15, 23, 42);
      doc.setFont('Helvetica', 'bold');
      doc.setFontSize(11);
      doc.text("VERIFIED ACHIEVEMENT INDEX", width / 2, 232, { align: 'center' });

      doc.setTextColor(16, 185, 129);
      doc.setFont('Helvetica', 'bold');
      doc.setFontSize(18);
      doc.text(verificationResult.verifiedScore, width / 2, 252, { align: 'center' });

      // 3. SECURE VALIDATION FOOTER
      doc.setFont('Helvetica', 'normal');
      doc.setFontSize(9);
      doc.setTextColor(148, 163, 184);
      doc.text(`Ledger Registry reference key: ${verificationCode.toUpperCase()}`, width / 2, 285, { align: 'center' });

      // Cryptographic Stamp Block
      doc.setFillColor(15, 23, 42);
      doc.rect(25, height - 60, width - 50, 35, 'F');

      doc.setTextColor(255, 255, 255);
      doc.setFont('Courier', 'bold');
      doc.setFontSize(8.5);
      doc.text(`AUTHENTIC SHA-256 BLOCKHASH: ${verificationResult.cryptographicStamp}`, width / 2, height - 39, { align: 'center' });

      // Download
      doc.save(`ACME_Verification_${verificationResult.candidateName.replace(/\s+/g, '_')}.pdf`);
      
    } catch (err) {
      console.error('PDF generation error:', err);
      alert('Problem writing custom PDF document.');
    }
  };

  // Handle slot consultancy scheduling
  const handleBookConsultation = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsBooking(true);

    try {
      const response = await fetch('/api/meet', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ appointmentId: `apt-${Date.now()}` })
      });

      const data = await response.json();
      const finalApt = {
        tutor: selectedTutor,
        datetime: `${selectedDate} at ${selectedTime}`,
        meetLink: data.meetLink || 'https://meet.google.com/new'
      };

      setBookedSession(finalApt);
      localStorage.setItem('acme_last_booking', JSON.stringify(finalApt));
      // Save last booking datetime parameter to trigger gamified XP quest completion
      localStorage.setItem('acme_last_booking_datetime', finalApt.datetime);

      // Celebration
      confetti({
        particleCount: 40,
        angle: 60,
        spread: 55,
        origin: { x: 0 }
      });

    } catch (err) {
      console.error('Meet booking problem:', err);
      alert('Tutor connection error.');
    } finally {
      setIsBooking(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      
      {/* HEADER SECTION */}
      <div className="space-y-2">
        <span className="text-[10px] font-mono tracking-widest text-brand-500 uppercase font-black bg-brand-500/10 border border-brand-500/20 px-2.5 py-1 rounded-lg">
          Google Workspace Integrations
        </span>
        <h1 className="text-3xl sm:text-4xl font-display font-black text-slate-900 tracking-tight leading-none">
          Document Verification &amp; Booking Desk
        </h1>
        <p className="text-slate-500 text-sm max-w-3xl font-medium">
          Verify digital credentials directly via the cryptographic ledger directory, compile professional PDF transcripts, and book live Google Meet advisory hours with ACME academic leaders.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* COLUMN 1: MOUNT DEED VERIFY CENTRE & MEET BOOKINGS */}
        <div className="lg:col-span-8 space-y-8">
          
          {/* SEC 1: CRYPTOGRAPHIC DEED VERIFICATION CENTER */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm">
            <span className="text-[10px] font-mono tracking-widest text-[#6c7482] uppercase font-bold block mb-1">Authentic Registry Vault</span>
            <h3 className="text-[#111827] font-display font-black text-xl uppercase mb-4">Transcript Verification Ledger</h3>
            <p className="text-xs text-slate-500 leading-relaxed font-semibold mb-6">
              Employ verification codes to retrieve live student qualifications. Try typing these active registry indices: <code className="bg-slate-100 p-1 rounded font-mono text-slate-900 mx-0.5 font-bold">ACME-2025-UTME-104</code>, <code className="bg-slate-100 p-1 rounded font-mono text-slate-900 mx-0.5 font-bold">ACME-2025-ACCA-072</code>, or <code className="bg-slate-100 p-1 rounded font-mono text-slate-900 mx-0.5 font-bold">ACME-2025-WASS-540</code>.
            </p>

            <form onSubmit={handleVerifyCredential} className="flex gap-3 mb-6 max-w-md">
              <input
                type="text"
                value={verificationCode}
                onChange={(e) => setVerificationCode(e.target.value.toUpperCase())}
                placeholder="Enter Registry Code Code..."
                className="flex-1 bg-slate-50 border border-slate-205 rounded-xl py-2 px-3 text-xs font-mono font-bold text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-brand-500"
              />
              <button
                type="submit"
                disabled={isVerifying || !verificationCode.trim()}
                className="px-5 py-2.5 bg-slate-900 border border-slate-900 hover:bg-slate-800 text-white font-mono text-xs font-black tracking-widest uppercase rounded-xl transition-all cursor-pointer shadow-md flex items-center justify-center gap-2"
              >
                {isVerifying ? (
                  <>
                    <RefreshCw className="w-3.5 h-3.5 animate-spin text-white" />
                    <span>VERIFYING...</span>
                  </>
                ) : (
                  <>
                    <Search className="w-4 h-4 text-emerald-450" />
                    <span>AUTHENTICATE</span>
                  </>
                )}
              </button>
            </form>

            <AnimatePresence mode="wait">
              {verificationResult && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="bg-emerald-50/50 border border-emerald-200 rounded-3xl p-6 space-y-4 relative overflow-hidden"
                >
                  <div className="absolute top-0 right-0 p-1.5 bg-emerald-600 text-[8px] font-mono tracking-widest text-white uppercase font-black rounded-bl-xl shadow-sm">
                    Verified Genuine
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-emerald-100 rounded-2xl flex items-center justify-center border border-emerald-200 text-emerald-700 shrink-0">
                      <ShieldCheck className="w-6 h-6 text-emerald-600" />
                    </div>

                    <div className="space-y-1">
                      <span className="text-[10px] font-mono tracking-widest text-[#6c7482] uppercase font-bold">Candidate Registry Record</span>
                      <h4 className="text-base font-black text-slate-900 uppercase">
                        {verificationResult.candidateName}
                      </h4>
                      <p className="text-xs text-slate-600 font-semibold">{verificationResult.examCategory}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-b border-emerald-200/50 py-4 font-semibold text-slate-800">
                    <div className="text-xs">
                      <span className="text-[9.5px] font-mono uppercase text-[#6c7482] block mb-0.5">Performance Grade</span>
                      <span className="text-emerald-700 font-display font-black text-base">{verificationResult.verifiedScore}</span>
                    </div>

                    <div className="text-xs">
                      <span className="text-[9.5px] font-mono uppercase text-[#6c7482] block mb-0.5">Database Stamp Identifier</span>
                      <span className="font-mono text-[10.5px] truncate block text-slate-500">{verificationResult.cryptographicStamp.substring(0, 24)}...</span>
                    </div>
                  </div>

                  <button
                    onClick={handleDownloadPDF}
                    className="w-full py-3 bg-emerald-600 hover:bg-emerald-705 border border-emerald-600 text-white font-mono text-xs font-black tracking-widest uppercase rounded-xl transition-all cursor-pointer shadow-md flex items-center justify-center gap-2"
                  >
                    <Download className="w-4 h-4 text-emerald-205" />
                    <span>DOWNLOAD OFFICALLY STAMPED PDF TRANSCRIPT</span>
                  </button>
                </motion.div>
              )}

              {verificationError && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="p-4 bg-rose-50 border border-rose-200 rounded-2xl flex items-start gap-3.5"
                >
                  <AlertCircle className="w-5 h-5 text-rose-500 mt-0.5 shrink-0" />
                  <div>
                    <h4 className="text-xs font-black text-rose-950 uppercase">Authentication Mismatch</h4>
                    <p className="text-xs text-rose-700 leading-relaxed font-semibold pt-0.5">{verificationError}</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* SEC 2: LIVE TUTOR MEET SCHEDULING CALENDAR */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm">
            <span className="text-[10px] font-mono tracking-widest text-[#6c7482] uppercase font-bold block mb-1">WAT Time slots</span>
            <h3 className="text-[#111827] font-display font-black text-xl uppercase mb-4">Advisory Board Calendar</h3>
            <p className="text-xs text-slate-500 leading-relaxed font-semibold mb-6">
              Connect directly with expert counselors and directors of ACME business departments. Book yourWAT hourly slot below.
            </p>

            <form onSubmit={handleBookConsultation} className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
              <div className="space-y-1.5">
                <label className="block text-[9.5px] font-mono font-bold text-slate-500 uppercase tracking-widest">Select Expert Advisor</label>
                <select
                  value={selectedTutor}
                  onChange={(e) => setSelectedTutor(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs text-slate-800 font-bold focus:outline-none focus:border-brand-500"
                >
                  <option value="Dr. Folake Adebayo (Academic Dean)">Dr. Folake Adebayo (Academic Dean)</option>
                  <option value="Prof. Emeka Okafor (Training Director)">Prof. Emeka Okafor (Training Director)</option>
                  <option value="Zainab Ibrahim (Syllabus Specialist)">Zainab Ibrahim (Syllabus Specialist)</option>
                  <option value="Abiola Johnson (Accreditation Officer)">Abiola Johnson (Accreditation Officer)</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="block text-[9.5px] font-mono font-bold text-slate-500 uppercase tracking-widest">Appointment Date</label>
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs text-slate-800 font-bold focus:outline-none focus:border-brand-500"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-[9.5px] font-mono font-bold text-slate-500 uppercase tracking-widest">Consultancy Slot</label>
                <select
                  value={selectedTime}
                  onChange={(e) => setSelectedTime(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs text-slate-800 font-bold focus:outline-none focus:border-brand-500"
                >
                  <option value="09:00 WAT">09:00 WAT (Morning Quick)</option>
                  <option value="10:30 WAT">10:30 WAT (Core Briefing)</option>
                  <option value="13:00 WAT">13:00 WAT (Afternoon Session)</option>
                  <option value="15:30 WAT">15:30 WAT (Late Review)</option>
                </select>
              </div>

              <div className="sm:col-span-3 pt-2">
                <button
                  type="submit"
                  disabled={isBooking}
                  className="w-full py-3 bg-slate-900 border border-slate-900 hover:bg-slate-800 text-white font-mono text-xs font-black tracking-widest uppercase rounded-xl transition-all cursor-pointer shadow-lg flex items-center justify-center gap-2"
                >
                  {isBooking ? (
                    <>
                      <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                      <span>SCHEDULING LIVE MEET...</span>
                    </>
                  ) : (
                    <>
                      <Calendar className="w-4 h-4 text-emerald-400" />
                      <span>BOOK CONSULTANCY SLOT &amp; GENERATE GOOGLE MEET LINK</span>
                    </>
                  )}
                </button>
              </div>
            </form>

            <AnimatePresence mode="wait">
              {bookedSession && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-5 bg-indigo-50/50 border border-indigo-150 rounded-2xl space-y-3.5 relative overflow-hidden"
                >
                  <div className="absolute top-0 right-0 p-1.5 bg-indigo-600 text-[8px] font-mono tracking-widest text-white uppercase font-black rounded-bl-xl shadow-sm">
                    Confirmed slot
                  </div>

                  <div className="flex gap-3 items-start">
                    <div className="p-2.5 bg-indigo-100 text-indigo-700 rounded-xl shrink-0 border border-indigo-200">
                      <Video className="w-5 h-5 text-indigo-600" />
                    </div>
                    <div>
                      <h4 className="text-xs font-black text-indigo-950 uppercase tracking-widest">Meet Appointment Confirmed</h4>
                      <p className="text-xs text-slate-700 font-semibold leading-relaxed pt-1">
                        Your professional advising slot with <strong className="text-slate-900 font-black">{bookedSession.tutor}</strong> was successfully recorded inside the calendar for <strong className="text-indigo-805 font-bold">{bookedSession.datetime}</strong>.
                      </p>
                    </div>
                  </div>

                  <a
                    href={bookedSession.meetLink}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-705 border border-indigo-600 text-white font-mono text-xs font-black tracking-widest uppercase rounded-xl transition-all flex items-center justify-center gap-2 shadow-md cursor-pointer text-center"
                  >
                    <Link2 className="w-4 h-4 text-indigo-200" />
                    <span>LAUNCH GOOGLE MEET ADVISORY ROOM</span>
                  </a>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>

        {/* COLUMN 2: WORKSPACE FILE CONNECTIVITY PANELS */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* SEC 3: CONNECTED GOOGLE DOCS LIST */}
          <div className="bg-slate-50 border border-slate-200 rounded-3xl p-5 space-y-4">
            <span className="text-[9.5px] font-mono tracking-widest text-[#6c7482] uppercase font-bold block leading-none">Workspace File Hub</span>
            <h3 className="text-[#111827] font-display font-black text-sm uppercase">Google Drive Docs</h3>
            
            {loading ? (
              <div className="flex items-center gap-2 text-xs font-mono text-slate-400 py-4 pl-2">
                <RefreshCw className="w-3.5 h-3.5 animate-spin text-brand-500" />
                <span>Syncing cloud folder...</span>
              </div>
            ) : (
              <div className="space-y-2.5">
                {docs.map((doc, idx) => {
                  const isSlide = doc.name.endsWith('.gslide');
                  
                  return (
                    <a 
                      key={doc.id || idx}
                      href={isSlide ? "https://slides.google.com" : "https://docs.google.com"}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-between p-3 bg-white hover:bg-slate-100/50 rounded-xl border border-slate-200 transition-colors cursor-pointer group"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className={`p-1.5 rounded-lg shrink-0 ${isSlide ? 'bg-amber-50 text-amber-600' : 'bg-blue-50 text-blue-600'}`}>
                          {isSlide ? <Presentation className="w-3.5 h-3.5" /> : <FileText className="w-3.5 h-3.5" />}
                        </div>
                        <span className="text-xs font-semibold truncate text-[11px] text-slate-705 group-hover:text-slate-900 leading-none pt-0.5">
                          {doc.name}
                        </span>
                      </div>
                      <Link2 className="w-3 h-3 text-slate-350 shrink-0" />
                    </a>
                  );
                })}
              </div>
            )}
          </div>

          {/* SEC 4: GOOGLE CLASSROOM / GMAIL MOCK SYNC CARDS */}
          <div className="bg-slate-50 border border-slate-200 rounded-3xl p-5 space-y-4">
            <span className="text-[9.5px] font-mono tracking-widest text-[#6c7482] uppercase font-bold block leading-none">Class Connectivity</span>
            <h3 className="text-[#111827] font-display font-black text-sm uppercase">Connected Channels</h3>

            <div className="space-y-3">
              <div className="flex gap-2.5 items-start p-3 bg-white rounded-2xl border border-slate-150">
                <div className="p-1.5 bg-rose-50 text-rose-600 rounded-lg shrink-0">
                  <Mail className="w-3.5 h-3.5" />
                </div>
                <div className="space-y-0.5">
                  <span className="text-[9px] font-mono text-slate-400 font-bold block leading-none">Gmail Update Log</span>
                  <span className="text-xs font-bold text-slate-800 leading-tight">Classroom: New WASSCE assignment posted</span>
                </div>
              </div>

              <div className="flex gap-2.5 items-start p-3 bg-white rounded-2xl border border-slate-150">
                <div className="p-1.5 bg-emerald-50 text-emerald-600 rounded-lg shrink-0">
                  <Award className="w-3.5 h-3.5" />
                </div>
                <div className="space-y-0.5">
                  <span className="text-[9px] font-mono text-slate-400 font-bold block leading-none">Classroom Linkage</span>
                  <span className="text-xs font-bold text-slate-800 leading-tight">Advanced Accounting Term II group active</span>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
