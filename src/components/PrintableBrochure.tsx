/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef, useState } from 'react';
import * as LucideIcons from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { FLAGSHIP_PROGRAMS } from '../data';
import { FlagshipProgram } from '../types';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { QRCodeSVG } from 'qrcode.react';

interface PrintableBrochureProps {
  programId: string | null;
  isOpen: boolean;
  onClose: () => void;
  includeContactInfo?: boolean;
}

export default function PrintableBrochure({ programId, isOpen, onClose, includeContactInfo = false }: PrintableBrochureProps) {
  const printAreaRef = useRef<HTMLDivElement>(null);
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);
  const [showContactInfo, setShowContactInfo] = useState(includeContactInfo);

  React.useEffect(() => {
    setShowContactInfo(includeContactInfo);
  }, [includeContactInfo]);

  const selectedProgram = FLAGSHIP_PROGRAMS.find((p) => p.id === programId) || null;

  if (!selectedProgram) return null;

  const renderIcon = (iconName: string, className: string = "w-6 h-6") => {
    const IconComponent = (LucideIcons as any)[iconName];
    if (IconComponent) {
      return <IconComponent className={className} />;
    }
    return <LucideIcons.Sparkles className={className} />;
  };

  const handlePrint = () => {
    window.print();
  };

  const handleSavePdf = async () => {
    const element = printAreaRef.current;
    if (!element) return;

    try {
      setIsGeneratingPdf(true);
      
      const canvas = await html2canvas(element, {
        scale: 2, // Higher quality
        useCORS: true,
        logging: false,
      });
      
      const imgData = canvas.toDataURL('image/png');
      
      // Calculate dimensions for A4 paper (210mm x 297mm)
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4',
      });
      
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
      
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save(`ACME_${selectedProgram.id}_Brochure.pdf`);
    } catch (error) {
      console.error('Error generating PDF:', error);
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4 print:p-0 print:bg-white print:absolute print:inset-0">
          
          {/* Main Modal Panel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="w-full max-w-4xl bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl flex flex-col md:max-h-[85vh] print:max-h-none print:shadow-none print:border-none print:rounded-none"
          >
            {/* Action Header - Hidden on Print */}
            <div className="p-4 sm:p-5 border-b border-slate-800 bg-slate-950 flex flex-col sm:flex-row items-center justify-between gap-4 print:hidden">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center text-amber-400">
                  <LucideIcons.FileText className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display font-black text-sm text-white tracking-wider uppercase">Interactive PDF Specification</h3>
                  <p className="text-[11px] text-slate-400">Save as PDF or Print off the validated regional syllabus brochure.</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <label className="flex items-center gap-2 mr-1 cursor-pointer text-xs font-semibold text-slate-300 bg-slate-800/50 hover:bg-slate-800/80 transition-colors px-3 py-2.5 rounded-xl border border-slate-700/50 select-none">
                  <input
                    type="checkbox"
                    checked={showContactInfo}
                    onChange={(e) => setShowContactInfo(e.target.checked)}
                    className="w-3.5 h-3.5 rounded-sm bg-slate-900 border-slate-600 text-emerald-500 cursor-pointer"
                  />
                  <span>Append Contact Details</span>
                </label>
                <button
                  onClick={handleSavePdf}
                  disabled={isGeneratingPdf}
                  className="bg-emerald-600 hover:bg-emerald-500 disabled:opacity-70 disabled:hover:bg-emerald-600 active:translate-y-0.5 text-white font-black text-xs uppercase tracking-widest px-5 py-2.5 rounded-xl shadow-md cursor-pointer transition-all border border-emerald-400/20 flex items-center gap-2"
                >
                  {isGeneratingPdf ? (
                    <LucideIcons.Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <LucideIcons.Download className="w-4 h-4" />
                  )}
                  <span>{isGeneratingPdf ? 'Generating...' : 'Save PDF'}</span>
                </button>
                <button
                  onClick={handlePrint}
                  className="bg-amber-500 hover:bg-amber-600 active:translate-y-0.5 text-slate-950 font-black text-xs uppercase tracking-widest px-5 py-2.5 rounded-xl shadow-md cursor-pointer transition-all border border-amber-400/20 flex items-center gap-2"
                >
                  <LucideIcons.Printer className="w-4 h-4" />
                  <span>Print</span>
                </button>
                <button
                  onClick={onClose}
                  className="bg-slate-850 hover:bg-slate-800 text-slate-300 font-extrabold text-xs uppercase tracking-widest px-4 py-2.5 rounded-xl border border-slate-800 cursor-pointer transition-colors"
                >
                  Close
                </button>
              </div>
            </div>

            {/* Scrollable Printable Document Sheet Container */}
            <div className="overflow-y-auto p-4 sm:p-8 bg-slate-950/40 flex justify-center print:overflow-visible print:bg-white print:p-0">
              
              {/* The Actual Real sheet of Paper (A4 size styled mock) */}
              <div
                id="printable-brochure-container"
                ref={printAreaRef}
                className="w-full max-w-[210mm] bg-white text-slate-900 rounded-2xl p-8 sm:p-12 shadow-xl border border-slate-100 flex flex-col justify-between relative overflow-hidden print:shadow-none print:border-none print:rounded-none print:p-0"
                style={{ minHeight: '290mm' }}
              >
                {/* Decorative Side Borders - Hidden on Print */}
                <div className="absolute top-0 inset-x-0 h-3 bg-gradient-to-r from-emerald-600 via-emerald-500 to-amber-500 rounded-t-2xl print:hidden" />
                <div className="absolute top-0 left-0 w-2.5 h-full bg-emerald-600 print:hidden" />
                
                {/* Printable Header Details */}
                <div className="space-y-6">
                  {/* Executive Header Metadata Group */}
                  <div className="flex flex-col sm:flex-row justify-between items-start border-b-2 border-slate-100 pb-5 gap-6">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2.5">
                        <span className="font-display font-black text-2xl tracking-tighter text-emerald-900">ACME</span>
                        <span className="px-1.5 py-0.5 text-[9px] font-black tracking-widest bg-amber-500/10 text-amber-600 rounded uppercase border border-amber-500/25">EduWorld</span>
                      </div>
                      <p className="text-[10px] text-slate-500 font-extrabold uppercase tracking-wider leading-tight max-w-sm">
                        Educational, Training, Research & Human Capital Development Services
                      </p>
                    </div>

                    <div className="text-right sm:text-right font-mono text-[9px] text-slate-500 space-y-0.5 leading-normal">
                      <p className="font-bold text-slate-800 uppercase tracking-widest">OFFICIAL PRACTICE DISCLOSURE</p>
                      <p className="text-amber-600 font-extrabold bg-amber-500/5 px-2 py-0.5 rounded border border-amber-500/10 inline-block">REGISTRATION NO: RC 1948293</p>
                      <p>HQ Office: Lagos, Federal Rep of Nigeria</p>
                      <p>Web: www.acmeeduworld.com.ng</p>
                      <p>Email: acmeeduworldservices@gmail.com</p>
                    </div>
                  </div>

                  {/* Program Title & Overview Hero */}
                  <div className="space-y-3.5 py-2">
                    <div className="inline-flex items-center gap-2 bg-emerald-50 border border-emerald-150 text-emerald-800 text-[9px] px-3 py-1 rounded-full font-black uppercase tracking-wider">
                      {selectedProgram.id === 'teachers-excellence' ? 'PEDAGOGICAL CONTINUUM' : selectedProgram.id === 'graduate-employability' ? 'EMPLOYABILITY WORKFORCE' : 'TRANSREGIONAL LEADERSHIP'}
                    </div>
                    <h1 className="font-display font-black text-2xl sm:text-3xl text-emerald-950 leading-tight">
                      {selectedProgram.name}
                    </h1>
                    <p className="text-amber-600 font-bold text-xs sm:text-sm tracking-wide italic border-l-2 border-amber-500 pl-3">
                      "{selectedProgram.tagline}"
                    </p>
                  </div>

                  {/* Core Program Parameters Specs Grid */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 bg-slate-50 border border-slate-100 p-4 rounded-xl">
                    <div>
                      <span className="text-[8px] uppercase tracking-widest text-slate-500 font-mono block">Program ID</span>
                      <span className="font-bold text-slate-850 text-xs mt-0.5 block uppercase">{selectedProgram.id}</span>
                    </div>
                    <div>
                      <span className="text-[8px] uppercase tracking-widest text-slate-500 font-mono block">Estimated Cycle</span>
                      <span className="font-bold text-emerald-900 text-xs mt-0.5 block">{selectedProgram.duration}</span>
                    </div>
                    <div>
                      <span className="text-[8px] uppercase tracking-widest text-slate-500 font-mono block">Target Audience</span>
                      <span className="font-bold text-slate-850 text-xs mt-0.5 block truncate" title={selectedProgram.targetAudience}>
                        {selectedProgram.targetAudience}
                      </span>
                    </div>
                    <div>
                      <span className="text-[8px] uppercase tracking-widest text-slate-500 font-mono block">Inducted Registry</span>
                      <span className="font-bold text-emerald-700 text-xs mt-0.5 block">{selectedProgram.impactMetric.value} Candidates</span>
                    </div>
                  </div>

                  {/* Description Section */}
                  <div className="space-y-2 py-2">
                    <h4 className="text-[9.5px] font-mono tracking-widest uppercase font-black text-emerald-900">01. Comprehensive Objective Mandate</h4>
                    <p className="text-[11.5px] text-slate-600 leading-relaxed font-sans text-justify">
                      {selectedProgram.description}
                    </p>
                  </div>

                  {/* Split Columns Grid: Pillars and Outcomes */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                    
                    {/* Curriculum Pillars */}
                    <div className="space-y-3.5 bg-slate-50/50 p-4 rounded-xl border border-slate-100">
                      <h4 className="text-[9px] font-mono tracking-widest uppercase font-black text-emerald-900 flex items-center gap-1.5">
                        <LucideIcons.BookOpen className="w-3.5 h-3.5 text-emerald-600" />
                        <span>Curriculum Syllabus Pillars</span>
                      </h4>
                      <div className="space-y-2.5">
                        {selectedProgram.curriculumMajorPillars.map((pillar, index) => (
                          <div key={index} className="flex items-start gap-2 bg-white/70 p-2 border border-slate-100 rounded-lg shadow-xs">
                            <span className="w-4 h-4 rounded-md bg-emerald-50 border border-emerald-100 text-emerald-800 text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                              {index + 1}
                            </span>
                            <span className="text-[11px] font-semibold text-slate-800 leading-normal">{pillar}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Benefits Section */}
                    <div className="space-y-3.5 bg-slate-50/50 p-4 rounded-xl border border-slate-100">
                      <h4 className="text-[9px] font-mono tracking-widest uppercase font-black text-emerald-900 flex items-center gap-1.5">
                        <LucideIcons.Award className="w-3.5 h-3.5 text-amber-500" />
                        <span>Accredited Benefits & Outcomes</span>
                      </h4>
                      <div className="space-y-3">
                        {selectedProgram.keyBenefits.map((benefit, index) => (
                          <div key={index} className="flex items-start gap-2 text-[11px] text-slate-600 leading-relaxed">
                            <LucideIcons.CheckCircle2 className="w-3.5 h-3.5 text-emerald-605 shrink-0 mt-0.5" />
                            <span>{benefit}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                  </div>

                  {/* Optional Contact Info */}
                  {showContactInfo && (
                    <div className="mt-4 p-4 rounded-xl border border-emerald-100 bg-emerald-50/30 w-full">
                      <h4 className="text-[9px] font-mono tracking-widest uppercase font-black text-emerald-900 mb-2.5 flex items-center gap-1.5">
                        <LucideIcons.Briefcase className="w-3.5 h-3.5" />
                        <span>Corporate Liaison & Admissions Interface</span>
                      </h4>
                      <div className="grid grid-cols-2 text-[10.5px] text-slate-705 gap-y-2.5 gap-x-4">
                        <div className="flex items-center gap-2">
                          <LucideIcons.Phone className="w-3.5 h-3.5 text-emerald-600/75" />
                          <span>+234 (0) 800-ACME-EDU</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <LucideIcons.Mail className="w-3.5 h-3.5 text-emerald-600/75" />
                          <span>admissions.desk@acmeeduworld.com.ng</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <LucideIcons.MapPin className="w-3.5 h-3.5 text-emerald-600/75" />
                          <span>ACME Tower, 12 Edu District, Lagos</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <LucideIcons.Globe className="w-3.5 h-3.5 text-emerald-600/75" />
                          <span>portal.acmeeduworld.com.ng/apply</span>
                        </div>
                      </div>
                    </div>
                  )}

                </div>

                {/* Footer Validation Stamp / Bottom Area */}
                <div className="border-t-2 border-slate-100 pt-6 mt-10 flex flex-col sm:flex-row justify-between items-end gap-6">
                  <div className="text-left space-y-1 flex-1">
                    <p className="text-[8px] uppercase tracking-widest text-slate-400 font-mono">Document Integrity Seal</p>
                    <p className="text-[9px] text-slate-500 leading-tight">
                      Issued and validated by the Directorate of Academics & Licensing Operations.
                    </p>
                    <p className="text-[8px] font-mono text-slate-400">
                      Print Reference Token: <span className="text-slate-600 font-bold">ACME-{selectedProgram.id.toUpperCase()}-2026-REG-01</span>
                    </p>
                  </div>

                  <div className="flex items-center gap-4">
                    {/* Dynamic QR Code for Program Link */}
                    <div className="flex items-center gap-3 bg-white p-2 rounded-xl border border-slate-100 shadow-sm shrink-0">
                      <div className="p-1">
                        <QRCodeSVG 
                          value={`https://portal.acmeeduworld.com.ng/program/${selectedProgram.id}`} 
                          size={50} 
                          level="M" 
                          includeMargin={false} 
                          fgColor="#064e3b" // emerald-900
                        />
                      </div>
                      <div className="text-left py-1 pr-2">
                        <p className="text-[7.5px] uppercase tracking-widest text-slate-500 font-mono">Scan to Apply</p>
                        <p className="text-[8.5px] font-bold text-emerald-900 mt-0.5">Mobile Access</p>
                      </div>
                    </div>

                    {/* Mock Academic Stamp */}
                    <div className="border-2 border-dashed border-emerald-600/50 p-2.5 rounded-xl uppercase font-bold text-center w-40 transform rotate-1 shrink-0 select-none bg-emerald-50/10 h-full flex flex-col justify-center">
                      <p className="text-[7.5px] text-emerald-900 font-black tracking-widest">VALIDATED SYLLABUS</p>
                      <p className="text-[6.5px] text-amber-600 tracking-wider">ACME EDUCATION BOARD</p>
                      <p className="text-[5.5px] text-slate-500 font-mono tracking-tight mt-0.5">EST. 1948293 REG.</p>
                    </div>
                  </div>
                </div>

              </div>
              
            </div>

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
