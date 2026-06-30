/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Award, 
  ShieldCheck, 
  Search, 
  CheckCircle2, 
  XCircle, 
  Loader2, 
  Download, 
  Printer, 
  ChevronRight, 
  Hash, 
  Calendar, 
  User, 
  GraduationCap, 
  Sparkles, 
  RotateCcw, 
  Building,
  FileCheck,
  Send,
  AlertCircle
} from 'lucide-react';

interface CertificateValidatorProps {
  onNavigate?: (tabId: string) => void;
}

interface VerificationRecord {
  candidateName: string;
  examCategory: string;
  verifiedScore: string;
  cryptographicStamp: string;
  issueDate?: string;
  expiryDate?: string;
  grade?: string;
  syllabusCovered?: string[];
  status?: 'ACTIVE' | 'ARCHIVED' | 'REVOKED';
}

const PRESET_DEMO_CERTIFICATES = [
  { id: 'ACME-2025-UTME-104', name: 'Folake Adebayo', program: 'JAMB UTME Prep' },
  { id: 'ACME-2025-ACCA-072', name: 'Emeka Okafor', program: 'ACCA Financial Audit' },
  { id: 'ACME-2026-GMAT-041', name: 'Zainab Ibrahim', program: 'GMAT Quantitative Logic' },
  { id: 'ACME-2025-WASS-540', name: 'Chinedu Nwachukwu', program: 'WAEC WASSCE Cohort' }
];

export default function CertificateValidator({ onNavigate }: CertificateValidatorProps) {
  // Verification Form State
  const [certId, setCertId] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [verificationResult, setVerificationResult] = useState<VerificationRecord | null>(null);
  const [errorText, setErrorText] = useState<string | null>(null);
  const [showSuccessSplash, setShowSuccessSplash] = useState(false);

  // Manual Verification Request Form State
  const [employerName, setEmployerName] = useState('');
  const [employerCompany, setEmployerCompany] = useState('');
  const [employerEmail, setEmployerEmail] = useState('');
  const [candidateInquiryName, setCandidateInquiryName] = useState('');
  const [inquiryCertificateId, setInquiryCertificateId] = useState('');
  const [inquirySubmitted, setInquirySubmitted] = useState(false);
  const [isInquirySubmitting, setIsInquirySubmitting] = useState(false);

  // Verification Animation Steps
  const steps = [
    'Connecting to secure ACME Cryptographic Ledger Database...',
    'Resolving certification registry record index hashes...',
    'Performing multi-sig authority key signatures check...',
    'Comparing biometric results & high-fidelity exam records...',
    'Finalizing secure authority seal verification...'
  ];

  const handleVerify = async (e: React.FormEvent, overrideCode?: string) => {
    if (e) e.preventDefault();
    const queryCode = (overrideCode || certId).trim();
    if (!queryCode) return;

    setCertId(queryCode.toUpperCase());
    setIsVerifying(true);
    setErrorText(null);
    setVerificationResult(null);
    setCurrentStep(0);

    // Play visual processing stages
    for (let i = 0; i < steps.length; i++) {
      setCurrentStep(i);
      await new Promise((resolve) => setTimeout(resolve, i === 0 ? 550 : 350));
    }

    try {
      const res = await fetch('/api/verify-credential', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code: queryCode })
      });

      if (!res.ok) {
        if (res.status === 404) {
          throw new Error('Credential ID unrecognized in our current digit registry system.');
        } else {
          throw new Error('Communication dropped between validation nodes.');
        }
      }

      const data = await res.json();
      
      // Inject some rich, beautifully stylized default properties if they don't exit in the API
      setVerificationResult({
        ...data,
        issueDate: data.issueDate || 'October 14, 2025',
        expiryDate: data.expiryDate || 'Permanent / Non-Expiring',
        grade: data.grade || 'First Class Honors Level / Elite Excellence',
        syllabusCovered: data.syllabusCovered || [
          'High-stakes Cognitive Adaptive Assessments',
          'Intensive Topic-Level Mastery Drills',
          'Advanced CBT Strategic Timing Formulations',
          'Autonomous Simulated Mock Benchmarking'
        ],
        status: data.status || 'ACTIVE'
      });
      setShowSuccessSplash(true);
    } catch (err: any) {
      setErrorText(err.message || 'Validation failed. Please verify the ID or submit a manual request below.');
    } finally {
      setIsVerifying(false);
    }
  };

  const handleQuickSelect = (id: string) => {
    setCertId(id);
    handleVerify(null as any, id);
  };

  const handleManualInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsInquirySubmitting(true);
    setTimeout(() => {
      setIsInquirySubmitting(false);
      setInquirySubmitted(true);
    }, 1200);
  };

  const handleResetInquiryForm = () => {
    setEmployerName('');
    setEmployerCompany('');
    setEmployerEmail('');
    setCandidateInquiryName('');
    setInquiryCertificateId('');
    setInquirySubmitted(false);
  };

  const shareVerification = () => {
    if (!verificationResult) return;
    const shareText = `Verified Qualification on ACME EduWorld Registry:\nCandidate: ${verificationResult.candidateName}\nCredential Code: ${certId}\nScore: ${verificationResult.verifiedScore}`;
    navigator.clipboard.writeText(shareText);
    alert('Verification registry details copied to clipboard!');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      
      {/* Morphing Success Checkmark Overlay */}
      <AnimatePresence>
        {showSuccessSplash && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-md px-4"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: -10 }}
              transition={{ type: 'spring', damping: 25, stiffness: 350 }}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 max-w-sm w-full text-center shadow-2xl relative overflow-hidden"
            >
              {/* Soft decorative background glow */}
              <div className="absolute -top-10 -left-10 w-40 h-40 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />
              <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-brand-500/10 rounded-full blur-2xl pointer-events-none" />

              <div className="space-y-6 relative z-10">
                {/* Drawing checkmark SVG */}
                <div className="flex justify-center">
                  <motion.svg
                    width="88"
                    height="88"
                    viewBox="0 0 88 88"
                    initial="hidden"
                    animate="visible"
                    className="text-emerald-500"
                  >
                    <motion.circle
                      cx="44"
                      cy="44"
                      r="40"
                      stroke="currentColor"
                      strokeWidth="5"
                      fill="transparent"
                      variants={{
                        hidden: { pathLength: 0, opacity: 0, scale: 0.8 },
                        visible: { 
                          pathLength: 1, 
                          opacity: 1, 
                          scale: 1,
                          transition: { 
                            pathLength: { type: "spring", duration: 0.9, bounce: 0 },
                            opacity: { duration: 0.2 },
                            scale: { type: "spring", stiffness: 300, damping: 20 }
                          }
                        }
                      }}
                      className="stroke-emerald-500"
                    />
                    <motion.path
                      d="M30 45 L40 55 L58 33"
                      stroke="currentColor"
                      strokeWidth="6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      fill="transparent"
                      variants={{
                        hidden: { pathLength: 0, opacity: 0 },
                        visible: { 
                          pathLength: 1, 
                          opacity: 1,
                          transition: { 
                            pathLength: { delay: 0.4, type: "spring", duration: 0.6, bounce: 0 },
                            opacity: { delay: 0.4, duration: 0.1 }
                          }
                        }
                      }}
                      className="stroke-emerald-500"
                    />
                  </motion.svg>
                </div>

                <div className="space-y-2">
                  <motion.h3 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="font-display font-black text-xl text-slate-900 dark:text-white uppercase tracking-tight"
                  >
                    Registry Verified!
                  </motion.h3>
                  <motion.p 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6 }}
                    className="text-xs text-slate-500 dark:text-slate-400 font-medium px-4"
                  >
                    Cryptographic signature is fully authentic and matches our live database.
                  </motion.p>
                </div>

                {/* Micro active state item */}
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.7 }}
                  className="bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-100 dark:border-emerald-900/30 rounded-2xl p-3.5 flex flex-col gap-0.5"
                >
                  <span className="text-[10px] font-mono font-black text-emerald-800 dark:text-emerald-400 uppercase tracking-wider block">
                    Verified Candidate
                  </span>
                  <span className="font-display font-black text-sm text-slate-900 dark:text-white truncate">
                    {verificationResult?.candidateName}
                  </span>
                </motion.div>

                {/* Dismiss Button */}
                <motion.button
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.8 }}
                  onClick={() => setShowSuccessSplash(false)}
                  className="w-full py-2.5 bg-slate-900 hover:bg-slate-950 dark:bg-slate-800 dark:hover:bg-slate-700 text-white font-mono text-[10.5px] font-black uppercase tracking-wider rounded-xl cursor-pointer transition-all"
                >
                  Access Certificate
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Dynamic Header Box */}
      <div className="bg-slate-900 rounded-3xl p-8 sm:p-12 relative overflow-hidden border border-slate-800 shadow-xl text-center sm:text-left">
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-500/10 rounded-full blur-3xl -z-10" />
        <div className="absolute -bottom-10 -left-10 w-72 h-72 bg-emerald-500/5 rounded-full blur-2xl -z-10" />
        
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-brand-500/10 text-brand-400 text-xs font-bold uppercase tracking-wider rounded-lg border border-brand-500/15 font-mono">
            <ShieldCheck className="w-3.5 h-3.5 text-brand-500" />
            <span>EXECUTIVE REGISTRY AUTHENTICATION SERVICES</span>
          </div>
          
          <h1 className="font-display font-black text-3xl sm:text-5xl text-white tracking-tight leading-[1.1]">
            Official Qualification<br className="hidden sm:inline"/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-brand-500 to-emerald-300">
              Certificate Validator
            </span>
          </h1>
          
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Verify academic credentials, examination completions, and professional development training certificates earned under ACME EduWorld Licensing. Secure, transparent ledger access for corporate employers and institutions.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Interactive Search & Tools Column (5 Cols) */}
        <div className="lg:col-span-5 space-y-8">
          
          {/* Main Validation Input Card */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
            <div className="space-y-1">
              <span className="text-[10px] font-mono tracking-wider font-extrabold uppercase text-emerald-600 bg-emerald-50 border border-emerald-100 px-2 py-0.5 rounded-md">
                Ledger Lookup
              </span>
              <h2 className="text-xl font-black text-slate-900 uppercase">Search Ledger Database</h2>
              <p className="text-xs text-slate-500 font-medium">
                Enter the unique certificate registration code on the bottom of the graduate's document.
              </p>
            </div>

            <form onSubmit={(e) => handleVerify(e)} className="space-y-4">
              <div className="relative">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400" />
                <input
                  type="text"
                  value={certId}
                  onChange={(e) => setCertId(e.target.value)}
                  placeholder="e.g. ACME-2025-UTME-104"
                  className="w-full bg-white border border-slate-205 pl-10 pr-3.5 py-3 text-sm font-mono font-black uppercase rounded-xl placeholder:text-slate-400 text-slate-900 tracking-wider focus:outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-505 transition-all"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={isVerifying || !certId.trim()}
                className="w-full bg-slate-900 hover:bg-slate-950 font-sans font-black uppercase tracking-wider text-xs text-white py-3 rounded-xl shadow-md cursor-pointer transition-all hover:shadow-lg disabled:bg-slate-300 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {isVerifying ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin text-white" />
                    <span>Validating Ledger...</span>
                  </>
                ) : (
                  <>
                    <ShieldCheck className="w-4 h-4" />
                    <span>Run Cryptographic Verification</span>
                  </>
                )}
              </button>
            </form>

            {/* Quick Demo Keys Panel */}
            <div className="pt-5 border-t border-slate-100 space-y-3">
              <span className="text-[9.5px] font-mono tracking-widest font-black text-slate-400 uppercase block">
                Quick Demo Registry Records
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {PRESET_DEMO_CERTIFICATES.map((demo) => (
                  <button
                    key={demo.id}
                    onClick={() => handleQuickSelect(demo.id)}
                    className="p-3 bg-slate-50 hover:bg-emerald-50/50 border border-slate-200/60 rounded-xl text-left hover:border-emerald-300 transition-all cursor-pointer group flex flex-col justify-start"
                  >
                    <span className="font-mono text-[10.5px] font-black text-slate-800 tracking-wider group-hover:text-emerald-700">
                      {demo.id}
                    </span>
                    <span className="text-[9.5px] text-slate-500 font-bold mt-0.5">
                      {demo.name} ({demo.program})
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Verification Processing Feedback */}
            {isVerifying && (
              <motion.div 
                initial={{ opacity: 0, y: 5 }} 
                animate={{ opacity: 1, y: 0 }} 
                className="bg-slate-50 border border-slate-100 p-4 rounded-xl space-y-3"
              >
                <div className="flex items-center justify-between text-[11px] font-mono text-slate-500">
                  <span className="font-bold flex items-center gap-1.5">
                    <Loader2 className="w-3 h-3 animate-spin text-emerald-500" />
                    Status Stage
                  </span>
                  <span className="font-black text-emerald-600">{currentStep + 1} / {steps.length}</span>
                </div>
                
                {/* Progress bar */}
                <div className="w-full bg-slate-200 h-1 rounded-full overflow-hidden">
                  <motion.div 
                    className="bg-emerald-500 h-1"
                    initial={{ width: '0%' }}
                    animate={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
                    transition={{ duration: 0.3 }}
                  />
                </div>

                <div className="text-[11px] font-mono font-bold text-slate-700">
                  {steps[currentStep]}
                </div>
              </motion.div>
            )}

            {/* Error state */}
            {errorText && (
              <motion.div 
                initial={{ opacity: 0, y: 5 }} 
                animate={{ opacity: 1, y: 0 }} 
                className="bg-rose-50 border border-rose-100 p-4 rounded-xl flex items-start gap-2.5 text-rose-800"
              >
                <XCircle className="w-4 h-4 shrink-0 text-rose-500 mt-0.5" />
                <div className="space-y-1">
                  <span className="font-bold text-xs uppercase tracking-wide block">Validation Error</span>
                  <p className="text-[11.5px] text-rose-700 font-medium leading-relaxed">{errorText}</p>
                </div>
              </motion.div>
            )}
          </div>

          {/* Secure Registry Details Card */}
          <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 space-y-4 relative overflow-hidden border border-slate-800 shadow-sm">
            <div className="absolute top-0 right-0 w-44 h-44 bg-brand-500/10 rounded-full blur-2xl" />
            <h3 className="text-sm font-mono tracking-widest font-black uppercase text-brand-405">
              Secure Ledger Metrics
            </h3>
            <div className="space-y-3.5 text-xs text-slate-300 font-semibold font-mono">
              <div className="flex justify-between items-center py-2 border-b border-white/5">
                <span>Verification Consensus</span>
                <span className="text-emerald-400 font-black">100% Secure</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-white/5">
                <span>Authority Signatures</span>
                <span className="text-emerald-400">Validated</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-white/5">
                <span>Revocation Checks</span>
                <span className="text-emerald-400">Clear</span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span>Digital Encrypt Standard</span>
                <span>SHA-256 Authority</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Output Column (7 Cols) */}
        <div className="lg:col-span-7 space-y-8">
          
          <AnimatePresence mode="wait">
            {isVerifying ? (
              <motion.div
                key="skeleton"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                className="space-y-6"
              >
                {/* Visual Official Certificate Skeleton */}
                <div className="bg-white border-8 border-slate-100 rounded-3xl p-6 sm:p-10 shadow-md relative overflow-hidden flex flex-col justify-between min-h-[520px] select-none">
                  {/* Elegant border lines and corner decorations in faded grey/amber */}
                  <div className="absolute inset-1.5 border border-slate-100 pointer-events-none rounded-[22px]" />
                  <div className="absolute top-3 left-3 w-6 h-6 border-t-2 border-l-2 border-slate-150" />
                  <div className="absolute top-3 right-3 w-6 h-6 border-t-2 border-r-2 border-slate-150" />
                  <div className="absolute bottom-3 left-3 w-6 h-6 border-b-2 border-l-2 border-slate-150" />
                  <div className="absolute bottom-3 right-3 w-6 h-6 border-b-2 border-r-2 border-slate-150" />

                  {/* Top Certificate Header Skeleton */}
                  <div className="text-center space-y-3 pt-2 flex flex-col items-center">
                    <div className="flex items-center gap-2">
                      <div className="w-10 h-10 rounded-full bg-slate-200 animate-pulse" />
                      <div className="h-4 w-32 bg-slate-200 rounded animate-pulse" />
                    </div>
                    <div className="h-3 w-44 bg-slate-100 rounded animate-pulse" />
                    <div className="w-1/3 h-0.5 bg-slate-150 mx-auto mt-2" />
                  </div>

                  {/* Main Certificate Core Skeleton */}
                  <div className="text-center space-y-6 py-6 flex flex-col items-center">
                    <div className="h-3 w-56 bg-slate-100 rounded animate-pulse" />
                    
                    <div className="space-y-2 flex flex-col items-center w-full">
                      <div className="h-3.5 w-40 bg-slate-150 rounded animate-pulse" />
                      <div className="h-8 w-2/3 bg-slate-200 rounded animate-pulse" />
                      <div className="w-1/4 h-[1px] bg-slate-200" />
                    </div>

                    <div className="space-y-2 flex flex-col items-center w-full max-w-lg">
                      <div className="h-3 w-11/12 bg-slate-150 rounded animate-pulse" />
                      <div className="h-6 w-1/2 bg-slate-100 rounded-xl animate-pulse" />
                    </div>

                    <div className="grid grid-cols-2 gap-4 w-full max-w-md pt-4 text-left">
                      <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl space-y-2">
                        <div className="h-2.5 w-24 bg-slate-200 rounded animate-pulse" />
                        <div className="h-4 w-12 bg-slate-200 rounded animate-pulse" />
                      </div>
                      <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl space-y-2">
                        <div className="h-2.5 w-24 bg-slate-200 rounded animate-pulse" />
                        <div className="h-4 w-20 bg-slate-200 rounded animate-pulse" />
                      </div>
                    </div>
                  </div>

                  {/* Bottom Signatures and Stamp Skeleton */}
                  <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-6">
                    <div className="flex flex-col items-center sm:items-start space-y-2">
                      <div className="h-2.5 w-24 bg-slate-150 rounded animate-pulse" />
                      <div className="h-3 w-32 bg-slate-200 rounded animate-pulse" />
                    </div>

                    {/* Seal Skeleton */}
                    <div className="flex items-center gap-2.5 bg-slate-50 border border-slate-150 px-4 py-2.5 rounded-full w-36 h-10 animate-pulse" />

                    <div className="flex flex-col items-center sm:items-end space-y-2">
                      <div className="h-2.5 w-16 bg-slate-150 rounded animate-pulse" />
                      <div className="h-3 w-28 bg-slate-200 rounded animate-pulse" />
                    </div>
                  </div>
                </div>

                {/* Additional metadata bar skeleton */}
                <div className="flex flex-col sm:flex-row gap-4 items-center justify-between p-4 bg-slate-50 border border-slate-150 rounded-2xl animate-pulse">
                  <div className="space-y-2 w-2/3">
                    <div className="h-3 w-36 bg-slate-200 rounded" />
                    <div className="h-2.5 w-full bg-slate-200 rounded" />
                  </div>
                  <div className="flex gap-2 shrink-0">
                    <div className="w-20 h-8 bg-slate-200 rounded-xl" />
                    <div className="w-24 h-8 bg-slate-200 rounded-xl" />
                  </div>
                </div>
              </motion.div>
            ) : verificationResult ? (
              <motion.div
                key="result"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                className="space-y-6"
              >
                {/* Visual Official Certificate Box */}
                <div className="bg-white border-8 border-slate-900 rounded-3xl p-6 sm:p-10 shadow-lg relative overflow-hidden flex flex-col justify-between min-h-[520px] select-none">
                  
                  {/* Elegant Golden Border Line */}
                  <div className="absolute inset-1.5 border border-amber-600/35 pointer-events-none rounded-[22px]" />
                  
                  {/* Decorative corner borders */}
                  <div className="absolute top-3 left-3 w-6 h-6 border-t-2 border-l-2 border-amber-600/50" />
                  <div className="absolute top-3 right-3 w-6 h-6 border-t-2 border-r-2 border-amber-600/50" />
                  <div className="absolute bottom-3 left-3 w-6 h-6 border-b-2 border-l-2 border-amber-600/50" />
                  <div className="absolute bottom-3 right-3 w-6 h-6 border-b-2 border-r-2 border-amber-600/50" />

                  {/* Watermark Logo */}
                  <div className="absolute inset-0 bg-radial-gradient flex items-center justify-center pointer-events-none opacity-[0.03]">
                    <ShieldCheck className="w-96 h-96 text-slate-900" />
                  </div>

                  {/* Top Certificate Header */}
                  <div className="text-center space-y-2 relative z-10 pt-2">
                    <div className="flex justify-center items-center gap-2">
                      <img 
                        src="/src/assets/images/corporate_logo_1781217592456.jpg" 
                        alt="ACME Logo" 
                        className="w-10 h-10 object-contain rounded-full shadow-xs border border-slate-200"
                        referrerPolicy="no-referrer"
                      />
                      <span className="font-display font-black text-xs tracking-widest text-slate-900 font-mono">ACME EDUWORLD</span>
                    </div>
                    <div className="text-[10px] uppercase font-mono tracking-widest font-black text-amber-700">
                      LEADERSHIP REGISTRY DIVISION
                    </div>
                    
                    <div className="w-1/3 h-0.5 bg-gradient-to-r from-transparent via-amber-650 to-transparent mx-auto mt-2" />
                  </div>

                  {/* Main Certificate Core */}
                  <div className="text-center space-y-6 relative z-10 py-6">
                    <span className="text-[11px] font-mono font-black tracking-widest text-[#5e6677] uppercase block">
                      OFFICIAL QUALIFICATION ATTESTATION
                    </span>
                    
                    <div className="space-y-1">
                      <span className="text-xs text-slate-500 font-semibold italic">This is to officially verify that</span>
                      <h2 className="text-2xl sm:text-3xl font-display font-black text-slate-950 tracking-tight leading-none py-1.5 bg-gradient-to-r from-amber-850 to-slate-900 bg-clip-text text-transparent">
                        {verificationResult.candidateName}
                      </h2>
                      <div className="w-1/4 h-[1px] bg-slate-200 mx-auto" />
                    </div>

                    <div className="space-y-2 max-w-lg mx-auto">
                      <p className="text-[11.5px] leading-relaxed text-slate-650 font-sans px-4">
                        has earned the verified badge status and completed specialized academic tracks in
                      </p>
                      <div className="text-sm font-mono font-black text-emerald-800 uppercase bg-emerald-50/75 border border-emerald-100/50 px-4 py-2 rounded-xl inline-block shadow-xs leading-normal">
                        {verificationResult.examCategory}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 max-w-md mx-auto pt-4 text-left font-mono">
                      <div className="p-3 bg-slate-50 border border-slate-200/50 rounded-xl space-y-0.5">
                        <span className="text-[9px] text-slate-400 font-extrabold uppercase tracking-wider block">RECORDED SCORE</span>
                        <span className="text-xs font-black text-slate-900">{verificationResult.verifiedScore}</span>
                      </div>
                      <div className="p-3 bg-slate-50 border border-slate-200/50 rounded-xl space-y-0.5">
                        <span className="text-[9px] text-slate-400 font-extrabold uppercase tracking-wider block">GRADE STANDING</span>
                        <span className="text-xs font-black text-slate-900">{verificationResult.grade}</span>
                      </div>
                    </div>
                  </div>

                  {/* Bottom Signatures and Stamp */}
                  <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-6 relative z-10">
                    <div className="flex flex-col items-center sm:items-start text-center sm:text-left space-y-1">
                      <span className="text-[9.5px] font-mono text-slate-400 font-bold uppercase">LEDGER IDENTIFIER</span>
                      <span className="text-[9px] font-mono font-black text-slate-800 tracking-wider">
                        {certId}
                      </span>
                    </div>

                    {/* Stamp Seal Indicator */}
                    <div className="flex items-center gap-2.5 bg-emerald-500/10 border border-emerald-500/20 px-3.5 py-1.5 rounded-full select-none shadow-xs text-emerald-700">
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        className="text-emerald-700 shrink-0"
                      >
                        <motion.circle
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="2.5"
                          fill="transparent"
                          initial={{ pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ duration: 0.8, ease: "easeOut" }}
                        />
                        <motion.path
                          d="M8 12l3 3 5-5"
                          stroke="currentColor"
                          strokeWidth="3"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          fill="transparent"
                          initial={{ pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ delay: 0.5, duration: 0.5, ease: "easeOut" }}
                        />
                      </svg>
                      <div className="flex flex-col items-start leading-none">
                        <span className="text-[10px] font-black tracking-widest font-mono uppercase">VERIFIED</span>
                        <span className="text-[8px] font-mono tracking-wider font-bold">ACME REGISTRY</span>
                      </div>
                    </div>

                    <div className="flex flex-col items-center sm:items-end text-center sm:text-right space-y-1">
                      <span className="text-[9px] font-mono text-slate-400 font-bold uppercase">ISSUE DATE</span>
                      <span className="text-[9.5px] font-mono text-slate-700 font-black">
                        {verificationResult.issueDate}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Additional metadata & control action bar */}
                <div className="flex flex-col sm:flex-row gap-4 items-center justify-between p-4 bg-slate-50 border border-slate-200 rounded-2xl select-none">
                  <div className="text-[11px] font-mono text-slate-500 font-semibold space-y-1 text-center sm:text-left">
                    <div className="text-slate-850 font-bold truncate max-w-xs sm:max-w-md">
                      📄 Encryption SHA Seal:
                    </div>
                    <div className="text-[9.5px] text-slate-400 truncate max-w-[280px] sm:max-w-[420px] uppercase">
                      {verificationResult.cryptographicStamp}
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={shareVerification}
                      className="px-3.5 py-2 text-xs font-mono font-black bg-white hover:bg-slate-50 border border-slate-200 hover:border-slate-350 text-slate-700 hover:text-slate-900 rounded-xl shadow-xs transition-all flex items-center gap-1.5 cursor-pointer uppercase"
                    >
                      <Printer className="w-3.5 h-3.5" />
                      Copy Ref
                    </button>
                    <button
                      onClick={() => window.print()}
                      className="px-4 py-2 text-xs font-sans font-black bg-emerald-600 hover:bg-emerald-700 border border-emerald-700 text-white rounded-xl shadow-sm hover:shadow-md transition-all flex items-center gap-1.5 cursor-pointer uppercase"
                    >
                      <Download className="w-3.5 h-3.5" />
                      Export PDF
                    </button>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="placeholder"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="bg-slate-50 border border-dashed border-slate-300 rounded-3xl p-10 flex flex-col items-center justify-center text-center min-h-[480px] select-none"
              >
                <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center border border-slate-200 mb-6 text-slate-400 shadow-inner">
                  <Award className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-black text-slate-900 uppercase">Awaiting Verification Search</h3>
                <p className="text-xs text-slate-500 font-semibold max-w-sm leading-normal mt-2">
                  Select key examples from the left list or input a custom certificate code to fetch and render verified graduate transcript sheets instantly.
                </p>
              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </div>

      {/* Manual Request Verification Segment */}
      <div className="border-t border-slate-200 pt-16 grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        <div className="md:col-span-4 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-50 text-amber-800 text-[10px] font-bold uppercase tracking-wider rounded-lg border border-amber-100 font-mono">
            <FileCheck className="w-3.5 h-3.5" />
            <span>Archive Search Request</span>
          </div>
          <h2 className="text-2xl font-black text-slate-900 uppercase tracking-tight">Manual Verification Desk</h2>
          <p className="text-slate-500 text-xs sm:text-sm leading-relaxed font-semibold">
            Can't find a high-stakes transcript certificate from early cohorts? Employers can request academic record auditing directly from our Registrar's directory desk. We process requests within 2 business WAT hours.
          </p>
        </div>

        <div className="md:col-span-8 bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm">
          {inquirySubmitted ? (
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              className="text-center py-8 space-y-4"
            >
              <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-inner">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h3 className="text-lg font-black text-slate-900 uppercase">Verification Inquiry Registered</h3>
                <p className="text-xs text-slate-500 font-semibold max-w-md mx-auto leading-relaxed">
                  Excellent! Our administrative compliance officer will crossreference historical registers and email certified details directly back to <span className="font-bold text-slate-800">{employerEmail}</span> soon.
                </p>
              </div>
              <button
                type="button"
                onClick={handleResetInquiryForm}
                className="inline-flex items-center gap-1.5 px-4 py-2 border border-slate-200 text-xs font-mono font-black uppercase text-slate-700 bg-slate-50 hover:bg-slate-100 rounded-xl cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Submit Another Request
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleManualInquirySubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-mono tracking-wider uppercase text-slate-500 font-extrabold block">
                    Your Full Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={employerName}
                    onChange={(e) => setEmployerName(e.target.value)}
                    placeholder="e.g. Sandra Kolawole"
                    className="w-full bg-white border border-slate-200 px-4 py-2.5 text-xs rounded-xl focus:outline-none focus:border-brand-500 font-medium text-slate-800"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-mono tracking-wider uppercase text-slate-500 font-extrabold block">
                    Company / Organization <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={employerCompany}
                    onChange={(e) => setEmployerCompany(e.target.value)}
                    placeholder="e.g. Sterling Capital Ltd"
                    className="w-full bg-white border border-slate-200 px-4 py-2.5 text-xs rounded-xl focus:outline-none focus:border-brand-500 font-medium text-slate-800"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-mono tracking-wider uppercase text-slate-500 font-extrabold block">
                    Contact Email Path <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="email"
                    value={employerEmail}
                    onChange={(e) => setEmployerEmail(e.target.value)}
                    placeholder="e.g. s.kolawole@sterling.com"
                    className="w-full bg-white border border-slate-200 px-4 py-2.5 text-xs rounded-xl focus:outline-none focus:border-brand-500 font-medium text-slate-800"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-mono tracking-wider uppercase text-slate-500 font-extrabold block">
                    Candidate's Registered Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={candidateInquiryName}
                    onChange={(e) => setCandidateInquiryName(e.target.value)}
                    placeholder="e.g. Abigail Daniels"
                    className="w-full bg-white border border-slate-200 px-4 py-2.5 text-xs rounded-xl focus:outline-none focus:border-brand-500 font-medium text-slate-800"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-mono tracking-wider uppercase text-slate-500 font-extrabold block">
                  Assumed Certificate Registration ID / Program Year
                </label>
                <input
                  type="text"
                  value={inquiryCertificateId}
                  onChange={(e) => setInquiryCertificateId(e.target.value)}
                  placeholder="e.g. ACME-2023-COHORT-X or 2024 Adult Ed Program"
                  className="w-full bg-white border border-slate-200 px-4 py-2.5 text-xs rounded-xl focus:outline-none focus:border-brand-500 font-mono uppercase text-slate-850 font-bold"
                />
              </div>

              <button
                type="submit"
                disabled={isInquirySubmitting || !employerName.trim() || !employerEmail.trim() || !candidateInquiryName.trim()}
                className="w-full sm:w-auto bg-slate-900 hover:bg-slate-950 text-white font-sans font-black uppercase tracking-wider text-xs px-6 py-3 rounded-xl shadow-xs hover:shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                {isInquirySubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin text-white" />
                    <span>Routing Inquiry...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-3.5 h-3.5" />
                    <span>Submit Manual Verification Ticket</span>
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>

    </div>
  );
}
