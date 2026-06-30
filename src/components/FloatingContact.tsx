/**
 * @license
 * SPDX-License-Identifier: Apache-2.5
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  PhoneCall, 
  MessageSquare, 
  Mail, 
  X, 
  HelpCircle,
  Clock,
  ExternalLink,
  ChevronUp
} from 'lucide-react';

export default function FloatingContact() {
  const [isOpen, setIsOpen] = useState(false);

  const contactOptions = [
    {
      role: "Executive Board / Primary desk",
      phone: "+234 802 235 8009",
      telUrl: "tel:+2348022358009",
      whatsappUrl: "https://wa.me/2348022358009?text=Hello%20ACME%20EduWorld%20Services%2C%20I%20would%20like%20to%20inquire%20about%20your%20academic%20and%20professional%20services.",
    },
    {
      role: "Director of Admissions & Support",
      phone: "+234 813 468 6081",
      telUrl: "tel:+2348134686081",
      whatsappUrl: "https://wa.me/2348134686081?text=Hello%20ACME%20EduWorld%20Services%2C%20I%20would%20like%20to%20inquire%20about%20your%20educational%20programs.",
    }
  ];

  const emailAddress = "acmeeduworldservices@gmail.com";
  const emailUrl = "mailto:acmeeduworldservices@gmail.com?subject=Institutional%20Inquiry%20-%20ACME%20EduWorld%20Services";

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end font-sans">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 15 }}
            transition={{ type: "spring", stiffness: 350, damping: 25 }}
            className="mb-4 w-80 md:w-96 bg-slate-900/95 border border-emerald-500/30 rounded-2xl shadow-2xl overflow-hidden backdrop-blur-lg"
          >
            {/* Header portion */}
            <div className="bg-gradient-to-r from-emerald-600 to-slate-950 p-4 text-white relative">
              <button 
                onClick={() => setIsOpen(false)}
                className="absolute top-3 right-3 text-white/80 hover:text-white hover:bg-white/10 p-1.5 rounded-full transition-colors"
                aria-label="Close Contact Panel"
                id="floating-contact-close"
              >
                <X className="w-4 h-4" />
              </button>
              
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 bg-emerald-400 rounded-full animate-ping" />
                <span className="text-[10px] font-mono tracking-widest text-emerald-300 font-bold uppercase">Online Support Desk</span>
              </div>
              <h3 className="text-sm font-bold mt-1">ACME EduWorld Services</h3>
              <p className="text-[10px] text-slate-300 mt-1 max-w-sm">
                Get immediate consulting on Professional Certifications, WAEC/JAMB CBTs, & Corporate Audits.
              </p>
            </div>

            {/* Quick Actions Portion */}
            <div className="p-4 space-y-4 max-h-[380px] overflow-y-auto custom-scrollbar">
              {/* Main Contact Persons */}
              {contactOptions.map((opt, idx) => (
                <div key={idx} className="p-3 bg-slate-800/60 rounded-xl border border-slate-700/40 space-y-2">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-[9px] font-mono tracking-wider font-bold text-emerald-400 uppercase">{opt.role}</span>
                      <p className="text-xs font-semibold text-slate-100">{opt.phone}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 pt-1">
                    <a
                      href={opt.whatsappUrl}
                      target="_blank"
                      referrerPolicy="no-referrer"
                      className="flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-lg text-emerald-400 bg-emerald-500/10 hover:bg-emerald-500/20 text-[11px] font-semibold tracking-wider uppercase transition-all duration-200 border border-emerald-500/10 hover:border-emerald-500/30"
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                      <span>WhatsApp</span>
                    </a>
                    <a
                      href={opt.telUrl}
                      className="flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-lg text-amber-400 bg-amber-500/10 hover:bg-amber-500/20 text-[11px] font-semibold tracking-wider uppercase transition-all duration-200 border border-amber-500/10 hover:border-amber-500/30"
                    >
                      <PhoneCall className="w-3.5 h-3.5" />
                      <span>Direct Call</span>
                    </a>
                  </div>
                </div>
              ))}

              {/* Email Block */}
              <div className="pt-2 border-t border-slate-800">
                <span className="text-[9px] font-mono tracking-wider font-bold text-slate-400 uppercase block mb-1.5">Official Inquiries & Proposals</span>
                <a
                  href={emailUrl}
                  className="flex items-center gap-3 p-2.5 rounded-xl bg-slate-950/60 hover:bg-slate-950 text-slate-200 hover:text-emerald-400 transition-all duration-200 border border-slate-800 group"
                >
                  <div className="p-1.5 bg-slate-800 group-hover:bg-emerald-500/10 text-slate-400 group-hover:text-emerald-400 rounded-lg shrink-0 transition-all">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] font-bold tracking-tight truncate">{emailAddress}</p>
                    <span className="text-[9px] text-slate-500 font-mono">Responds within 1 business day</span>
                  </div>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-600 transition-transform group-hover:translate-x-0.5" />
                </a>
              </div>

              {/* Social Channels Block */}
              <div className="pt-2 border-t border-slate-800">
                <span className="text-[9px] font-mono tracking-wider font-bold text-slate-400 uppercase block mb-1.5">Social Connections</span>
                <div className="grid grid-cols-4 gap-1.5">
                  <a 
                    href="https://x.com/acmeeduworldltd" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="flex flex-col sm:flex-row items-center justify-center gap-1 px-1.5 py-2 bg-slate-950/60 hover:bg-slate-950 text-slate-200 hover:text-white border border-slate-800 hover:border-slate-700 rounded-xl text-center transition-colors group"
                  >
                    <svg className="w-3.5 h-3.5 fill-current text-slate-400 group-hover:text-amber-400 shrink-0" viewBox="0 0 24 24">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                    </svg>
                    <span className="font-mono text-[9px] leading-none select-none">X</span>
                  </a>
                  <a 
                    href="https://www.tiktok.com/@acmeeduworldltd" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="flex flex-col sm:flex-row items-center justify-center gap-1 px-1.5 py-2 bg-slate-950/60 hover:bg-slate-950 text-slate-200 hover:text-white border border-slate-800 hover:border-slate-700 rounded-xl text-center transition-colors group"
                  >
                    <svg className="w-3.5 h-3.5 fill-current text-slate-400 group-hover:text-amber-400 shrink-0" viewBox="0 0 24 24">
                      <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.02 1.7 4.05 1.13 1.09 2.69 1.62 4.24 1.76v3.91c-1.58-.04-3.15-.55-4.46-1.46-.7-.5-1.28-1.15-1.72-1.9-.03 2.1-.01 4.19-.02 6.29-.08 2.05-.62 4.1-1.85 5.75-1.37 1.83-3.6 2.92-5.88 2.96-2.52-.02-4.99-1.21-6.42-3.26-1.55-2.22-1.95-5.18-1.07-7.73.74-2.15 2.51-3.9 4.67-4.57.94-.3 1.94-.41 2.92-.35V7.4c-.95-.08-1.92.1-2.76.58-1.26.7-2.18 1.98-2.42 3.41-.34 2.04.85 4.19 2.8 4.77.9.27 1.87.21 2.73-.18 1.15-.52 1.99-1.63 2.19-2.88.16-1.02.13-2.06.14-3.09 0-3.36-.01-6.72-.01-10.08v.02z" />
                    </svg>
                    <span className="font-mono text-[9px] leading-none select-none">TikTok</span>
                  </a>
                  <a 
                    href="https://wa.me/2348022358009" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="flex flex-col sm:flex-row items-center justify-center gap-1 px-1.5 py-2 bg-slate-950/60 hover:bg-slate-950 text-slate-200 hover:text-emerald-400 border border-slate-800 hover:border-slate-700 rounded-xl text-center transition-colors group"
                  >
                    <svg className="w-3.5 h-3.5 fill-current text-slate-400 group-hover:text-emerald-400 shrink-0" viewBox="0 0 24 24">
                      <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.717-1.458L0 24zm6.59-4.846c1.6.95 3.16 1.448 4.717 1.449 5.483 0 9.944-4.461 9.947-9.948.002-2.657-1.03-5.155-2.909-7.036-1.88-1.882-4.383-2.919-7.042-2.921-6.262 0-11.358 5.1-11.36 11.364-.001 2.046.533 4.015 1.547 5.73l-.97 3.541 3.633-.953zm11.341-6.117c-.312-.156-1.848-.91-2.137-1.015-.29-.106-.5-.156-.712.156-.21.312-.818 1.015-1.002 1.226-.185.21-.369.234-.681.078-2.029-1.019-3.32-1.921-4.498-3.938-.31-.532-.132-.82.021-1.085.138-.239.312-.364.469-.546.156-.182.208-.312.312-.52.104-.208.052-.39-.026-.546-.078-.156-.712-1.715-.976-2.352-.257-.618-.519-.533-.711-.543-.183-.008-.394-.01-.605-.01-.212 0-.555.08-.846.39-.29.312-1.11 1.085-1.11 2.647 0 1.56 1.135 3.07 1.293 3.28.158.21 2.233 3.42 5.41 4.79.756.325 1.346.52 1.804.664.76.24 1.451.206 1.998.125.61-.09 1.848-.754 2.11-1.443.264-.689.264-1.278.185-1.402-.079-.125-.291-.203-.603-.359z" />
                    </svg>
                    <span className="font-mono text-[9px] leading-none select-none">WhatsApp</span>
                  </a>
                  <a 
                    href="https://www.linkedin.com/in/acme-eduworld-services-16669580?utm_source=share_via&utm_content=profile&utm_medium=member_android" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="flex flex-col sm:flex-row items-center justify-center gap-1 px-1.5 py-2 bg-slate-950/60 hover:bg-slate-950 text-slate-200 hover:text-blue-400 border border-slate-800 hover:border-slate-700 rounded-xl text-center transition-colors group"
                  >
                    <svg className="w-3.5 h-3.5 fill-current text-slate-400 group-hover:text-blue-400 shrink-0" viewBox="0 0 24 24">
                      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                    </svg>
                    <span className="font-mono text-[9px] leading-none select-none">LinkedIn</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Footer Notice */}
            <div className="p-3 bg-slate-950/40 border-t border-slate-800/60 flex items-center justify-between text-[9px] text-slate-500 font-mono">
              <span className="flex items-center gap-1">
                <Clock className="w-3 h-3 text-emerald-500/70" />
                <span>Mon - Sat: 8:00 AM - 6:00 PM</span>
              </span>
              <span>Lagos/Abuja (GMT+1)</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Toggle Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2.5 py-3 px-5 rounded-full bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 text-white shadow-xl hover:shadow-emerald-500/20 shadow-slate-950/45 transition-all outline-none font-sans font-bold text-xs tracking-wider uppercase border border-emerald-400/25 relative group"
        id="floating-contact-trigger"
      >
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-100"></span>
        </span>
        <span className="font-semibold text-white tracking-widest">Connect With Us</span>
        
        <div className="p-1 bg-white/10 rounded-full text-white/90 shrink-0 transition-transform group-hover:rotate-12">
          {isOpen ? <ChevronUp className="w-3.5 h-3.5 rotate-180 transition-transform duration-300" /> : <HelpCircle className="w-3.5 h-3.5" />}
        </div>
      </motion.button>
    </div>
  );
}
